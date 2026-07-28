// 引入express模块
const express = require('express')
const app = express()
// 删掉 const port = 3000
const port = process.env.PORT || 3000;

// 设置模板引擎ejs
app.set('view engine', 'ejs')
// 静态资源文件夹（存放图片、css）
app.use(express.static('public'))

// 首页当前开奖数据
let lotteryData = {
    poem: "水面浮生看似闲，闲中自有万般艰 不划桨来不撑舵，随波逐浪过河湾",
    time1: "2:00PM",
    res1: "牛",
    time2: "6:00PM",
    res2: "青蛙",
    time3: "10:00PM",
    res3: "乌鸦"
}

// 访问首页渲染页面
app.get('/', (req, res) => {
    res.render('index', { data: lotteryData })
})

// 游戏规则页面
app.get('/rule', (req, res) => {
  res.send(`
    <div style="max-width:900px;margin:50px auto;padding:20px;">
      <h1 style="text-align:center;">游戏规则</h1>
      <p style="font-size:17px;line-height:1.8;">
        1. 每日三场开奖：14:00、18:00、22:00<br>
        2. 每场附带专属谜题，对应三个开奖结果<br>
        3. 所有开奖结果以网站展示为准，公开透明<br>
        4.赔率是：28倍<br>
        <br>
        <br>
        声明<br>
        以上开奖时间为缅甸时间<br>
        根据谜题开奖，会开重彩，会开对头，但永远不会开飞龙。<br>
        真实开奖有效，公平不是承诺，是事实，绝对公平公正。<br>
        支持：KBZ,微信红包，USDT。<br>
      </p>
      <br>
      <br><br>动物对头表格<br><br>
      <br>1.白马——19.孔雀<br>
      <br>2.蝴蝶——20.乌龟<br>
      <br>3.金龙——21.螃蟹<br>
      <br>4.野猫——22.大象<br>
      <br>5.和尚——23.马鹿<br>
      <br>6.鸡——24.黄鳝<br>
      <br>7.红鱼——25.猴子<br>
     <br>8.仙鹤——26.老虎<br>
      <br>9.乌鸦——27.羊<br>
      <br>10.蜘蛛——28.牛<br>
      <br>11.蛇——29.鹅<br>
     <br>12.红燕——30.鸽子<br>
      <br>13.青蛙——31.猪<br>
      <br>14.螺丝——32.蜜蜂<br>
      <br>15.狗——33.老鼠<br>
      <br>16.兔子——34.宝石<br>
      <br>17.飞龙——35.家猫<br>
      <br>18.白鱼——36.蚯蚓<br>
    </div>
  `)
})

// 开奖记录页面（可自行添加多期历史数据）
// 开奖记录页面（带日期+早中晚三场）
// 开奖记录页面（带日期，仅展示三场开奖结果，无谜题）
app.get('/record', (req, res) => {
  const recordList = [
    {
      date: "2026-07-28",
      one: "牛",
      two: "青蛙",
      three: "和尚"
    },
    {
      date: "2026-07-27",
      one: "老虎",
      two: "红鱼",
      three: "蜘蛛"
    },
    {
      date: "2026-07-26",
      one: "大龙",
      two: "雄鸡",
      three: "猴子"
    }
  ]

  let html = `
  <div style="max-width:1000px;margin:40px auto;padding:10px;">
    <h1 style="text-align:center;margin-bottom:30px;">历史开奖记录</h1>
    <table border="1" width="100%" style="border-collapse:collapse;">
      <tr style="background:#f2e9d6;">
        <th width="25%">开奖日期</th>
        <th width="25%">第一场(14点)</th>
        <th width="25%">第二场(18点)</th>
        <th width="25%">第三场(22点)</th>
      </tr>
  `
  recordList.forEach(item => {
    html += `
      <tr>
        <td align="center">${item.date}</td>
        <td align="center">${item.one}</td>
        <td align="center">${item.two}</td>
        <td align="center">${item.three}</td>
      </tr>
    `
  })
  html += `</table></div>`
  res.send(html)
})

// 启动服务
app.listen(port, () => {
  console.log(`网站运行地址: http://localhost:${port}`)
})