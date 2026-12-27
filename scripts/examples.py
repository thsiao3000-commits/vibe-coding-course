# 產生四個版本的範例，每個都是單一 index.html
import sys
CSS='''*{box-sizing:border-box}body{margin:0;min-height:100vh;font:17px/1.5 system-ui,"PingFang TC","Microsoft JhengHei",sans-serif;background:#fff8e1;color:#2b1a12;padding:20px 18px 28px;text-align:center}
h1{font-size:22px;margin:4px 0 14px}#dish{display:grid;place-items:center;min-height:128px;background:#fff;border:3px solid #2b1a12;border-radius:18px;font-size:clamp(30px,11vw,46px);font-weight:800;line-height:1.2;padding:10px;overflow-wrap:anywhere}
button{font:inherit;cursor:pointer}#draw{width:100%;margin-top:14px;padding:14px;border:0;border-radius:14px;background:#c7281c;color:#fff;font-size:20px;font-weight:700}#draw:disabled{background:#b9aca3;cursor:not-allowed}
form{display:flex;gap:8px;margin:20px 0 10px}input{flex:1;min-width:0;font:inherit;padding:10px 12px;border:2px solid #2b1a12;border-radius:12px;background:#fff;color:inherit}form button{padding:10px 16px;border:0;border-radius:12px;background:#2b1a12;color:#fff}
ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}li{display:flex;align-items:center;background:#ffe08a;border-radius:99px;padding-left:14px}li button{border:0;background:none;color:#8a1a10;padding:8px 13px 8px 9px;font-size:15px}
#reset{margin-top:16px;border:0;background:none;text-decoration:underline;color:inherit;padding:10px}button:focus-visible,input:focus-visible{outline:3px solid #1769aa;outline-offset:2px}'''
L="['牛肉麵', '滷肉飯', '水餃', '咖哩飯', '義大利麵', '鍋燒意麵', '炒飯', '火鍋']"
def page(v,body,js):
    return f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>今天吃什麼（第 {v} 版）</title>
<style>
{CSS}
</style>
</head>
<body>
<h1>今天吃什麼</h1>
<div id="dish" aria-live="polite">按下面的按鈕</div>
<button id="draw">抽一道</button>
{body}<script>
{js.strip()}
</script>
</body>
</html>
'''
form='''<form id="add"><input id="name" aria-label="新的菜色" placeholder="想加什麼菜" maxlength="20"><button>加入</button></form>
<ul id="list"></ul>
'''
v1=f'''const dishes = {L};
const dish = document.getElementById('dish');

document.getElementById('draw').onclick = () => {{
  const i = Math.floor(Math.random() * dishes.length);
  dish.textContent = dishes[i];
}};'''
def listjs(start, draw, extra='', save=''):
    return f'''{start}
const dish = document.getElementById('dish');
const draw = document.getElementById('draw');
const list = document.getElementById('list');
const input = document.getElementById('name');
{extra}
// 把清單畫到畫面上
function show() {{
{save}  list.textContent = '';
  dishes.forEach((name, i) => {{
    const li = document.createElement('li');
    const del = document.createElement('button');
    li.textContent = name;
    del.textContent = '刪除';
    del.setAttribute('aria-label', '刪除' + name);
    del.onclick = () => {{ dishes.splice(i, 1); show(); }};
    li.append(del);
    list.append(li);
  }});
@@}}

document.getElementById('add').onsubmit = e => {{
  e.preventDefault();
  const name = input.value.trim();
  if (name && !dishes.includes(name)) dishes.push(name);
  input.value = '';
  show();
}};

{draw}
show();'''
d2='''// 這裡有一個 bug：清單是空的也照抽
draw.onclick = () => {
  const i = Math.floor(Math.random() * dishes.length);
  dish.textContent = dishes[i] + '';
};
'''
d3='''let last = '';
draw.onclick = () => {
  // 清單超過一道時，不連續抽到同一道
  const pool = dishes.length > 1 ? dishes.filter(d => d !== last) : dishes;
  last = pool[Math.floor(Math.random() * pool.length)];
  dish.textContent = last;
};
'''
empty='''  draw.disabled = dishes.length === 0;
  if (dishes.length === 0) dish.textContent = '清單是空的，先加一道菜吧';
  else if (dish.textContent.startsWith('清單是空的')) dish.textContent = '按下面的按鈕';
'''
v2=listjs(f'const dishes = {L};',d2).replace('@@','')
v3=listjs(f'const dishes = {L};',d3).replace('@@',empty)
start4=f'''const KEY = 'vibe101-dinner';
const original = {L};

// 讀出上次存的清單。讀不到就用原本的
function load() {{
  try {{
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved.filter(d => typeof d === 'string');
  }} catch {{}}
  return [...original];
}}
let dishes = load();'''
save='''  try { localStorage.setItem(KEY, JSON.stringify(dishes)); } catch {}
'''
extra4='''const reset = document.getElementById('reset');

// 按第一次先問，再按一次才恢復
reset.onclick = () => {
  if (reset.dataset.sure) { dishes = [...original]; show(); }
  reset.dataset.sure = reset.dataset.sure ? '' : '1';
  reset.textContent = reset.dataset.sure ? '確定恢復？你加的菜會不見' : '恢復原本的清單';
};
'''
v4=listjs(start4,d3,extra4,save).replace('@@',empty)
o='site/examples/'
open(o+'v1.html','w').write(page(1,'',v1))
open(o+'v2.html','w').write(page(2,form,v2))
open(o+'v3.html','w').write(page(3,form,v3))
open(o+'v4.html','w').write(page(4,form+'<button id="reset">恢復原本的清單</button>\n',v4))

# 英文版
EN = [('zh-Hant','en'),("今天吃什麼（第 {v} 版）","What's for dinner (version {v})"),('<h1>今天吃什麼</h1>',"<h1>What's for dinner?</h1>"),
 ('按下面的按鈕','Press the button below'),('抽一道','Pick one'),('新的菜色','New meal'),('想加什麼菜','Add a meal'),('<button>加入</button>','<button>Add</button>'),
 ("['牛肉麵', '滷肉飯', '水餃', '咖哩飯', '義大利麵', '鍋燒意麵', '炒飯', '火鍋']","['Tacos', 'Ramen', 'Pizza', 'Curry', 'Fried rice', 'Burgers', 'Pasta', 'Soup']"),
 ("'刪除' + name","'Remove ' + name"),("'刪除'","'Remove'"),('清單是空的，先加一道菜吧','Your list is empty. Add a meal first'),('清單是空的','Your list is empty'),
 ('確定恢復？你加的菜會不見','Sure? The meals you added will be gone'),('恢復原本的清單','Restore the original list'),
 ('// 把清單畫到畫面上','// Draw the list on the page'),('// 這裡有一個 bug：Your list is empty也照抽','// There is a bug here: it picks even when the list is empty'),
 ('// 清單超過一道時，不連續抽到同一道','// Never pick the same meal twice in a row'),('// 讀出上次存的清單。讀不到就用原本的','// Read the saved list, or use the original one'),
 ('// 按第一次先問，再按一次才恢復','// The first press asks, the second one restores'),("vibe101-dinner'","vibe101-dinner-en'")]
import re
for v in (1, 2, 3, 4):
    t = open(o + f'v{v}.html').read()
    for a, b in EN: t = t.replace(a.replace('{v}', str(v)), b.replace('{v}', str(v)))
    left = re.findall('[\u4e00-\u9fff]+', t); assert not left, left
    open(o + f'en-v{v}.html', 'w').write(t)
