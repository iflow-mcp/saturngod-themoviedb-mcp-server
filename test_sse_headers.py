#!/usr/bin/env python3
"""测试SSE响应头"""
import httpx

async def test_sse_headers():
    """测试SSE响应头"""
    base_url = "http://localhost:3000"
    
    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            sse_resp = await client.get(
                f"{base_url}/mcp",
                headers={
                    "Accept": "text/event-stream",
                    "Cache-Control": "no-cache"
                }
            )
            
            print(f"Status: {sse_resp.status_code}")
            print(f"Headers: {dict(sse_resp.headers)}")
            
            # 尝试读取少量数据
            data = await sse_resp.aread()
            print(f"Data length: {len(data)}")
            print(f"Data: {data[:100]}")
            
        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    import asyncio
    asyncio.run(test_sse_headers())