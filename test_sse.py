#!/usr/bin/env python3
"""测试SSE MCP服务"""
import asyncio
import httpx
import json
import sys

async def test_sse_mcp():
    """测试SSE MCP服务"""
    base_url = "http://localhost:3000"
    
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            # 1. 测试健康检查端点
            health_resp = await client.get(f"{base_url}/health")
            print(f"Health check: {health_resp.status_code}")
            
            # 2. 建立SSE连接
            sse_resp = await client.get(
                f"{base_url}/mcp",
                headers={
                    "Accept": "text/event-stream",
                    "Cache-Control": "no-cache"
                }
            )
            
            print(f"SSE connection status: {sse_resp.status_code}")
            print(f"SSE headers: {dict(sse_resp.headers)}")
            
            if sse_resp.status_code == 200:
                print("✅ SSE connection established successfully")
                
                # 读取初始响应
                content = ""
                line_count = 0
                async for chunk in sse_resp.aiter_text():
                    content += chunk
                    line_count += 1
                    print(f"Received chunk {line_count}: {repr(chunk)}")
                    if line_count > 5:
                        break
                
                print(f"Total content received: {len(content)} bytes")
                print(f"Content preview: {content[:500]}")
                
                if content.strip():
                    return True
                else:
                    print("❌ No content received from SSE")
                    return False
            else:
                print(f"❌ SSE connection failed: {sse_resp.status_code}")
                print(f"Response body: {sse_resp.text}")
                return False
                
        except Exception as e:
            print(f"❌ Error testing SSE MCP: {e}")
            import traceback
            traceback.print_exc()
            return False

if __name__ == "__main__":
    result = asyncio.run(test_sse_mcp())
    sys.exit(0 if result else 1)