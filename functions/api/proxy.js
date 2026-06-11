// functions/api/proxy.js
export async function onRequest(context) {
    // 1. 从前端请求中获取城市参数
    const url = new URL(context.request.url);
    const city = url.searchParams.get('city') || 'Beijing';

    // 2. 🔧 你需要修改这里：
    //    将下面的URL替换成你想调用的真实API地址。
    //    例如：获取天气的真实API可能是：
    //    'https://api.open-meteo.com/v1/forecast'
    const apiUrl = `https://api.example.com/weather?city=${city}`;

    // 3. 发起请求，获取真实数据
    //    这里可以调用你的第三方API，如果需要API Key，可以按注释的方式添加
    // const apiKey = context.env.MY_API_KEY; // 如需API Key，在Cloudflare后台设置环境变量
    // const apiUrl = `https://api.weather.com/current?city=${city}&key=${apiKey}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    // 4. 将获取到的数据返回给前端页面
    return new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
    });
}