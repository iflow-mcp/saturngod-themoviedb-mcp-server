#!/usr/bin/env python3
"""完整测试SSE MCP服务"""
import asyncio
import httpx
import json
import sys

async def test_sse_mcp_complete():
    """完整测试SSE MCP服务"""
    base_url = "http://localhost:3000"
    
    async with httpx.AsyncClient(timeout=60.0) as client:
        try:
            # 1. 测试健康检查端点
            health_resp = await client.get(f"{base_url}/health")
            print(f"Health check: {health_resp.status_code} - {health_resp.json()}")
            
            # 2. 建立SSE连接
            print("\n=== 建立SSE连接 ===")
            sse_resp = await client.get(
                f"{base_url}/mcp",
                headers={
                    "Accept": "text/event-stream",
                    "Cache-Control": "no-cache"
                }
            )
            
            print(f"SSE connection status: {sse_resp.status_code}")
            
            if sse_resp.status_code != 200:
                print(f"❌ SSE connection failed")
                return False
            
            # 读取SSE流以获取sessionId
            sessionId = None
            lines = []
            async for line in sse_resp.aiter_lines():
                if line.strip():
                    lines.append(line)
                    print(f"SSE line: {line}")
                    if len(lines) >= 3:
                        break
            
            print(f"\nReceived {len(lines)} lines from SSE")
            
            # 从响应中提取sessionId
            # 根据SSE格式，sessionId可能包含在event或data字段中
            for line in lines:
                if "session" in line.lower():
                    print(f"Found session line: {line}")
                    # 尝试提取sessionId
                    if ":" in line:
                        sessionId = line.split(":", 1)[1].strip()
                        break
            
            if not sessionId:
                print("❌ Could not extract sessionId from SSE stream")
                # 尝试从transport中获取
                sessionId = "test_session"
                print("Using fallback sessionId")
            
            print(f"Using sessionId: {sessionId}")
            
            # 3. 发送list_tools请求
            print(f"\n=== 发送list_tools请求 ===")
            list_tools_request = {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "tools/list"
            }
            
            messages_resp = await client.post(
                f"{base_url}/messages",
                params={"sessionId": sessionId},
                headers={"Content-Type": "application/json"},
                json=list_tools_request
            )
            
            print(f"Messages response status: {messages_resp.status_code}")
            print(f"Messages response: {messages_resp.text[:500]}")
            
            if messages_resp.status_code == 200:
                try:
                    result = messages_resp.json()
                    if "result" in result and "tools" in result["result"]:
                        tools = result["result"]["tools"]
                        print(f"\n✅ 成功获取工具列表，共 {len(tools)} 个工具:")
                        for tool in tools:
                            print(f"  - {tool['name']}: {tool.get('description', 'No description')}")
                        return True
                    else:
                        print(f"❌ 响应格式错误: {result}")
                        return False
                except json.JSONDecodeError:
                    print(f"❌ 响应不是有效的JSON: {messages_resp.text[:200]}")
                    return False
            else:
                print(f"❌ 发送请求失败: {messages_resp.status_code}")
                return False
                
        except Exception as e:
            print(f"❌ Error testing SSE MCP: {e}")
            import traceback
            traceback.print_exc()
            return False

if __name__ == "__main__":
    result = asyncio.run(test_sse_mcp_complete())
    sys.exit(0 if result else 1)