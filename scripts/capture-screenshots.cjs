const { chromium } = require(process.env.PREQUIT_PLAYWRIGHT_PATH || 'playwright');
const out = require('node:path').join(__dirname, '../public/screenshots');
require('node:fs').mkdirSync(out, { recursive: true });
const user = { id: 'preview-viewer', handle: 'curiousmind', displayName: 'Curious Mind', bio: 'Always down a new rabbit hole.', email: 'hello@example.com', emailVerified: true, topTopics: [{slug:'linux', label:'Linux'}, {slug:'systems',label:'Systems'}] };
const authors = [
  { id:'kernel', handle:'kernelpanic', displayName:'Kernel Panic', avatarUrl:null },
  { id:'nix', handle:'nixgoblin', displayName:'Nix Goblin', avatarUrl:null },
  { id:'arch', handle:'archwiki', displayName:'Arch Wiki Gremlin', avatarUrl:null },
];
const posts = [
  {id:'post-1',author:authors[0],description:'cgroups v2 finally unified the hierarchy. One tree instead of twelve controllers each with their own mount.\n\nSometimes the best abstraction is the one you can finally remove.',hashtags:['linux','systems'],topics:[{slug:'linux',label:'Linux kernel'}],counts:{likes:287,comments:5,saves:40},reason:{kind:'interest',label:'Matches your interests'}},
  {id:'post-2',author:authors[1],description:'io_uring changed how I think about async IO. No syscall per operation, just two rings shared with the kernel.\n\nA good weekend to go down this rabbit hole.',hashtags:['linux','performance'],topics:[{slug:'systems',label:'Systems'}],counts:{likes:534,comments:12,saves:82},reason:{kind:'trending',label:'Trending in your topics'}},
  {id:'post-3',author:authors[2],description:'GRUB stopped detecting your other OS after the update? Check that os-prober is enabled, then regenerate your bootloader config. Wrote up everything that worked for me.',hashtags:['linux','grub'],topics:[{slug:'linux',label:'Linux'}],counts:{likes:128,comments:19,saves:63},reason:{kind:'interest',label:'Because you follow Linux'}},
].map((p,i)=>({...p, publishedAt:new Date(Date.now()-(i+1)*3600000).toISOString(),media:[],viewer:{hasLiked:false,hasSaved:false}}));
const topics = [{slug:'linux',label:'Linux',postCount:1248},{slug:'open-source',label:'Open source',postCount:846},{slug:'systems',label:'Systems',postCount:632}];
const conversations = [{id:'preview-chat',participantIds:[user.id,authors[2].id],participant:authors[2],state:'active',unreadCount:0,lastMessage:{body:'That fixed it. Thank you!',senderId:user.id,createdAt:new Date().toISOString()}}];
const messages = ['Hey! Your post about GRUB was exactly what I needed.','Glad it helped! Was os-prober disabled after the update?','Yep. Enabled it and regenerated the config.','Nice. I lost an entire afternoon to that one last week.','That fixed it. Thank you!'].map((body,i)=>({id:'msg-'+i,conversationId:'preview-chat',senderId:i%2===0?user.id:authors[2].id,body,kind:'text',state:'read',createdAt:new Date(Date.now()-(5-i)*60000).toISOString()}));
(async()=>{
  const browser=await chromium.launch({...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),headless:true});
  const context=await browser.newContext({viewport:{width:1200,height:850},deviceScaleFactor:1,colorScheme:'dark',reducedMotion:'reduce'});
  await context.addInitScript(user=>{
    localStorage.setItem('@prequit/accessToken','local-screenshot-preview');
    localStorage.setItem('@prequit/refreshToken','local-screenshot-preview');
    localStorage.setItem('@prequit/user',JSON.stringify(user));
  },user);
  await context.route('**/api/v1/**',async route=>{
    const pathname=new URL(route.request().url()).pathname.replace(/^.*\/api\/v1/,'');
    let data=[];
    if(pathname==='/auth/me' || pathname==='/me/profile') data=user;
    else if(pathname.startsWith('/feed/')) data=posts.map(post=>({post,reason:post.reason}));
    else if(pathname==='/search/trending') data={topics};
    else if(pathname==='/search') data={topics:topics.slice(0,1),posts:[posts[2],posts[0]],people:[authors[2]]};
    else if(pathname==='/conversations') data=conversations;
    else if(pathname==='/conversations/preview-chat/messages') data=messages;
    else if(pathname==='/me/mutuals') data=[authors[2].id];
    else if(pathname.startsWith('/users/')) data={...authors[2],viewer:{isMutual:true,relationship:'mutual'}};
    await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({data,pageInfo:{nextCursor:null}})});
  });
  await context.route('**/socket.io/**',route=>route.abort());
  const page=await context.newPage();
  page.on('pageerror',error=>console.log('APP ERROR',error.message));
  await page.goto('http://127.0.0.1:3101/feed',{waitUntil:'networkidle',timeout:60000});
  await page.getByText('Kernel Panic',{exact:true}).waitFor({timeout:30000});
  await page.evaluate(()=>document.fonts.ready);
  await page.addStyleTag({content:'nextjs-portal { display: none !important; }'});
  await page.screenshot({path:out+'/feed.png',animations:'disabled'});
  const feedBox = await page.locator('#main-content').boundingBox();
  await page.screenshot({path:out+'/feed-detail.png',clip:{x:feedBox.x,y:feedBox.y,width:feedBox.width,height:730},animations:'disabled'});
  console.log('Captured actual FeedScreen.');
  await page.goto('http://127.0.0.1:3101/search',{waitUntil:'networkidle'});
  await page.getByRole('searchbox',{name:'Search PreQuit'}).fill('GRUB stopped detecting my other OS');
  await page.getByText('Arch Wiki Gremlin',{exact:true}).waitFor();
  await page.addStyleTag({content:'nextjs-portal { display: none !important; }'});
  await page.screenshot({path:out+'/search.png',animations:'disabled'});
  await page.setViewportSize({width:1200,height:650});
  await page.locator('#main-content').screenshot({path:out+'/search-detail.png',animations:'disabled'});
  console.log('Captured actual SearchScreen.');
  await page.goto('http://127.0.0.1:3101/chats/preview-chat',{waitUntil:'networkidle'});
  await page.getByText('That fixed it. Thank you!',{exact:true}).last().waitFor();
  await page.addStyleTag({content:'nextjs-portal { display: none !important; }'});
  await page.screenshot({path:out+'/messages.png',animations:'disabled'});
  await page.locator('#main-content').screenshot({path:out+'/messages-detail.png',animations:'disabled'});
  console.log('Captured actual DirectMessageScreen.');
  await browser.close();
})().catch(error=>{console.error(error);process.exit(1)});
