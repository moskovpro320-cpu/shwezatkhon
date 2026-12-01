(function(){
"use strict";
var C=window.CFG||{},SB=null,R=[20,40,25,25,50,20,80];
var ADMIN_EMAIL="moskovpro320@gmail.com";
var I18N=window.I18N||{my:{},en:{}};
/* v13: စာသားအသစ်များ (i18n.js ကို မထိဘဲ ဒီနေရာကနေ ပေါင်းထည့်) */
(function(){var A={
my:{pick_genre:"အမျိုးအစား ရွေးပါ",ph_desc:"ဇာတ်လမ်းအကျဉ်း (Synopsis) – ဇာတ်လမ်းအကြောင်း အကျဉ်းချုပ် ရေးပါ (မရေးလည်းရ)",
 ph_free:"အခမဲ့ကြည့်ရမယ့် အပိုင်းရေ (မဖြည့်ရင် 10)",all_free_chk:"🎁 အားလုံးအခမဲ့ (Lock မချပါ)",
 fixed_price_note:"🔒 အခမဲ့အပိုင်းရေကို ကျော်တဲ့ အပိုင်းတိုင်းကို 30 Coin စီ အလိုအလျောက် Lock ချပါမယ်။ အခမဲ့အပိုင်းရေက စုစုပေါင်းထက် ကြီးရင် (သို့) “အားလုံးအခမဲ့” ရွေးထားရင် Lock မချပါ။",
 hot_chk:"🔥 ပင်မစာမျက်နှာမှာ “Hot” တံဆိပ် ပြမယ်",cov_preview:"Cover အစမ်းမြင်ကွင်း",cov_bad:"ပုံကို မပြနိုင်ပါ – လင့်ခ်ကို ပြန်စစ်ပါ",
 uploader_lbl:"👤 တင်သူ: {0}",uploader_admin:"Admin",hot_on:"🔥 Hot တံဆိပ် ပိတ်မယ် (လက်ရှိ ON)",hot_off:"🔥 Hot တံဆိပ် ဖွင့်မယ် (လက်ရှိ OFF)",hot_set:"Hot တံဆိပ် ပြောင်းပြီးပါပြီ",
 ext_need_sql:"⚠️ ဇာတ်လမ်း ထည့်ပြီးပါပြီ၊ ဒါပေမဲ့ အကျဉ်း/Hot ကို မသိမ်းနိုင်သေးပါ – supabase-v29.sql ကို Run ရန်လိုပါတယ်",
 lbl_cover:"🔗 Cover ပုံလင့်ခ် (Image URL)",lbl_vid1:"🔗 ဗီဒီယိုလင့်ခ် – အပိုင်း ၁ (Video URL)",
 add_note:"ထည့်ပြီးတာနဲ့ ဇာတ်လမ်းကို တန်းဖွင့်ပေးပါမယ် – အပိုင်းနံပါတ်ရွေးပြီး ဗီဒီယိုလင့်ခ် ထည့်နိုင်ပါတယ်။ လင့်ခ်တွေက https:// နဲ့ စရမယ်၊ ဗီဒီယိုက ဖိုင်တိုက်ရိုက်လင့်ခ် (ဥပမာ .mp4) ဖြစ်ရမယ် (YouTube စာမျက်နှာလင့်ခ် မရပါ)။",
 ph_cover_url:"https://... (Cover ပုံလင့်ခ်)",ph_video_url:"https://... (ဗီဒီယိုလင့်ခ် .mp4)",
 adm_vurl_lbl:"🔗 အပိုင်း {0} ဗီဒီယိုလင့်ခ် (Video URL)",adm_vurl_btn:"ဗီဒီယိုလင့်ခ် သိမ်းမယ်",adm_curl_lbl:"🔗 Cover ပုံလင့်ခ် (Image URL)",adm_curl_btn:"Cover လင့်ခ် သိမ်းမယ်",
 bad_url:"လင့်ခ်က https:// နဲ့ စပြီး မှန်ကန်ရမယ်",back_btn:"← နောက်သို့ (Back)",
 vip_btn:"👑 VIP အဖွဲ့ဝင်ဖြစ်ရန် (Creator ဖြစ်ရန်)",vip_title:"👑 VIP အဖွဲ့ဝင် / Creator ဖြစ်ရန်",vip_loading:"ခဏစောင့်ပါ...",
 vip_desc:"VIP ဖြစ်ရင် ဇာတ်လမ်းအားလုံး အကန့်မရှိကြည့်ခွင့်ရပြီး Creator Dashboard ကနေ ကိုယ့်ဗီဒီယိုလင့်ခ်တင်ကာ View အလိုက် ဝင်ငွေရနိုင်ပါတယ်။",
 vip_coin_h:"🪙 Coin နဲ့ ဝယ်ယူရန်",vip_coin_txt:"VIP ဈေး {0} coin · သင့်မှာ {1} coin ရှိပါတယ်",vip_coin_off:"Coin နဲ့ ဝယ်ယူခွင့် လောလောဆယ် မဖွင့်သေးပါ – အောက်က လျှောက်လွှာနည်းလမ်းကို သုံးပါ။",
 vip_buy:"Coin {0} နဲ့ VIP ဝယ်မယ်",vip_buy_q:"Coin နဲ့ VIP ဝယ်ယူမှာ သေချာပါသလား?",vip_no_coin:"Coin မလောက်ပါ",vip_ok:"VIP ဖြစ်သွားပါပြီ 🎉 Creator Dashboard ကို ဖွင့်ပေးထားပါတယ်",vip_now:"သင် VIP ဖြစ်ပြီးသား ဖြစ်ပါတယ် 🎉",
 vip_apply_h:"📝 TikTok Creator လျှောက်လွှာ",vip_apply_txt:"Creator / VIP လျှောက်ထားရန် Follower အနည်းဆုံး 10K ရှိသော TikTok Account Link ထည့်သွင်းပေးပါ။ Admin မှ စစ်ဆေးပြီး အတည်ပြုပေးပါမည်။",
 vip_tt_lbl:"🎵 TikTok Profile Link (မဖြစ်မနေ ဖြည့်ရန်)",vip_tt_ph:"https://www.tiktok.com/@username",vip_tt_req:"TikTok Profile Link ကို ထည့်ပေးပါ",vip_tt_bad:"TikTok လင့်ခ် မမှန်ပါ – https://www.tiktok.com/@username ပုံစံ ဖြစ်ရမယ်",vip_tt_view:"🔗 TikTok ဖွင့်ကြည့်မယ်",vip_approve:"✅ အတည်ပြုမည် (Approve)",vip_reject:"❌ ပယ်ဖျက်မည် (Reject)",
 vip_msg_ph:"အပိုမှတ်ချက် (မရေးလည်းရ)",vip_apply_btn:"VIP လျှောက်လွှာ တင်မယ်",vip_applied:"လျှောက်လွှာ တင်ပြီးပါပြီ",vip_pending:"⏳ လျှောက်လွှာ စစ်ဆေးဆဲပါ – Admin အတည်ပြုပြီးရင် ဒီစာမျက်နှာကို ပြန်ဖွင့်ကြည့်ပါ။",vip_rejected:"❌ ယခင်လျှောက်လွှာ ပယ်ချခံရပါတယ်"},
en:{pick_genre:"Choose a genre",ph_desc:"Synopsis – a short summary of the story (optional)",
 ph_free:"Free episodes (blank = 10)",all_free_chk:"🎁 Everything free (no locked episodes)",
 fixed_price_note:"🔒 Every episode after the free ones is locked at a fixed 30 coins. If the free-episode number is higher than the total, or “Everything free” is ticked, nothing is locked.",
 hot_chk:"🔥 Show a “Hot” badge on the home page",cov_preview:"Cover preview",cov_bad:"Can’t show this image – check the link",
 uploader_lbl:"👤 Uploader: {0}",uploader_admin:"Admin",hot_on:"🔥 Turn Hot badge off (now ON)",hot_off:"🔥 Turn Hot badge on (now OFF)",hot_set:"Hot badge updated",
 ext_need_sql:"⚠️ Drama added, but the synopsis/Hot flag could not be saved yet – run supabase-v29.sql",
 lbl_cover:"🔗 Cover image link (Image URL)",lbl_vid1:"🔗 Video link – episode 1 (Video URL)",
 add_note:"After adding, the drama opens right away – pick an episode number and paste its video link. Links must start with https:// and the video must be a direct file link (e.g. .mp4), not a YouTube page.",
 ph_cover_url:"https://... (cover image link)",ph_video_url:"https://... (video link .mp4)",
 adm_vurl_lbl:"🔗 Episode {0} video link (Video URL)",adm_vurl_btn:"Save video link",adm_curl_lbl:"🔗 Cover image link (Image URL)",adm_curl_btn:"Save cover link",
 bad_url:"The link must be a valid https:// URL",back_btn:"← Back",
 vip_btn:"👑 Become a VIP member (become a Creator)",vip_title:"👑 Become VIP / Creator",vip_loading:"Please wait...",
 vip_desc:"VIP members watch every drama without limits and can post their own video links in the Creator Dashboard to earn per view.",
 vip_coin_h:"🪙 Buy with coins",vip_coin_txt:"VIP price {0} coins · you have {1} coins",vip_coin_off:"Buying with coins is not open yet – use the application below.",
 vip_buy:"Buy VIP for {0} coins",vip_buy_q:"Buy VIP with your coins?",vip_no_coin:"Not enough coins",vip_ok:"You are VIP now 🎉 Creator Dashboard is open",vip_now:"You are already VIP 🎉",
 vip_apply_h:"📝 TikTok Creator application",vip_apply_txt:"To apply as a Creator / VIP, enter the link to a TikTok account with at least 10K followers. An Admin will review and approve it.",
 vip_tt_lbl:"🎵 TikTok profile link (required)",vip_tt_ph:"https://www.tiktok.com/@username",vip_tt_req:"Please enter your TikTok profile link",vip_tt_bad:"Invalid TikTok link – it should look like https://www.tiktok.com/@username",vip_tt_view:"🔗 Open TikTok",vip_approve:"✅ Approve",vip_reject:"❌ Reject",
 vip_msg_ph:"Extra note (optional)",vip_apply_btn:"Submit VIP application",vip_applied:"Application submitted",vip_pending:"⏳ Your application is being reviewed – reopen this page once an Admin approves it.",vip_rejected:"❌ Your previous application was rejected"}};
["my","en"].forEach(function(l){I18N[l]=I18N[l]||{};for(var k in A[l])I18N[l][k]=A[l][k]})})();
/* v41: Threaded Reply + 1-on-1 Chat စာသားများ */
(function(){var A={
my:{n_chat:"ချတ်",cm_reply:"ပြန်စာ",cm_replying:"{0} ကို စာပြန်နေသည်",cm_view_rep:"ပြန်စာ {0} ခု ကြည့်မယ်",cm_hide_rep:"ပြန်စာ ဖျောက်မယ်",cm_ph_rep:"ပြန်စာရေးပါ...",
 ch_title:"ချတ်",ch_search_ph:"အမည်နဲ့ လူရှာပါ (အနည်းဆုံး ၂ လုံး)",ch_login:"ချတ်ဖို့ Login အရင်ဝင်ပါ",ch_none:"စကားပြောထားတာ မရှိသေးပါ – အပေါ်က ရှာဖွေရေးကနေ စတင်ပါ (သို့) မှတ်ချက်ထဲက အမည်ကို နှိပ်ပါ",
 ch_ph:"စာရိုက်ပါ...",ch_send:"ပို့မယ်",ch_empty:"စကားစပြောလိုက်ပါ 👋",ch_you:"သင်: ",ch_need_sql:"supabase-v41-reply-chat.sql ကို Supabase မှာ အရင် Run ပါ",ch_nores:"ရှာမတွေ့ပါ",ch_self:"ကိုယ့်ကိုယ်ကို ချတ်လို့မရပါ",ch_fast:"စာပို့တာ မြန်လွန်းနေပါတယ် – ခဏစောင့်ပါ",ch_fail:"ပို့မရပါ: {0}",ch_loading:"ခဏစောင့်ပါ...",ch_chat_tip:"ချတ်ရန် နှိပ်ပါ",ch_photo:"📷 ဓာတ်ပုံ",ch_photo_btn:"ဓာတ်ပုံပို့မယ်",ch_photo_exp:"ဓာတ်ပုံကို ၇ ရက်ပြည့်၍ ဖျက်ပြီးပါပြီ",ch_photo_note:"ဓာတ်ပုံကို ၇ ရက်ပြည့်လျှင် အလိုအလျောက် ဖျက်ပါမည်",ch_days_left:"{0} ရက်ကျန်",ch_sending_img:"ဓာတ်ပုံ ပို့နေပါသည်...",ch_img_big:"ဓာတ်ပုံ ကြီးလွန်းပါတယ် (၂၅MB အောက်)",ch_need_sql2:"supabase-v42-chat-photos.sql ကို Supabase မှာ အရင် Run ပါ",ch_seen:"ဖတ်ပြီး",ch_close:"ပိတ်မယ်",ch_save:"ဖုန်းထဲ သိမ်းမယ်",ch_saved:"✅ ဓာတ်ပုံ သိမ်းပြီးပါပြီ",ch_save_fail:"သိမ်းမရပါ – ပုံကို ဖိနှိပ်ထားပြီး သိမ်းပါ"},
en:{n_chat:"Chat",cm_reply:"Reply",cm_replying:"Replying to {0}",cm_view_rep:"View {0} replies",cm_hide_rep:"Hide replies",cm_ph_rep:"Write a reply...",
 ch_title:"Chat",ch_search_ph:"Find people by name (min. 2 letters)",ch_login:"Log in to chat",ch_none:"No conversations yet – search above or tap a name in the comments",
 ch_ph:"Type a message...",ch_send:"Send",ch_empty:"Say hi 👋",ch_you:"You: ",ch_need_sql:"Run supabase-v41-reply-chat.sql in Supabase first",ch_nores:"No one found",ch_self:"You can’t chat with yourself",ch_fast:"Sending too fast – wait a moment",ch_fail:"Couldn’t send: {0}",ch_loading:"Please wait...",ch_chat_tip:"Tap to chat",ch_photo:"📷 Photo",ch_photo_btn:"Send a photo",ch_photo_exp:"This photo was deleted after 7 days",ch_photo_note:"Photos are deleted automatically after 7 days",ch_days_left:"{0}d left",ch_sending_img:"Sending photo...",ch_img_big:"Photo too large (max 25MB)",ch_need_sql2:"Run supabase-v42-chat-photos.sql in Supabase first",ch_seen:"Seen",ch_close:"Close",ch_save:"Save to phone",ch_saved:"✅ Photo saved",ch_save_fail:"Couldn’t save – press and hold the photo to save it"}};
["my","en"].forEach(function(l){I18N[l]=I18N[l]||{};for(var k in A[l])I18N[l][k]=A[l][k]})})();
/* v44: Login Gate (v45: Login ပြီးရင် auto-play မလုပ် – ▶ ထပ်နှိပ်မှ play) + နေ့စဉ် ကျပ် ၂၀၀ / ဖုန်းဘေ စာသားများ */
(function(){var A={
my:{gt_title:"ဗီဒီယိုကြည့်ရန် Login ဝင်ပါ",gt_sub:"အကောင့်မရှိသေးရင် အခမဲ့ ဖွင့်လိုက်ပါ – ပြီးတာနဲ့ ခုနှိပ်ခဲ့တဲ့ ဗီဒီယိုကို အသင့်ပြင်ထားပေးပါမယ်၊ ▶ ကို ထပ်နှိပ်မှ စဖွင့်ပါမယ်",rdy_tap:"နှိပ်ပြီး ကြည့်မယ်",rdy_resume:"အပိုင်း {0} မှ ဆက်ကြည့်မယ်",
 ky_title:"💰 နေ့စဉ် ကျပ် ၂၀၀ ဆု",ky_bal:"စုမိငွေ",ky_unit:"ကျပ်",ky_day_n:"ရက် {0}",
 ky_claim:"ကျပ် {0} ယူမယ်",ky_claimed:"ဒီနေ့ ယူပြီးပါပြီ – မနက်ဖြန် ပြန်လာပါ",ky_gain:"ကျပ် {0} ရပါပြီ 🎉",
 ky_need:"နောက်ထပ် {0} ရက် ယူရင် ကျပ် ၁,၀၀၀ ပြည့်ပြီး ဖုန်းဘေ ထုတ်လို့ရပါပြီ",ky_full:"🎉 ကျပ် ၁,၀၀၀ ပြည့်ပါပြီ – ဖုန်းဘေ ထုတ်ယူနိုင်ပါပြီ",
 ky_wd_title:"📱 ဖုန်းဘေ ထုတ်ယူရန်",ky_phone_ph:"ဖုန်းနံပါတ် (ဥပမာ 09xxxxxxxxx)",ky_wd_btn:"ကျပ် {0} ဖုန်းဘေ ထုတ်မယ်",
 ky_need_op:"ဖုန်းကုမ္ပဏီ (MPT / ATOM / U9 / Mytel) ရွေးပါ",ky_bad_phone:"ဖုန်းနံပါတ် မှန်ကန်စွာ ထည့်ပါ (09 နဲ့ စရမယ်)",
 ky_wd_q:"{0} ({1}) သို့ ကျပ် {2} တန် ဖုန်းဘေ ထုတ်ယူမှာ သေချာပါသလား?",ky_wd_ok:"ထုတ်ယူမှု တင်ပြီးပါပြီ ✅ စစ်ဆေးပြီး ဖုန်းဘေ ပို့ပေးပါမယ်",
 ky_hist:"ထုတ်ယူမှု မှတ်တမ်း",ky_st_pending:"⏳ စောင့်ဆိုင်းဆဲ",ky_st_paid:"✅ ပေးပြီး",ky_st_rejected:"❌ ပယ်ချ (ပြန်အမ်းပြီး)",
 ky_done:"ဒီနေ့အတွက် ယူပြီးသားပါ",ky_need_sql:"supabase-v44-kyat-wallet.sql ကို Supabase မှာ အရင် Run ပါ",ky_retry:"ပြန်ကြိုးစားမယ်",
 ky_note:"တစ်ရက် ၁ ကြိမ် (မြန်မာစံတော်ချိန် သန်းခေါင်ယံမှာ ပြန်စ) · ကျပ် ၁,၀၀၀ ပြည့်ရင် ထုတ်ယူနိုင် · ထုတ်ပြီးရင် လက်ကျန်ကို ဆက်စုလို့ရ"},
en:{gt_title:"Log in to watch",gt_sub:"No account yet? Sign up free – the video you tapped will be ready afterwards; tap ▶ again to start",rdy_tap:"Tap to watch",rdy_resume:"Continue from episode {0}",
 ky_title:"💰 Daily 200 Kyat reward",ky_bal:"Saved",ky_unit:"Kyat",ky_day_n:"Day {0}",
 ky_claim:"Claim {0} Kyat",ky_claimed:"Claimed today – come back tomorrow",ky_gain:"+{0} Kyat 🎉",
 ky_need:"Claim {0} more day(s) to reach 1,000 Kyat and withdraw phone credit",ky_full:"🎉 You have 1,000 Kyat – you can withdraw phone credit now",
 ky_wd_title:"📱 Withdraw phone credit",ky_phone_ph:"Phone number (e.g. 09xxxxxxxxx)",ky_wd_btn:"Withdraw {0} Kyat credit",
 ky_need_op:"Choose an operator (MPT / ATOM / U9 / Mytel)",ky_bad_phone:"Enter a valid phone number (must start with 09)",
 ky_wd_q:"Withdraw {2} Kyat of credit to {0} ({1})?",ky_wd_ok:"Request sent ✅ We will review it and send your credit",
 ky_hist:"Withdrawal history",ky_st_pending:"⏳ Pending",ky_st_paid:"✅ Paid",ky_st_rejected:"❌ Rejected (refunded)",
 ky_done:"Already claimed today",ky_need_sql:"Run supabase-v44-kyat-wallet.sql in Supabase first",ky_retry:"Retry",
 ky_note:"Once per day (resets at midnight Myanmar time) · withdraw at 1,000 Kyat · the remaining balance keeps growing after a withdrawal"}};
["my","en"].forEach(function(l){I18N[l]=I18N[l]||{};for(var k in A[l])I18N[l][k]=A[l][k]})})();
var NAV={hd:0,nb:0,nr:0};
var BOOT={qs:new URLSearchParams(location.search),hs:new URLSearchParams((location.hash||"").replace(/^#/,"")),hash:location.hash||"",search:location.search||""};
var BUCKET=C.BUCKET||"shwezat-media",MAXMB=C.MAXMB||50;
/* v42: SVG icons (Bottom nav + Chat) */
function svgI(p,sz){return'<svg width="'+(sz||24)+'" height="'+(sz||24)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+"</svg>"}
var ICO={
 home:svgI('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',23),
 star:svgI('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',23),
 heart:svgI('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',23),
 chat:svgI('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',23),
 user:svgI('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',23),
 back:svgI('<polyline points="15 18 9 12 15 6"/>',24),
 img:svgI('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',22),
 send:svgI('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',20),
 x:svgI('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',22),
 dl:svgI('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',20),
 search:svgI('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',18)};
function mkClient(k){return window.supabase.createClient(C.SUPABASE_URL,k,{auth:{flowType:"implicit",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true,storage:window.localStorage}})}
var SAMPLE=[["အစားထိုးမေမေ","ပျော်ရွှင်စရာ","#7a3b2e","#d9a066"],["မသန်စွမ်းသူဌေးကြီးနဲ့ လက်ထပ်ခြင်း","အချစ်ဇာတ်လမ်း","#3a2a5a","#c06a8a"],["သူ့ရဲ့ သီးသန့်လူနာ","ချစ်ခြင်းမေတ္တာ","#1f3a4a","#c97b5a"],["အစားထိုးသတို့သမီး","ပြန်လည်ရှင်သန်ခြင်း","#5a2a2a","#e0b15a"],["မာဖီးယားထဲ လျှို့ဝှက်စုံထောက်","ထိတ်လန့်ဖွယ်","#14262a","#5aa89a"],["အမွေစားသမီး နိုးထလာခြင်း","စိတ်ကူးယဉ်","#1d3b4f","#e3b765"]].map(function(x,i){return{id:"s"+(i+1),t:x[0],g:x[1],eps:20,a:x[2],b:x[3],v:(9-i)*100000,vids:{},price:30,free:10,cover:null,cp:null}});
function ls(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function lget(k){try{return localStorage.getItem(k)}catch(e){return null}}
var S={peers:{},chat:null,chatUn:0,inbox:null,noRep:false,noChat:false,tab:"home",rank:"hot",q:"",me:null,dr:SAMPLE,live:false,sel:null,ep:0,mode:"login",fp:null,recov:false,dash:false,creatorDash:false,creatorData:null,creatorFiles:{},cc:{},lang:lget("zlang")==="en"?"en":"my",spd:parseFloat(lget("zsp"))||1,inst:null,key:"",list:ls("zl",[]),un:{},pend:null,pendTap:false,gmode:"login",kw:null,kwBusy:false,authDone:false};
function t(k){var d=I18N[S.lang]||I18N.my,s=d[k];if(s==null)s=I18N.my[k];if(s==null)s=k;for(var i=1;i<arguments.length;i++)s=s.split("{"+(i-1)+"}").join(arguments[i]);return s}
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function save(){try{localStorage.setItem("zl",JSON.stringify(S.list))}catch(e){}}
function toast(m){var e=$("#toast");e.textContent=m;e.className="toast show";clearTimeout(toast.h);toast.h=setTimeout(function(){e.className="toast"},2400)}
function fail(m){m=String(m||"Unknown error");toast(m);var e=$("#toast");clearTimeout(toast.h);toast.h=setTimeout(function(){e.className="toast"},7000);var b=$("#err");if(b){b.style.display="block";b.textContent=m}}
function clrErr(){var b=$("#err");if(b)b.style.display="none"}
function today(){return new Date().toISOString().slice(0,10)}
/* v45: အသစ်ဆုံး (id အကြီးဆုံး) ကို ထိပ်ဆုံး */
function newest(a,b){return(+b.id||0)-(+a.id||0)}
function find(id){for(var i=0;i<S.dr.length;i++)if(String(S.dr[i].id)===String(id))return S.dr[i]}
function isAdm(){return !!(SB&&S.me&&S.me.is_admin)}
function col(c,d){return /^#[0-9a-f]{3,8}$/i.test(c||"")?c:d}
function bg(d,gi){
 if(d.cover&&!gi)return"background-color:"+col(d.a,"#3a2a5a")+";background-image:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(10,6,4,.85)),url('"+encodeURI(d.cover).replace(/['()]/g,escape)+"');background-size:cover;background-position:center";
 return"background:linear-gradient(160deg,"+col(d.a,"#3a2a5a")+","+col(d.b,"#c06a8a")+" 150%)"}
/* ===== v31: Cloudinary သက်သာစေရန် – Lazy image loader (transformation/resize လုံးဝမခေါ် – မူလ URL အတိုင်းပဲ) ===== */
var IMG={ok:{},bad:{},tr:{}},LZ=null,lzT=0;
function pimgTag(u,eager,cls){
 if(!u||IMG.bad[u])return"";
 var ok=!!IMG.ok[u];
 return'<img class="'+(cls||"pimg")+(ok?" ok":"")+'" alt="" decoding="async" data-u="'+esc(u)+'" '+((ok||eager)?"src":"data-src")+'="'+esc(u)+'">'}
function lzLoad(im){var u=im.getAttribute("data-src");if(!u)return;im.removeAttribute("data-src");im.src=u}
function lzScan(){var l=document.querySelectorAll("img[data-src]");for(var i=0;i<l.length;i++){if(LZ)LZ.observe(l[i]);else lzLoad(l[i])}}
function lzInit(){
 if("IntersectionObserver"in window)LZ=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){LZ.unobserve(e.target);lzLoad(e.target)}})},{rootMargin:"200px 0px"});
 try{new MutationObserver(function(){if(lzT)return;lzT=requestAnimationFrame(function(){lzT=0;lzScan()})}).observe(document.body,{childList:true,subtree:true})}catch(e){}
 lzScan()}
if(document.body)lzInit();else document.addEventListener("DOMContentLoaded",lzInit);
document.addEventListener("load",function(e){var im=e.target;if(!im||im.tagName!=="IMG"||!im.classList||!im.classList.contains("pimg"))return;
 var u=im.getAttribute("data-u");if(u)IMG.ok[u]=1;im.classList.add("ok");var p=im.parentNode;if(p&&p.classList)p.classList.remove("ld")},true);
document.addEventListener("error",function(e){var im=e.target;if(!im||im.tagName!=="IMG"||!im.classList||!im.classList.contains("pimg"))return;
 var u=im.getAttribute("data-u");if(!u)return;var p=im.parentNode;
 /* မရရင် တစ်ကြိမ်ပဲ ပြန်စမ်း – ပြီးရင် Gradient fallback နဲ့ပဲ ပြ (request ထပ်မခေါ်) */
 if(!IMG.tr[u]){IMG.tr[u]=1;setTimeout(function(){if(im.isConnected&&navigator.onLine!==false){im.removeAttribute("src");im.setAttribute("src",u)}else if(p&&p.classList){p.classList.remove("ld");p.classList.add("fb")}},3500);return}
 IMG.bad[u]=1;im.style.display="none";if(p&&p.classList){p.classList.remove("ld");p.classList.add("fb")}},true);
/* ဗီဒီယို ပိတ်/ပြောင်းရင် download ဆက်မဆွဲအောင် ရပ် (Cloudinary bandwidth သက်သာ) – ၅၀၀ms နောက်မှ ဖြုတ်မှ ကြည့်ပြီးနေရာ (resume) သိမ်းပြီးဖြစ်မယ် */
function killVid(v){try{v.pause()}catch(e){}setTimeout(function(){try{v.removeAttribute("src");v.load()}catch(e){}},500)}
function isVip(){return!!(S.me&&S.me.is_vip)}
function locked(d,n){return!(isAdm()||isVip()||d.price<=0||n<=d.free||S.un[d.id+"_"+n])}
function pubUrl(p){return p?(/^https?:/i.test(p)?p:SB.storage.from(BUCKET).getPublicUrl(p).data.publicUrl):null}
/* ---------- v17: Cloudinary Unsigned Upload (api_key လုံးဝမပို့ – file + upload_preset ၂ ခုတည်း) ---------- */
var CBMAX=200*1048576,CLD_DEF_NAME="hdppeivq",CLD_DEF_PRESET="shwezat_unsigned";
function cdOk(u){return /^https:\/\/[^\s"'<>]+$/i.test(String(u||"").trim())}
function cldName(){var n=String((window.CFG&&window.CFG.CLOUDINARY_CLOUD_NAME)||CLD_DEF_NAME).trim();return n||CLD_DEF_NAME}
function cldPreset(){var p=String((window.CFG&&window.CFG.CLOUDINARY_UPLOAD_PRESET)||CLD_DEF_PRESET).trim();return p||CLD_DEF_PRESET}
/* ဖိုင်ကို Cloudinary ပေါ်တင် (XMLHttpRequest + % progress) -> {url} / {error}   url = response.secure_url */
function catUp(f,name,cb){return new Promise(function(res){
 if(f.size>CBMAX){res({error:"big"});return}
 var cn=cldName(),fd=new FormData();
 fd.append("file",f,name);fd.append("upload_preset",cldPreset());
 var x=new XMLHttpRequest();x.open("POST","https://api.cloudinary.com/v1_1/"+encodeURIComponent(cn)+"/auto/upload");
 x.upload.onprogress=function(e){if(e.lengthComputable&&cb)cb(Math.round(e.loaded*100/e.total))};
 x.onload=function(){
  var j={};try{j=JSON.parse(x.responseText)}catch(e){}
  if(x.status>=200&&x.status<300&&j&&j.secure_url&&cdOk(j.secure_url)){res({url:j.secure_url});return}
  var m=(j&&j.error&&j.error.message)||("HTTP "+x.status);
  if(/unknown api key|invalid cloud_name|cloud_name/i.test(m))m+=" (Cloud Name \""+cn+"\" \u1019\u103e\u1014\u103a\u1019\u103e\u1014\u103a\u1019\u101e\u1010\u103a? Cloudinary Dashboard \u1019\u103e\u102c \u1005\u1005\u103a\u1015\u102b)";
  else if(/preset/i.test(m))m+=" (Preset \""+cldPreset()+"\" \u1000\u102d\u102f Unsigned \u1021\u1016\u103c\u1005\u103a \u1011\u102c\u1038\u1015\u102b)";
  res({error:m})};
 x.onerror=function(){res({error:"net"})};
 x.ontimeout=function(){res({error:"net"})};
 x.send(fd)})}
/* ===== v32: ဗီဒီယိုကို PixelDrain သို့ တိုက်ရိုက်တင် (Admin သာ) – POST https://pixeldrain.com/api/file ===== */
var PDMAX=2*1024*1048576,PD_BUSY={},PD_NET="ချိတ်ဆက်မရပါ (browser က request ကို ပိတ်လိုက်တာ ဒါမှမဟုတ် ကွန်ရက်ပြတ်တာ) – ဖြစ်နိုင်တဲ့ အကြောင်းရင်း: (၁) အင်တာနက်ပြတ်/မတည်ငြိမ် (၂) CORS/CSP ပိတ်ထား – Netlify _headers ထဲက Content-Security-Policy ရဲ့ connect-src မှာ https://pixeldrain.com မပါခြင်း (၃) AdBlock/VPN/Private DNS က pixeldrain.com ကို ပိတ်ထားခြင်း (၄) API Key ထဲမှာ မမှန်တဲ့ စာလုံးပါခြင်း (၅) ဖိုင်ကြီးလွန်းလို့ ဖုန်း memory မလောက်ခြင်း";
function pdKey(ask){
 var k="";try{k=String((window.CFG&&window.CFG.PIXELDRAIN_API_KEY)||localStorage.getItem("pd_key")||"").trim()}catch(e){}
 if(!k&&ask){var x=prompt("PixelDrain API Key ထည့်ပါ\n(pixeldrain.com → Account → API keys မှာ ယူပါ)\nဒီဖုန်း/Browser ထဲမှာပဲ သိမ်းထားမယ်။","");k=String(x||"").trim();if(k){try{localStorage.setItem("pd_key",k)}catch(e){}}}
 return k}
function pdMB(n){return(n/1048576).toFixed(n>=104857600?0:1)}
function pdErrTxt(st,j){
 var c=(j&&j.value)||"",m=(j&&j.message)||"";
 if(st===401||/authentication/i.test(c)){try{localStorage.removeItem("pd_key")}catch(e){}return"API Key မှားနေ/မရှိပါ ("+(c||"401")+") – သိမ်းထားတဲ့ Key ကို ဖျက်လိုက်ပြီ၊ ခလုတ်ကို ပြန်နှိပ်ပြီး Key အမှန် ထည့်ပါ (config.js ထဲက PIXELDRAIN_API_KEY ကို သုံးထားရင် အဲဒီမှာ ပြင်ပါ)"}
 if(st===403)return"PixelDrain က ပိတ်ပင်ထားပါတယ် ("+(c||"403")+") – "+(/ip_banned/.test(c)?"ဒီ IP ကို ban ထားတယ် (VPN ပိတ်ကြည့်ပါ)":/account/.test(c)?"Account ကို ban ထားတယ်":"Key/Account အခွင့်အရေး မလုံလောက်ပါ")
 if(st===413||/too_large/.test(c))return"ဖိုင်က သင့် PixelDrain Plan ခွင့်ပြုတာထက် ကြီးနေပါတယ် (file_too_large)"
 if(st===422||/no_file/.test(c))return"ဖိုင်ကို ဖတ်မရ/ဗလာဖြစ်နေပါတယ် (no_file) – ဖိုင်ကို ပြန်ရွေးပါ"
 if(st===429)return"တောင်းဆိုမှု များလွန်းလို့ ခဏ ပိတ်ထားပါတယ် (429) – မိနစ်အနည်းငယ်စောင့်ပြီး ပြန်စမ်းပါ"
 if(st>=500)return"PixelDrain server ပြဿနာ ("+st+(c?" "+c:"")+") – နောက်မှ ပြန်စမ်းပါ"
 return"PixelDrain က လက်မခံပါ (HTTP "+st+(c?" · "+c:"")+(m?" · "+m:"")+")"}
function pdUp(f,name,cb){return new Promise(function(res){
 var key=pdKey(1);if(!key){res({error:"API Key မထည့်ထားလို့ မတင်ဖြစ်ပါ – ခလုတ်ကို ပြန်နှိပ်ပြီး PixelDrain API Key ထည့်ပါ"});return}
 if(typeof navigator!=="undefined"&&navigator.onLine===false){res({error:"အင်တာနက် မရှိပါ (offline) – ချိတ်ဆက်ပြီး ပြန်စမ်းပါ"});return}
 var auth;try{auth="Basic "+btoa(":"+key)}catch(e){res({error:"API Key ထဲမှာ မမှန်တဲ့ စာလုံးပါနေပါတယ် – Key ကို ပြန်ကူးထည့်ပါ"});return}
 var fd=new FormData();fd.append("name",name);fd.append("file",f,name);
 var x=new XMLHttpRequest(),done=false;
 function fin(o){if(done)return;done=true;window.onbeforeunload=null;res(o)}
 x.open("POST","https://pixeldrain.com/api/file");x.setRequestHeader("Authorization",auth);
 window.onbeforeunload=function(e){e.preventDefault();e.returnValue="";return""};
 x.upload.onprogress=function(e){if(e.lengthComputable&&cb)cb(Math.min(99,Math.round(e.loaded*100/e.total)),e.loaded,e.total)};
 x.upload.onload=function(){if(cb)cb(100,f.size,f.size,1)};
 x.onload=function(){
  var j=null;try{j=JSON.parse(x.responseText)}catch(e){}
  if(x.status>=200&&x.status<300&&j&&j.id&&/^[A-Za-z0-9_-]{3,40}$/.test(j.id)&&j.success!==false){fin({url:"https://pixeldrain.com/api/file/"+j.id,id:j.id});return}
  fin({error:pdErrTxt(x.status,j)})};
 x.onerror=function(){fin({error:PD_NET})};
 x.ontimeout=function(){fin({error:"အချိန်ကြာလွန်းလို့ ရပ်သွားပါတယ် (timeout) – အင်တာနက် မြန်မြန်ရတဲ့နေရာမှာ ပြန်စမ်းပါ"})};
 x.onabort=function(){fin({error:"တင်တာကို ရပ်လိုက်ပါတယ်"})};
 try{x.send(fd)}catch(e){fin({error:"ဖိုင်ကို ဖတ်မရပါ ("+(e&&e.message||e)+") – ဖိုင်ကို ပြန်ရွေးပါ"})}})}
function upErr(e){
 if(e==="big")return"ဖိုင် 200MB ထက် ကြီးနေပါသည် — Link ထည့်ပါ";
 return"တင်မရပါ: "+(e==="net"?"အင်တာနက်/ချိတ်ဆက်မှု ပြတ်သွားပါတယ် (သို့)":e)}
function pickBtn(tid,kind,flush,label){return'<div style="padding:'+(flush?"0":"0 16px")+' 8px"><label class="chip up">'+(label?esc(label):(kind==="vid"&&isAdm()?"📁 ဖုန်းထဲမှ ဗီဒီယိုရွေးတင်ရန် (PixelDrain Auto Link)":"📁 ဖုန်းထဲမှ ဖိုင်ရွေးတင်ရန် (Cloudinary Auto Link)"))+'<input class="fi" type="file" accept="'+(kind==="img"?"image/*":"video/*")+'" data-c="pick" data-t="'+tid+'" data-k="'+kind+'"></label><div id="st_'+tid+'"></div></div>'}
function pickSt(tid,msg,pct,bad){var e=$("#st_"+tid);if(!e)return;e.innerHTML='<div class="note" style="padding:6px 0 0;'+(bad?"color:var(--coral)":"")+'">'+esc(msg)+"</div>"+(pct!=null?'<div class="pbar"><i style="width:'+pct+'%"></i></div>':"")}
async function pickUp(f,tid,kind){
 var inp=$("#"+tid);
 if(kind==="img"&&f.type&&f.type.indexOf("image")!==0){pickSt(tid,t("only_img"),null,1);return}
 if(kind==="vid"&&f.type&&f.type.indexOf("video")!==0){pickSt(tid,t("only_video"),null,1);return}
 var usePD=(kind==="vid"&&isAdm());
 if(usePD&&PD_BUSY[tid]){pickSt(tid,"⏳ ယခင်ဖိုင် တင်နေဆဲပါ – ပြီးမှ ထပ်ရွေးပါ");return}
 if(usePD&&f.size>PDMAX){pickSt(tid,"ဖိုင် 2GB ထက် ကြီးနေပါသည် ("+pdMB(f.size)+" MB) – ဗီဒီယိုကို ချုံ့ပြီး ပြန်ရွေးပါ",null,1);return}
 if(!usePD&&f.size>CBMAX){pickSt(tid,upErr("big"),null,1);return}
 pickSt(tid,usePD?"⏳ PixelDrain သို့ ပြင်ဆင်နေပါသည်... ("+pdMB(f.size)+" MB)":"⏳ တင်နေပါသည်... (0%)",0);
 if(kind==="img"){try{if(window.__pvB)URL.revokeObjectURL(window.__pvB);window.__pvB=URL.createObjectURL(f);covPrev(tid,window.__pvB)}catch(e){}}
 try{
  var body=f,name="f"+Date.now()+"."+vidExt(f);
  if(kind==="img"){body=await shrink(f);name="f"+Date.now()+".jpg"}
  if(usePD){
   PD_BUSY[tid]=1;var rp;
   try{rp=await pdUp(body,name,function(pc,ld,tt,wait){
    pickSt(tid,wait?"⏳ 100% – ဖိုင်အားလုံး ပို့ပြီးပါပြီ၊ PixelDrain က လက်ခံအတည်ပြုနေပါသည်... (ခဏစောင့်ပါ၊ မပိတ်ပါနဲ့)":"⏳ PixelDrain သို့ တင်နေပါသည်... "+pc+"% ("+pdMB(ld)+" / "+pdMB(tt)+" MB) – မပိတ်ပါနဲ့",pc)})}
   finally{PD_BUSY[tid]=0}
   if(rp.error){pickSt(tid,"❌ PixelDrain သို့ တင်မရပါ: "+rp.error,null,1);return}
   var i3=$("#"+tid);if(i3)i3.value=rp.url;
   pickSt(tid,"✅ PixelDrain သို့ တင်ပြီးပါပြီ (ID: "+rp.id+") – Video URL ထဲ အလိုအလျောက် ဖြည့်ပေးပြီး၊ သိမ်းဖို့ ခလုတ်ကို နှိပ်ပါ");
   return}
  var r=await catUp(body,name,function(pc){pickSt(tid,"⏳ တင်နေပါသည်... ("+pc+"%)",pc)});
  if(r.error){pickSt(tid,upErr(r.error),null,1);return}
  var i2=$("#"+tid);if(i2)i2.value=r.url;
  pickSt(tid,"✅ တင်ပြီးပါပြီ – လင့်ခ် အလိုအလျောက် ဖြည့်ပေးပြီး (သိမ်းဖို့ ခလုတ်ကို နှိပ်ပါ)")
 }catch(e){pickSt(tid,upErr(e&&e.message||String(e)),null,1)}}
function sq(f,n){return new Promise(function(res){
 try{var im=new Image(),u=URL.createObjectURL(f);
  im.onload=function(){var m=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=n;
   c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||f)},"image/jpeg",.85)};
  im.onerror=function(){URL.revokeObjectURL(u);res(f)};im.src=u}catch(e){res(f)}})}
async function setAvatar(f){
 if(!SB||!S.me)return;
 if(f.type&&f.type.indexOf("image")!==0){toast(t("only_img"));return}
 try{
  toast("⏳ ပုံပြင်ဆင်နေပါသည်...");
  var blob=await sq(f,300);
  var r=await catUp(blob,"avatar"+Date.now()+".jpg",function(pc){toast("⏳ တင်နေပါသည်... ("+pc+"%)")});
  if(r.error){toast(upErr(r.error));return}
  var q=await SB.rpc("set_my_avatar",{p_url:r.url});
  if(q.error){toast(/function|schema/i.test(q.error.message)?"supabase-v14-patch.sql ကို Run ရန်လိုပါတယ်":q.error.message);return}
  S.me.avatar_url=r.url;S.cc[S.me.id]={name:S.me.name,avatar_url:r.url};render();toast("✅ Profile ပုံ ပြောင်းပြီးပါပြီ")
 }catch(e){toast(upErr(e&&e.message||String(e)))}}
function avBg(u){return/^https:\/\//i.test(u||"")?"background:url('"+esc(encodeURI(u).replace(/'/g,"%27"))+"') center/cover":""}
function avDot(u,sz){return'<span class="avs" style="width:'+sz+'px;height:'+sz+'px;'+avBg(u)+'">'+(u?"":"☺")+"</span>"}
function byName(id){var c=S.cc[id];return c?avDot(c.avatar_url,20)+" "+esc(c.name||id):esc(id||"")}
function byHtml(d){var c=d&&d.o&&S.cc[d.o];return c?'<div style="display:flex;align-items:center;gap:8px;margin:8px 0">'+avDot(c.avatar_url,26)+'<span class="sub" style="color:var(--mute)">တင်ဆက်သူ: '+esc(c.name||"Creator")+"</span></div>":""}
async function loadCC(ids){
 if(!SB)return;
 var need=(ids||[]).filter(function(x,i,a){return x&&a.indexOf(x)===i&&!S.cc[x]});
 if(!need.length)return;
 try{var r=await SB.rpc("get_public_profiles",{p_ids:need});
  (r.data||[]).forEach(function(x){S.cc[x.id]={name:x.name,avatar_url:x.avatar_url}})}catch(e){}}
function okUrl(u){return /^https:\/\/[^\s"'<>]+$/i.test(u||"")&&String(u).length<=2000}
function backbar(){return'<button class="backtop" data-a="navback">'+t("back_btn")+"</button>"}
function fmt(v){return v>=1e6?(v/1e6).toFixed(1)+"M":v>=1e3?(v/1e3).toFixed(1)+"K":String(v)}
/* v38: Admin View Editor (Password ဖြင့် Admin ဝင်) – Admin mode ဖွင့်ထားမှသာ ✎ ခလုတ်ပေါ် */
function isVE(){return !!(S.vpw||isAdm())}
function editBtn(d){return isVE()?'<button class="vedit" type="button" data-a="editviews" data-v="'+esc(d.id)+'" aria-label="Edit views" title="Edit views">✎</button>':""}
function parseViews(x){var m=String(x==null?"":x).replace(/[,\s_]/g,"").match(/^(\d+(?:\.\d+)?)([kKmM])?$/);if(!m)return null;var n=parseFloat(m[1]);if(m[2]){n*=/k/i.test(m[2])?1e3:1e6}n=Math.round(n);return n>=0&&n<=2000000000?n:null}
/* v39: Admin Like Editor – likes (150 / "1.2K") ကို Admin က စိတ်ကြိုက်ပြင်၊ DB မှာသိမ်း၊ လူတိုင်းမြင် */
function likeBtn(d){return isVE()?'<button class="ledit" type="button" data-a="editlikes" data-v="'+esc(d.id)+'" aria-label="Edit likes" title="Edit likes">♥ '+fmt(d.lk||0)+' ✎</button>':""}
function likeIcon(d){return isVE()?'<button class="lpen" type="button" data-a="editlikes" data-v="'+esc(d.id)+'" aria-label="Edit likes" title="Edit likes">✎</button>':""}
function poster(d,tag){var u=d.cover,has=!!(u&&!IMG.bad[u]);
 return'<div class="poster'+(has?(IMG.ok[u]?"":" ld"):" fb")+'" style="'+bg(d,1)+'">'+(has?pimgTag(u)+'<i class="pshade"></i>':"")+(tag?'<span class="tag">Hot</span>':"")+"</div>"}
function card(d,tag){return'<div class="card" data-a="open" data-v="'+esc(d.id)+'"><div class="cpw">'+poster(d,tag)+'<span class="pvg"></span><span class="pv">▶ '+fmt(d.v||0)+"</span>"+likeBtn(d)+editBtn(d)+"</div>"+'<p class="ct">'+esc(d.t)+"</p></div>"}
function row(d,n){return'<div class="row" data-a="open" data-v="'+esc(d.id)+'">'+(n?'<span class="rank">'+n+"</span>":"")+poster(d)+'<div class="info"><strong>'+esc(d.t)+'</strong><div class="sub">'+esc(d.g)+" · "+t("eps_n",d.eps)+'</div></div><span class="heat">▶ '+fmt(d.v)+"</span>"+likeBtn(d)+editBtn(d)+"</div>"}
function note(x){return'<p class="note">'+x+"</p>"}
var GSVG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function h3(x,big){return'<h3 class="serif"'+(big?' style="font-size:24px"':"")+">"+x+"</h3>"}

/* ===== v30: Hero Banner = လွန်ခဲ့သော ၇ ရက် ကြည့်ရှုမှု အများဆုံး Top 6 Swipe Carousel ===== */
var HC={t:null,key:"",go:null};
function heroPick(){
 var need=Math.min(6,S.dr.length),out=[],seen={},wk=(S.live&&S.wk)||[];
 wk.forEach(function(x){var d=find(x.id);if(d&&!seen[d.id]&&x.v>0){seen[d.id]=1;out.push({d:d,v:x.v})}});
 if(need&&out.length>=need)return{mode:"wk",l:out.slice(0,need)};
 /* တစ်ပတ်အတွင်း View data မစုံသေးရင် စုစုပေါင်း View အများဆုံးနဲ့ အစားထိုး */
 var l=S.dr.slice().sort(function(x,y){return y.v-x.v}).slice(0,need);
 return{mode:"tot",l:l.map(function(d){return{d:d,v:d.v}})}}
function heroHtml(){
 var p=heroPick(),h='<div class="hcar"><div class="htrack" id="htrack">';
 p.l.forEach(function(x,i){var d=x.d;
  var pic=(d.cover&&!IMG.bad[d.cover])?pimgTag(d.cover,!i,"hpic pimg"):"";
  var fb="background:linear-gradient(160deg,"+col(d.a,"#3a2a5a")+","+col(d.b,"#c06a8a")+" 150%)";
  h+='<div class="hslide" data-a="open" data-v="'+esc(d.id)+'" style="'+fb+'">'+pic+'<div class="hshade"></div><span class="hrk">#'+(i+1)+' TOP</span><div class="meta"><span class="heat">▶ '+t("viewed",fmt(x.v))+(p.mode==="wk"?" · "+t("hero_wk"):"")+'</span><h2>'+esc(d.t)+'</h2><div class="sub">'+esc(d.g)+" · "+t("eps_n",d.eps)+"</div></div></div>"});
 h+='</div><div class="hdots" id="hdots">'+p.l.map(function(x,i){return'<button class="hdot'+(i===0?" on":"")+'" data-a="hgo" data-v="'+i+'" aria-label="'+(i+1)+'"></button>'}).join("")+"</div></div>";
 return{html:h,key:p.mode+":"+p.l.map(function(x){return x.d.id}).join(",")}}
function heroInit(){
 clearInterval(HC.t);HC.t=null;HC.go=null;
 var tr=document.getElementById("htrack");if(!tr)return;
 var n=tr.children.length,pauseUntil=0,raf=0;
 function hold(ms){pauseUntil=Date.now()+ms}
 function idx(){var best=0,bd=1e9;for(var i=0;i<n;i++){var dd=Math.abs(tr.children[i].offsetLeft-tr.scrollLeft);if(dd<bd){bd=dd;best=i}}return best}
 function near(i){for(var k=i;k<=i+1&&k<n;k++){var im=tr.children[k].querySelector("img[data-src]");if(im)lzLoad(im)}}
  near(0);
  function dots(i){near(i);var ds=document.querySelectorAll("#hdots .hdot");for(var k=0;k<ds.length;k++)ds[k].className="hdot"+(k===i?" on":"")}
 function goTo(i){try{tr.scrollTo({left:tr.children[i].offsetLeft,behavior:"smooth"})}catch(e){tr.scrollLeft=tr.children[i].offsetLeft}}
 tr.addEventListener("scroll",function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;dots(idx())})},{passive:true});
 /* လက်နဲ့ထိ / ပွတ်ဆွဲနေရင် Auto-slide ရပ် – လက်လွှတ်ပြီး ၆ စက္ကန့်မှ ပြန်စ */
 ["touchstart","pointerdown","mousedown","wheel"].forEach(function(ev){tr.addEventListener(ev,function(){hold(8000)},{passive:true})});
 ["touchend","touchcancel"].forEach(function(ev){tr.addEventListener(ev,function(){hold(6000)},{passive:true})});
 HC.go=function(i){if(i<0||i>=n)return;hold(8000);goTo(i)};
 var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(n>1&&!calm)HC.t=setInterval(function(){
  if(document.getElementById("htrack")!==tr){clearInterval(HC.t);HC.t=null;return}
  if(document.hidden||Date.now()<pauseUntil||S.tab!=="home"||sheetOpen()||ucmIsOpen())return;
  var i=idx()+1;if(i>=n)i=0;goTo(i)},4500)}
async function loadWeekly(force){
 if(!SB||!S.live)return;
 var now=Date.now();if(!force&&S.wkAt&&now-S.wkAt<120000)return;S.wkAt=now;
 try{
  var r=await SB.rpc("get_weekly_top_dramas",{p_limit:12});
  if(r.error||!Array.isArray(r.data)){S.wk=null;return}
  S.wk=r.data.map(function(x){return{id:x.drama_id,v:+x.views||0}});
  if(S.tab==="home"&&!S.q&&!sheetOpen()&&heroHtml().key!==HC.key)grid()
 }catch(e){S.wk=null}}
/* ===== v30: Lock အပိုင်း နှိပ်ရင် Coin မဖြတ်ခင် Confirm Modal ===== */
var UCM=null;
function ucmIsOpen(){var e=document.getElementById("ucm");return!!(e&&e.classList.contains("open"))}
function ucmHide(){var e=document.getElementById("ucm");if(e)e.className="ucm";UCM=null}
function ucmClose(){ucmHide();navSync()}
function ucmShow(d,n,go){
 var e=document.getElementById("ucm");
 if(!e){e=document.createElement("div");e.id="ucm";e.className="ucm";e.setAttribute("role","dialog");e.setAttribute("aria-modal","true");e.setAttribute("data-a","ucmshade");document.body.appendChild(e)}
 var pr=+d.price||FIXED_PRICE;
 UCM={id:d.id,n:n,go:go,busy:false};
 e.innerHTML='<div class="ucmb"><h3 class="ucmt">'+esc(t("ucm_q",n,pr))+'</h3><p class="ucmbal">'+esc(t("ucm_bal",+S.me.coins||0))+'</p><div class="ucmbtn"><button class="ucmc" data-a="ucmno">'+esc(t("ucm_no"))+'</button><button class="ucmy" data-a="ucmok">'+esc(t("ucm_yes",pr))+"</button></div></div>";
 e.className="ucm open";navSync()}
async function ucmYes(){
 if(!UCM||UCM.busy)return;
 var u=UCM;u.busy=true;
 var d=find(u.id);ucmHide();navSync();
 if(!d||find(S.sel)!==d||!sheetOpen())return;
 S.fsReq=!!u.go;await playEp(u.n,true)}
/* ---------- pages ---------- */
function home(){return installBar()+'<input class="search" id="q" placeholder="'+esc(t("search_ph"))+'" value="'+esc(S.q)+'"><div id="hb"></div>'}
function grid(){
 var q=S.q.toLowerCase(),l=S.dr.filter(function(d){return d.t.toLowerCase().indexOf(q)>-1}),h="";
 if(S.live)l.sort(newest); /* "သင်ကြိုက်နိုင်သည်များ" = အသစ်တင်ထားတာ အပေါ်ဆုံး */
 if(!q&&l.length){var hh=heroHtml();h+=hh.html;HC.key=hh.key}
 h+=h3(q?t("search_res"):t("you_may_like"));
 h+=l.length?'<div class="grid">'+l.map(function(d,i){return card(d,S.live&&!S.noExt?!!d.hot:i<6)}).join("")+"</div>":'<div class="empty">'+t("no_match",esc(S.q))+"</div>";
 if(S.err&&!q)h+=note(t("db_err",esc(S.err)));
 if(!S.live&&!q)h+=note(SB?t("no_live_sb"):t("no_live"));
 $("#hb").innerHTML=h;heroInit()}
function ranks(){
 var names={hot:t("rk_hot"),"new":t("rk_new"),trend:t("rk_trend")},l=S.dr.slice();
 if(S.rank==="hot")l.sort(function(a,b){return b.v-a.v});
 else if(S.rank==="new")l.sort(newest);
 else l=l.sort(newest).slice(0,10).sort(function(a,b){return b.v-a.v});
 return h3(t("rank_title"),1)+'<div class="chips">'+Object.keys(names).map(function(k){return'<button class="chip '+(S.rank===k?"on":"")+'" data-a="rank" data-v="'+k+'">'+names[k]+"</button>"}).join("")+"</div>"+l.map(function(d,i){return row(d,i+1)}).join("")}
function mylist(){
 var l=S.dr.filter(function(d){return S.list.indexOf(String(d.id))>-1});
 return h3(t("list_title"),1)+(l.length?l.map(function(d){return row(d)}).join(""):'<div class="empty">'+t("list_empty")+"</div>")}
function rewards(){
 var m=S.me,st=0,can=!!m;
 if(m){var y=new Date(Date.now()-864e5).toISOString().slice(0,10);
  if(m.last_checkin===today()){st=m.streak;can=false}else st=(m.last_checkin===y&&m.streak<7)?m.streak:0}
 var h=h3(t("daily_title"),1)+'<div class="days">';
 R.forEach(function(c,i){h+='<div class="day '+(i<st?"done":i===st?"now":"")+(i===6?" big":"")+'"><strong>+'+c+"</strong><span>"+(i<st?t("claimed"):t("day_n",i+1))+"</span></div>"});
 h+="</div>";
 if(!m)h+='<button class="btn" data-a="checkin">'+t("checkin_login")+'</button>';
 else h+='<button class="btn" '+(can?"":"disabled ")+'data-a="checkin">'+(can?t("checkin_do",R[st]):t("come_back"))+"</button>";
 return h+note(t("reward_note"))+(m?kyatBox():"")}

/* ===== v44: နေ့စဉ် ကျပ် ၂၀၀ ဆု + ဖုန်းဘေ (MPT/ATOM/U9/Mytel) ထုတ်ယူခြင်း =====
   Server ဘက် (supabase-v44-kyat-wallet.sql): kyat_status / kyat_claim / kyat_withdraw */
var KY={DAY:200,GOAL:1000,OPS:["MPT","ATOM","U9","Mytel"]};
function kk(n){return String(Math.round(+n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function kyPhone(s){
 var p=String(s||"").replace(/[၀-၉]/g,function(c){return c.charCodeAt(0)-4160}).replace(/[\s\-().]/g,"");
 if(/^\+?959\d{7,9}$/.test(p))p="0"+p.replace(/^\+?95/,"");
 return/^09\d{7,9}$/.test(p)?p:""}
function kyErr(m){m=String(m||"");return/function|schema|relation|does not exist/i.test(m)?t("ky_need_sql"):t("failed",m)}
async function kwLoad(){
 if(!SB||!S.me||S.kwBusy)return;S.kwBusy=true;
 var old=S.kw||{},nk={balance:0,can:false,reqs:[],op:old.op||"",phone:old.phone||"",busy:false};
 try{
  var r=await SB.rpc("kyat_status");
  if(r.error){nk.err=r.error.message||"error";nk.noSql=/function|schema|relation|does not exist/i.test(nk.err)}
  else{var x=r.data||{};nk.balance=+x.balance||0;nk.can=!!x.can_claim;nk.reqs=Array.isArray(x.requests)?x.requests:[]}
 }catch(e){nk.err=String(e&&e.message||e)}
 S.kw=nk;S.kwBusy=false;
 if(S.tab==="me"&&S.rw&&S.me)render()}
function kyatBox(){
 var k=S.kw,h=h3(t("ky_title"),1);
 if(!k){if(!S.kwBusy)setTimeout(kwLoad,0);return h+note("⏳ "+t("vip_loading"))}
 if(k.noSql)return h+note("⚠️ "+t("ky_need_sql"));
 if(k.err)return h+note("⚠️ "+esc(k.err))+'<button class="btn" data-a="kyreload">'+t("ky_retry")+"</button>";
 var bal=k.balance,n=KY.GOAL/KY.DAY,on=Math.min(n,Math.floor(bal/KY.DAY)),ok=bal>=KY.GOAL,i;
 h+='<div class="acard kyc" style="margin:0 16px 12px"><div class="kyb"><span>'+t("ky_bal")+"</span><strong>"+kk(bal)+" <small>/ "+kk(KY.GOAL)+" "+t("ky_unit")+'</small></strong></div>'
  +'<div class="kybar"><i style="width:'+Math.min(100,Math.round(bal*100/KY.GOAL))+'%"></i></div><div class="kyd">';
 for(i=0;i<n;i++)h+='<div class="kyday'+(i<on?" on":"")+'"><strong>+'+KY.DAY+"</strong><span>"+(i<on?"✓":t("ky_day_n",i+1))+"</span></div>";
 h+="</div></div>";
 h+='<button class="btn" data-a="kyclaim" '+(k.can&&!k.busy?"":"disabled ")+">"+(k.can?t("ky_claim",KY.DAY):t("ky_claimed"))+"</button>";
 /* ဖုန်းဘေ ထုတ်ယူရန် */
 h+=h3(t("ky_wd_title"))+note(ok?t("ky_full"):t("ky_need",Math.ceil((KY.GOAL-bal)/KY.DAY)));
 h+='<div class="kyops">'+KY.OPS.map(function(o){return'<button class="chip kyop'+(k.op===o?" on":"")+'" data-a="kyop" data-v="'+o+'"'+(ok?"":" disabled")+">"+o+"</button>"}).join("")+"</div>";
 h+='<input class="in" id="kwph" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="'+esc(t("ky_phone_ph"))+'" value="'+esc(k.phone||"")+'"'+(ok?"":" disabled")+">";
 h+='<button class="btn" data-a="kywd" '+(ok&&!k.busy?"":"disabled ")+">"+t("ky_wd_btn",kk(KY.GOAL))+"</button>";
 if(k.reqs&&k.reqs.length){
  h+=h3(t("ky_hist"));
  k.reqs.forEach(function(q){
   var st=q.status==="paid"?"ky_st_paid":q.status==="rejected"?"ky_st_rejected":"ky_st_pending";
   h+='<div class="acard kyh"><span><b>'+esc(q.operator)+"</b> · "+esc(q.phone)+"<small>"+esc(String(q.created_at||"").slice(0,10))+"</small></span><span style=\"text-align:right\"><b>"+kk(q.amount)+" "+t("ky_unit")+"</b><small>"+t(st)+"</small></span></div>"})}
 return h+note(t("ky_note"))}

/* ----- login / register / forgot password ----- */
function loginForm(){
 var reg=S.mode==="reg";
 return h3(t(reg?"reg_title":"login_title"),1)+(reg?'<input class="in" id="an" placeholder="'+esc(t("name_ph"))+'" autocomplete="name">':"")
 +'<input class="in" id="ae" type="email" placeholder="Email" autocomplete="email"><input class="in" id="ap" type="password" placeholder="'+esc(t("pw_ph"))+'" autocomplete="'+(reg?"new-password":"current-password")+'">'
 +'<button class="btn" data-a="doauth">'+t(reg?"reg_btn":"login_btn")+"</button>"
 +(reg?"":'<button class="link" style="padding-top:0" data-a="forgot">'+t("forgot_link")+"</button>")
 +'<div class="or">'+t("or")+'</div><button class="gbtn" data-a="google">'+GSVG+t("google")+'</button><button class="link" data-a="mode">'+t(reg?"to_login":"to_reg")+"</button>"}
function forgotForm(){
 var f=S.fp||{step:1,email:""},h=backbar()+h3(t("fp_title"),1);
 if(f.step===1)h+=note(t("fp_note1"))+'<input class="in" id="fe" type="email" placeholder="Gmail" autocomplete="email" value="'+esc(f.email||"")+'"><button class="btn" data-a="fpsend">'+t("fp_send")+"</button>";
 else h+=note(t("fp_sent",esc(f.email)))+'<input class="in" id="fc" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="'+esc(t("fp_code_ph"))+'"><input class="in" id="fn" type="password" autocomplete="new-password" placeholder="'+esc(t("fp_newpw"))+'"><input class="in" id="fn2" type="password" autocomplete="new-password" placeholder="'+esc(t("fp_conf"))+'"><button class="btn" data-a="fpdone">'+t("fp_change")+'</button><button class="link" data-a="fpresend">'+t("fp_resend")+'</button><button class="link" data-a="fpedit">'+t("fp_edit")+"</button>";
 return h+'<button class="link" data-a="fpback">'+t("fp_back")+"</button>"}
function newPwForm(){
 return backbar()+h3(t("newpw_title"),1)+'<input class="in" id="fn" type="password" autocomplete="new-password" placeholder="'+esc(t("fp_newpw"))+'"><input class="in" id="fn2" type="password" autocomplete="new-password" placeholder="'+esc(t("fp_conf"))+'"><button class="btn" data-a="setnewpw">'+t("newpw_btn")+'</button><button class="link" data-a="cancelpw">'+t("cancel")+"</button>"}

/* ----- settings (ကျွန်ုပ် tab) ----- */
function langBox(){
 var card='<div class="acard" style="margin:0 16px 12px">';
 return '<h3 class="serif" style="margin-top:14px">⚙ '+t("set_title")+"</h3>"+card+"<b>"+t("set_lang")+'</b><div class="chips" style="padding:8px 0 0"><button class="chip '+(S.lang==="my"?"on":"")+'" data-a="lang" data-v="my">မြန်မာ</button><button class="chip '+(S.lang==="en"?"on":"")+'" data-a="lang" data-v="en">English</button></div></div>'}
function settings(){
 var card='<div class="acard" style="margin:0 16px 12px">';
 var h=langBox();
 h+=card+"<b>"+t("set_install")+'</b><div style="margin-top:8px">';
 if(isStandalone())h+='<p class="note" style="padding:0">'+t("set_installed")+"</p>";
 else h+=(S.inst?'<button class="chip on" data-a="install">'+t("set_install_btn")+"</button> ":"")+'<button class="chip" data-a="guide">'+t("set_guide")+"</button>";
 h+="</div></div>";
 h+=card+"<b>"+t("set_cache")+'</b><p class="note" style="padding:4px 0 8px">'+t("set_cache_note")+'</p><button class="chip" data-a="clearcache">'+t("set_clear")+"</button></div>";
 return h}
function pfGrid(m){
 var L=S.dr.filter(function(d){return d.o===m.id||(m.is_admin&&!d.o)});
 if(!L.length)return note(t("pf_none"));
 return'<div class="pgrid">'+L.map(function(d){return'<div class="pcell" data-a="open" data-v="'+esc(d.id)+'" style="'+bg(d,1)+'">'+(d.cover&&!IMG.bad[d.cover]?pimgTag(d.cover)+'<i class="pshade"></i>':"")+'<span class="pv">▶ '+fmt(d.v||0)+'</span>'+likeBtn(d)+editBtn(d)+'</div>'}).join("")+"</div>"}
function profile(){
 if(!SB)return h3(t("conn_fail"),1)+note(t("conn_note"))+'<button class="btn" data-a="reload">'+t("retry")+"</button>"+langBox();
 if(S.recov)return newPwForm();
 if(!S.me)return(S.mode==="forgot"?forgotForm():loginForm())+langBox();
 var m=S.me;if(S.dash&&m.is_admin)return dash();if(S.creatorDash&&(m.is_vip||m.is_creator))return creatorDashboard();
 if(S.rw)return'<div class="stickback">'+backbar()+"</div>"+rewards();
 if(S.pset)return'<div class="stickback">'+backbar()+"</div>"+settings()+'<button class="btn" style="background:var(--panel);color:var(--text);border:1px solid var(--line)" data-a="logout">'+t("logout")+"</button>";
 var isC=!!(m.is_vip||m.is_creator);
 var h='<div class="prof"><div class="av" style="'+avBg(m.avatar_url)+'">'+(m.avatar_url?"":"☺")+'<label class="avcam" title="Profile ပုံပြောင်းရန်">📷<input class="fi" type="file" accept="image/*" data-c="avatar"></label></div><div style="flex:1;min-width:0"><strong>'+esc(m.name||m.email)+"</strong>"+(m.is_admin?t("admin_tag"):"")+(m.is_vip?t("vip_tag"):"")+'<div class="sub" style="color:var(--mute)">'+esc(m.email||"")+" · "+t("coin_n",m.coins)+'</div></div><button class="gear" data-a="pfset" aria-label="'+esc(t("pf_set"))+'">⚙️</button></div>';
 if(m.is_admin)h+='<button class="btn" data-a="dash">'+t("admin_open")+"</button>";
 if(isC)h+='<button class="btn" data-a="creatorDash">👑 Creator Dashboard</button>';
 if(!m.is_vip&&!m.is_admin)h+='<button class="btn" data-a="vipbox">'+t("vip_btn")+"</button>";
 if(isC||m.is_admin)h+=h3(t("pf_vids"))+pfGrid(m);
 return h}

/* ----- admin ----- */
async function loadAdmin(){
 var c=function(x){return SB.from(x).select(x==="episodes"?"n":"id",{count:"exact",head:true})};
 var r=await Promise.all([
  c("profiles"),c("dramas"),c("episodes"),
  SB.from("profiles").select("id,name,email,coins,is_admin,is_vip").order("coins",{ascending:false}).limit(1000),
  SB.from("dramas").select("id,title,genre,owner_id,submitted_at").eq("moderation_status","pending").order("submitted_at",{ascending:true}).limit(100),
  SB.from("creator_withdrawals").select("id,creator_id,amount,currency_code,payout_method,payout_account,status,created_at").in("status",["pending","approved"]).order("created_at",{ascending:true}).limit(100),
  SB.from("creator_settings").select("*").eq("id",1).maybeSingle(),
  SB.from("episodes").select("drama_id,n,uploaded_by,dramas(title)").eq("moderation_status","pending").order("submitted_at",{ascending:true}).limit(100),
  SB.from("vip_applications").select("id,user_id,message,status,created_at").eq("status","pending").order("created_at",{ascending:true}).limit(100)
 ]);
 try{await loadCC([].concat((r[4].data||[]).map(function(x){return x.owner_id}),(r[7].data||[]).map(function(x){return x.uploaded_by})))}catch(e){}
 var v=0;S.dr.forEach(function(d){if(S.live)v+=d.v});
 S.ax={users:r[0].count||0,dramas:r[1].count||0,eps:r[2].count||0,views:v,
  list:r[3].data||[],pending:(r[4].data||[]),withdrawals:(r[5].data||[]),
  creatorSettings:r[6].data||{rate_per_1000:0,min_withdrawal:10000,currency_code:"MMK"},pendingEpisodes:r[7].data||[],vipApps:(r[8]&&r[8].data)||[]};
}

function userRows(l,q){
 q=(q||"").toLowerCase();
 var f=l.filter(function(u){return!q||((u.name||"")+" "+(u.email||"")).toLowerCase().indexOf(q)>-1});
 if(!f.length)return note(t("no_user"));
 return f.map(function(u){var id=esc(u.id);return'<div class="row" style="flex-wrap:wrap"><div class="info"><strong>'+esc(u.name||u.email)+(u.is_admin?t("admin_tag"):"")+(u.is_vip?" 👑":"")+'</strong><div class="sub">'+esc(u.email||"")+" · "+t("coin_n",u.coins)+"</div></div>"+
  '<div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;margin-top:8px"><button class="chip" data-a="grant" data-v="'+id+'|100">+100</button><button class="chip" data-a="grant" data-v="'+id+'|500">+500</button><button class="chip" data-a="grant" data-v="'+id+'|-100">−100</button><button class="chip'+(u.is_vip?" on":"")+'" data-a="vip" data-v="'+id+"|"+(u.is_vip?0:1)+'">'+(u.is_vip?t("vip_off"):t("vip_on"))+"</button></div></div>"}).join("")}
function refUl(){var q=$("#us"),u=$("#ul");if(u&&S.ax)u.innerHTML=userRows(S.ax.list,q?q.value:"")}
function setSt(id,msg,pct){var e=$("#"+id);if(!e)return;e.innerHTML='<div class="note" style="padding:6px 0 0">'+esc(msg)+(pct!=null?" "+pct+"%":"")+"</div>"+(pct!=null?'<div class="pbar"><i style="width:'+pct+'%"></i></div>':"")}
/* ===== v33: Admin Dashboard Tabs ===== */
function admPend(a){return(a.vipApps||[]).length+(a.pending||[]).length+(a.pendingEpisodes||[]).length+(a.withdrawals||[]).filter(function(x){return x.status==="pending"}).length}
function admTabs(a){
 var at=S.at||"add",p=admPend(a);
 var T=[["add","➕ "+t("adm_t_add"),0],["list","🎬 "+t("adm_t_list"),a.dramas||0],["vip","👑 "+t("adm_t_vip"),p],["users","👥 "+t("adm_t_users"),a.users||0]];
 return'<div class="chips atabs" id="atabs">'+T.map(function(x){
  var b=x[0]==="vip"?(x[2]>0?'<span class="abdg red">'+x[2]+"</span>":""):(x[2]>0?'<span class="abdg">'+x[2]+"</span>":"");
  return'<button class="chip'+(at===x[0]?" on":"")+'" data-a="atab" data-v="'+x[0]+'">'+esc(x[1])+b+"</button>"}).join("")+"</div>"}
function dash(){
 var a=S.ax||{users:0,dramas:0,eps:0,views:0,list:[]};
 var h=backbar()+h3(t("adm_title"),1)+'<div class="days">'+[[t("st_users"),a.users],[t("st_dramas"),a.dramas],[t("st_eps"),a.eps],[t("st_views"),fmt(a.views)]].map(function(x){return'<div class="day"><strong>'+x[1]+"</strong><span>"+x[0]+"</span></div>"}).join("")+"</div>";
 h+=admTabs(a)+'<div class="atab" id="at_add"'+(S.at==='add'?"":" hidden")+'>';
 h+=h3(t("add_title"))+'<input class="in" id="nt" placeholder="'+esc(t("ph_title"))+'">'+genreSel("ng")+'<textarea class="in" id="nd" rows="3" maxlength="1000" placeholder="'+esc(t("ph_desc"))+'"></textarea><input class="in" id="ne" type="number" placeholder="'+esc(t("ph_eps"))+'"><input class="in" id="nf" type="number" min="0" placeholder="'+esc(t("ph_free"))+'"><label class="chk"><input type="checkbox" id="nall"> '+t("all_free_chk")+'</label><p class="note" style="padding:0 16px 10px">'+t("fixed_price_note")+'</p>'
 +'<label class="note" style="display:block" for="nc">'+t("lbl_cover")+'</label><input class="in" id="nc" type="url" inputmode="url" autocomplete="off" placeholder="'+esc(t("ph_cover_url"))+'">'+pickBtn("nc","img")+covPrevBox("nc")
 +'<label class="note" style="display:block" for="nv">'+t("lbl_vid1")+'</label><input class="in" id="nv" type="url" inputmode="url" autocomplete="off" placeholder="'+esc(t("ph_video_url"))+'">'+pickBtn("nv","vid")
 +'<label class="chk"><input type="checkbox" id="nhot"> '+t("hot_chk")+'</label><button class="btn" data-a="adddrama">'+t("add_btn")+'</button><div id="ust2" style="padding:0 16px"></div>'+note(t("add_note"));
 h+='</div><div class="atab" id="at_list"'+(S.at==='list'?"":" hidden")+'>';
 h+=h3(t("dramas_h"))+(S.live?S.dr.map(function(d){return'<div class="row admdr"><div class="info" data-a="open" data-v="'+esc(d.id)+'"><strong>'+esc(d.t)+'</strong><div class="sub">'+t("eps_n",d.eps)+" · "+t("vids_n",Object.keys(d.vids).length)+" · "+(d.price<=0?t("free_lbl"):t("coin_lbl",d.price))+'</div><div class="sub upl">'+esc(t("uploader_lbl",upName(d,a)))+'</div></div><div class="btns"><button class="chip" data-a="moreep" data-v="'+d.id+'">'+t("more_ep")+'</button><button class="chip" data-a="editeps" data-v="'+d.id+'">'+t("eps_edit_chip")+'</button><button class="chip" style="color:var(--coral)" data-a="deldramaid" data-v="'+d.id+'">'+t("del")+"</button></div></div>"}).join(""):note(t("none_dr")));
 h+='</div><div class="atab" id="at_vip"'+(S.at==='vip'?"":" hidden")+'>';
 h+=h3("👑 Creator စနစ် ဆက်တင်");
 h+='<div class="acard" style="margin:6px 16px 12px"><p class="note" style="padding:0 0 8px">အရည်အသွေးပြည့် View ၁,၀၀၀ အတွက် ပေးမည့်ငွေ (MMK)။ 0 ထားလျှင် ဝင်ငွေမတွက်ပါ။</p><input class="in" id="creatorRate" type="number" min="0" step="0.0001" value="'+Number((a.creatorSettings||{}).rate_per_1000||0)+'" placeholder="View ၁,၀၀၀ အတွက် ငွေ"><input class="in" id="creatorMin" type="number" min="0" step="1" value="'+Number((a.creatorSettings||{}).min_withdrawal||10000)+'" placeholder="အနည်းဆုံး ငွေထုတ်ယူပမာဏ"><button class="btn" data-a="saveCreatorSettings">Creator နှုန်းထား သိမ်းမယ်</button></div>';
 h+='<div class="acard" style="margin:6px 16px 12px"><p class="note" style="padding:0 0 8px">VIP ကို Coin နဲ့ ဝယ်ယူရမယ့်ဈေး။ 0 ထားလျှင် Coin နဲ့ မရောင်းပါ (လျှောက်လွှာနည်းလမ်းသာ ရှိမယ်)။</p><input class="in" id="vipPrice" type="number" min="0" step="1" value="'+Number((a.creatorSettings||{}).vip_coin_price||0)+'" placeholder="VIP coin ဈေး"><button class="btn" data-a="saveVipPrice">VIP ဈေး သိမ်းမယ်</button></div>';
 h+=h3("👑 VIP လျှောက်လွှာများ ("+(a.vipApps||[]).length+")");
 h+=(a.vipApps||[]).length?a.vipApps.map(function(x){var u=(a.list||[]).filter(function(q){return q.id===x.user_id})[0]||{};var pm=ttParse(x.message),lk=pm.url?'<a class="ttlink" href="'+esc(pm.url)+'" target="_blank" rel="noopener noreferrer">'+t("vip_tt_view")+'</a><div class="ttu">'+esc(pm.url)+'</div>':(pm.raw?'<div class="ttu">'+esc(pm.raw)+'</div>':"");return'<div class="acard" style="margin:6px 16px 12px"><b>'+esc(u.name||u.email||x.user_id)+'</b><p class="note" style="padding:2px 0">'+esc(u.email||"")+(pm.note?" · "+esc(pm.note):"")+'</p>'+lk+'<div class="vbtns"><button class="chip on" data-a="reviewVip" data-v="'+x.id+'|1">'+t("vip_approve")+'</button><button class="chip" data-a="reviewVip" data-v="'+x.id+'|0">'+t("vip_reject")+'</button></div></div>'}).join(""):note("VIP လျှောက်လွှာ မရှိသေးပါ။");
 h+=h3("စစ်ဆေးရန် Creator ဇာတ်လမ်းများ ("+(a.pending||[]).length+")");
 h+=(a.pending||[]).length?a.pending.map(function(x){return'<div class="acard" style="margin:6px 16px 12px"><b>'+esc(x.title)+'</b><p class="note" style="padding:2px 0">Creator: '+byName(x.owner_id)+' · '+esc(x.genre||"")+'</p><div style="display:flex;gap:8px"><button class="chip on" data-a="reviewDrama" data-v="'+x.id+'|1">Approve</button><button class="chip" data-a="reviewDrama" data-v="'+x.id+'|0">Reject</button></div></div>'}).join(""):note("စစ်ဆေးရန် မရှိသေးပါ။");
 h+=h3("စစ်ဆေးရန် Episode များ ("+(a.pendingEpisodes||[]).length+")");
 h+=(a.pendingEpisodes||[]).length?a.pendingEpisodes.map(function(x){var dt=x.dramas&&x.dramas.title||("Drama #"+x.drama_id);return'<div class="acard" style="margin:6px 16px 12px"><b>'+esc(dt)+' · Episode '+x.n+'</b><p class="note" style="padding:2px 0">Creator: '+byName(x.uploaded_by)+'</p><div style="display:flex;gap:8px"><button class="chip on" data-a="reviewEpisode" data-v="'+x.drama_id+'|'+x.n+'|approved">Approve</button><button class="chip" data-a="reviewEpisode" data-v="'+x.drama_id+'|'+x.n+'|rejected">Reject</button></div></div>'}).join(""):note("စစ်ဆေးရန် Episode မရှိပါ။");
 h+=h3("Creator ငွေထုတ်တောင်းဆိုမှု ("+(a.withdrawals||[]).length+")");
 h+=(a.withdrawals||[]).length?a.withdrawals.map(function(x){var u=(a.list||[]).filter(function(q){return q.id===x.creator_id})[0]||{};return'<div class="acard" style="margin:6px 16px 12px"><b>'+Number(x.amount).toFixed(2)+' '+esc(x.currency_code)+'</b><p class="note" style="padding:2px 0">'+esc(u.name||u.email||x.creator_id)+' · '+esc(x.payout_method)+' · '+esc(x.payout_account)+' · '+esc(x.status)+'</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="chip on" data-a="reviewWithdrawal" data-v="'+x.id+'|approved">Approve</button><button class="chip" data-a="reviewWithdrawal" data-v="'+x.id+'|paid">Mark Paid</button><button class="chip" data-a="reviewWithdrawal" data-v="'+x.id+'|rejected">Reject</button></div></div>'}).join(""):note("ငွေထုတ်တောင်းဆိုမှု မရှိသေးပါ။");
 h+='</div><div class="atab" id="at_users"'+(S.at==='users'?"":" hidden")+'>';
 h+=h3(t("users_h",a.users))+'<input class="in" id="us" placeholder="'+esc(t("us_ph"))+'"><div id="ul">'+userRows(a.list,"")+"</div></div>";
 return h+'<button class="btn" style="margin-top:14px;background:var(--panel);color:var(--text);border:1px solid var(--line)" data-a="undash">'+t("back")+"</button>"}
async function loadCreator(){
 if(!SB||!S.me||!(S.me.is_vip||S.me.is_creator))return;
 /* v25: စုစုပေါင်းရငွေ/View ကို Server မှာ တွက် (creator_summary) – အရင်က နောက်ဆုံး ၅၀၀၀ row ပဲ ပေါင်းလို့ View များရင် ပမာဏလျော့ပြ */
 var sm=null;try{var sr=await SB.rpc("creator_summary");if(!sr.error&&sr.data)sm=sr.data}catch(e){}
 var none=Promise.resolve({data:[]});
 var r=await Promise.all([
  SB.from("dramas").select("id,title,genre,eps,moderation_status,moderation_note,submitted_at,episodes(n)").eq("owner_id",S.me.id).order("created_at",{ascending:false}),
  sm?none:SB.from("creator_earnings").select("amount,currency_code,created_at").eq("creator_id",S.me.id).order("created_at",{ascending:false}).limit(5000),
  SB.from("creator_withdrawals").select("id,amount,currency_code,status,payout_method,created_at,admin_note").eq("creator_id",S.me.id).order("created_at",{ascending:false}).limit(200),
  SB.from("creator_settings").select("rate_per_1000,min_withdrawal,currency_code").eq("id",1).maybeSingle(),
  sm?none:SB.from("creator_view_events").select("id,drama_id,episode_n,viewed_on").limit(10000)
 ]);
 if(r[0].error)r[0]=await SB.from("dramas").select("id,title,genre,eps,moderation_status,moderation_note,submitted_at").eq("owner_id",S.me.id).order("created_at",{ascending:false});
 var er=r.filter(function(x){return x.error})[0];
 if(er){toast("Creator အချက်အလက် ဖတ်မရပါ: "+er.error.message);return}
 S.creatorData={dramas:r[0].data||[],earnings:r[1].data||[],withdrawals:r[2].data||[],settings:r[3].data||{rate_per_1000:0,min_withdrawal:10000,currency_code:"MMK"},views:r[4].data||[],sum:sm};
}
/* v40: VIP Creator – ကိုယ်တင်ထားတဲ့ ဗီဒီယို/ဇာတ်လမ်း ဖျက်ခွင့် (စာရင်းနဲ့ Storage နှစ်ခုလုံးက ဖယ်) */
function crRow(x){
 var vip=!!(S.me&&S.me.is_vip),eps=(x.episodes||[]).map(function(e){return+e.n}).filter(Boolean).sort(function(a,b){return a-b});
 var h='<div class="row" style="cursor:default;flex-wrap:wrap"><div class="info"><strong>'+esc(x.title)+'</strong><div class="sub">'+esc(x.genre||"")+' · '+esc(x.moderation_status)+(x.moderation_note?" · "+esc(x.moderation_note):"")+'</div></div><span class="heat">'+(x.moderation_status==="approved"?"အတည်ပြုပြီး":x.moderation_status==="pending"?"စစ်ဆေးဆဲ":"ပယ်ချ")+'</span>';
 if(vip)h+='<button class="crdel" type="button" data-a="creatorDelDrama" data-v="'+esc(x.id)+'" aria-label="ဇာတ်လမ်းဖျက်မယ်">🗑 ဖျက်မယ်</button>';
 if(vip&&eps.length>1)h+='<div class="creps">'+eps.map(function(n){return'<button class="crdel sm" type="button" data-a="creatorDelEp" data-v="'+esc(x.id)+'|'+n+'" aria-label="Episode '+n+' ဖျက်မယ်">EP'+n+' 🗑</button>'}).join("")+"</div>";
 return h+"</div>"}
function creatorDashboard(){
 var d=S.creatorData||{dramas:[],earnings:[],withdrawals:[],views:[],settings:{rate_per_1000:0,min_withdrawal:10000,currency_code:"MMK"}};
 var total=d.earnings.reduce(function(a,x){return a+(+x.amount||0)},0);
 var reserved=d.withdrawals.filter(function(x){return ["pending","approved","paid"].indexOf(x.status)>-1}).reduce(function(a,x){return a+(+x.amount||0)},0);
 var balance=Math.max(0,total-reserved),cur=d.settings.currency_code||"MMK",vc=d.views.length;
 if(d.sum){total=+d.sum.earned||0;balance=Math.max(0,+d.sum.balance||0);vc=+d.sum.views||0}
 var h='<div class="stickback">'+backbar()+"</div>"+h3("👑 Creator Dashboard",1);
 h+='<div class="days"><div class="day"><strong>'+fmt(d.dramas.length)+'</strong><span>ဇာတ်လမ်း</span></div><div class="day"><strong>'+fmt(vc)+'</strong><span>အရည်အသွေးပြည့် View</span></div><div class="day"><strong>'+total.toFixed(2)+'</strong><span>စုစုပေါင်းရငွေ ('+esc(cur)+')</span></div><div class="day"><strong>'+balance.toFixed(2)+'</strong><span>ထုတ်ယူနိုင်ငွေ</span></div></div>';
 var ct=S.ct==="pay"?"pay":"up";
 h+='<div class="chips atabs">'+[["up","🎬 "+t("cr_t_up")],["pay","💰 "+t("cr_t_pay")]].map(function(x){return'<button class="chip'+(ct===x[0]?" on":"")+'" data-a="crtab" data-v="'+x[0]+'">'+esc(x[1])+"</button>"}).join("")+"</div>";
 if(ct==="up"){
 if(S.me&&S.me.is_vip){h+='<div class="acard" style="margin:6px 16px 12px"><b>Creator ဗီဒီယိုတင်ရန်</b><p class="note" style="padding:4px 0">VIP ဖြစ်နေစဉ်သာ တင်နိုင်ပါတယ်။ လင့်ခ်တွေက https:// နဲ့ စရမယ်၊ ဗီဒီယိုက ဖိုင်တိုက်ရိုက်လင့်ခ် (.mp4) ဖြစ်ရမယ်။ Admin အတည်ပြုပြီးမှ Public မှာ ပေါ်ပါမယ်။</p><input class="in" id="crtitle" placeholder="ဇာတ်လမ်းအမည်">'+genreSel("crgenre")+'<textarea class="in" id="crdesc" rows="3" maxlength="1000" placeholder="'+esc(t("ph_desc"))+'"></textarea><label class="note" for="crcover">🔗 Cover ပုံလင့်ခ် (Image URL)</label><input class="in" id="crcover" type="url" inputmode="url" autocomplete="off" placeholder="https://...">'+pickBtn("crcover","img")+covPrevBox("crcover")+'<label class="note" for="crvideo">🔗 ပထမအပိုင်း ဗီဒီယိုလင့်ခ် (Video URL)</label><input class="in" id="crvideo" type="url" inputmode="url" autocomplete="off" placeholder="https://... (.mp4)">'+pickBtn("crvideo","vid")+'<button class="btn" data-a="creatorSubmit">Admin ထံ ဇာတ်လမ်းတင်သွင်းမယ်</button></div>';
 h+='<div class="acard" style="margin:6px 16px 12px"><b>ရှိပြီးသား ဇာတ်လမ်းအတွက် Episode ထပ်တင်ရန်</b><select class="in" id="crepisodeDrama"><option value="">ဇာတ်လမ်းရွေးပါ</option>'+d.dramas.filter(function(x){return x.moderation_status!=="rejected"}).map(function(x){return'<option value="'+x.id+'">'+esc(x.title)+' ('+esc(x.moderation_status)+')</option>'}).join("")+'</select><input class="in" id="crEpNo" type="number" min="1" max="200" placeholder="Episode နံပါတ်"><input class="in" id="crEpVideo" type="url" inputmode="url" autocomplete="off" placeholder="🔗 ဗီဒီယိုလင့်ခ် (Video URL) https://... (.mp4)">'+pickBtn("crEpVideo","vid")+'<button class="btn" data-a="creatorEpisodeSubmit">Episode တင်သွင်းမယ်</button></div>'}else{h+=note("VIP သက်တမ်းကုန်ဆုံးနေပါသည်။ ရှိပြီးသား Creator ဝင်ငွေကိုတော့ ထုတ်ယူနိုင်ပါတယ်။")}
 h+=h3("မင်းတင်ထားတဲ့ ဇာတ်လမ်းများ");
 h+=d.dramas.length?d.dramas.map(function(x){return crRow(x)}).join(""):note("တင်ထားတဲ့ ဇာတ်လမ်း မရှိသေးပါ။");
 }else{
 h+=h3("💰 လက်ကျန်ငွေ")+'<div class="acard" style="margin:6px 16px 12px"><b>'+balance.toFixed(2)+' '+esc(cur)+'</b><p class="note" style="padding:2px 0 0">စုစုပေါင်းရငွေ '+total.toFixed(2)+' '+esc(cur)+'</p></div>';
 h+=h3("ငွေထုတ်ယူရန်");
 h+='<div class="acard" style="margin:6px 16px 12px"><p class="note" style="padding:0 0 8px">အနည်းဆုံး '+Number(d.settings.min_withdrawal||0).toLocaleString()+' '+esc(cur)+' · View ၁,၀၀၀ အတွက် '+Number(d.settings.rate_per_1000||0).toFixed(4)+' '+esc(cur)+'</p><input class="in" id="crAmount" type="number" min="0" step="0.01" placeholder="ထုတ်ယူလိုသော ပမာဏ"><input class="in" id="crMethod" placeholder="ငွေလက်ခံနည်း (ဥပမာ KPay / WavePay)"><input class="in" id="crAccount" placeholder="ဖုန်းနံပါတ် / အကောင့်အမည်"><button class="btn" data-a="creatorWithdraw">ငွေထုတ်ရန် တောင်းဆိုမယ်</button></div>';
 h+=h3("ငွေထုတ်မှတ်တမ်း");
 h+=d.withdrawals.length?d.withdrawals.map(function(x){return'<div class="row" style="cursor:default"><div class="info"><strong>'+Number(x.amount).toFixed(2)+' '+esc(x.currency_code)+'</strong><div class="sub">'+esc(x.payout_method)+' · '+esc(x.status)+' · '+new Date(x.created_at).toLocaleDateString()+'</div></div></div>'}).join(""):note("ငွေထုတ်မှတ်တမ်း မရှိသေးပါ။");
 }
 h+='<button class="btn" style="background:var(--panel);color:var(--text);border:1px solid var(--line)" data-a="creatorBack">ပြန်သွားမယ်</button>';
 return h;
}
function render(){
 updTop();
 navBar();
 if(S.tab==="home"){$("#app").innerHTML=home();grid()}
 else $("#app").innerHTML={rank:ranks,list:mylist,chat:chatTab,me:profile}[S.tab]();
 if(S.tab==="chat")chatInit();
 navSync()}
function navBar(){
 var T=[["home","home","n_home"],["rank","star","n_rank"],["list","heart","n_list"],["chat","chat","n_chat"],["me","user","n_me"]];
 $("#nav").innerHTML=T.map(function(x){return'<button data-a="tab" data-v="'+x[0]+'" class="'+(S.tab===x[0]?"on":"")+'"><i>'+ICO[x[1]]+"</i>"+t(x[2])+(x[0]==="chat"&&S.chatUn>0?'<b class="nbadge">'+(S.chatUn>99?"99+":S.chatUn)+"</b>":"")+"</button>"}).join("")}
function updTop(){$("#ct").textContent=S.me?(S.me.is_vip?"👑 ":"🪙 ")+S.me.coins:t("login");
 /* v37: Profile ပင်မ View တစ်ခုတည်းမှာ Logo အစား 🎁 ဆု Pill */
 var on=!!(S.tab==="me"&&SB&&S.me&&!S.recov&&!S.dash&&!S.creatorDash&&!S.rw&&!S.pset),lg=$("#hlogo"),pb=$("#hrw");
 if(lg)lg.style.display=on?"none":"";
 if(pb){pb.hidden=!on;if(on){pb.textContent=t("pf_daily");pb.setAttribute("aria-label",t("pf_daily_a"))}}}

/* ---------- drama sheet & player ---------- */
function sheet(){
 var d=find(S.sel);if(!d)return;
 var adm=isAdm()&&S.live,e="";
 for(var n=1;n<=d.eps;n++){var lock=locked(d,n);e+='<div class="ep'+(lock?" lock":"")+(n===S.ep?" cur":"")+(d.vids[n]?" has":"")+'" data-a="ep" data-v="'+n+'">'+(lock?"🔒":"")+n+"</div>"}
 $("#sb").innerHTML=backbar()+"<h2>"+esc(d.t)+'</h2><div class="sub" style="color:var(--mute)">'+esc(d.g)+" · "+t("eps_n",d.eps)+" · "+priceTxt(d)+'</div><div id="by">'+byHtml(d)+'</div>'+(d.desc?'<p class="syn">'+esc(d.desc)+'</p>':"")+'<div class="pwrap"><div id="pl" class="player" style="'+bg(d,!(d.cover&&IMG.ok[d.cover]))+'"></div>'+socHtml(d)+fsHtml(d)+"</div>"+spdBar()+'<div class="eps">'+e+"</div>"+
 admBox(d,adm)+
 '<button class="btn" style="margin:12px 0 0;width:100%;background:var(--panel);color:var(--text);border:1px solid var(--line)" data-a="close">'+t("close")+"</button>";
 $("#sheet").className="sheet open"+(S.fs&&S.ep?" fs":"");navSync();socInit(d);admFill(d)}

/* ===== v22: Full-screen player helpers ===== */
function spdTxt(s){return(Number.isInteger(s)?s.toFixed(1):String(s))+"x"}
function fsName(d){var c=d&&d.o&&S.cc[d.o];return"@"+String((c&&c.name)||"mglisan").replace(/^@/,"")}
function fsHtml(d){
 if(!S.ep)return"";
 return'<div class="fsgest"></div><div class="fsplay" id="fsplay"><span>▶</span></div>'+
 '<div class="fstop"><button class="fsb" data-a="fsback" aria-label="'+esc(t("close"))+'">←</button></div>'+
 '<div class="fsbot"><div class="fsnm">'+esc(fsName(d))+'</div><div class="fstt">'+esc(d.t)+'</div><div class="fsrow"><span class="fsep">EP.'+S.ep+' / '+d.eps+'</span><span class="fsspdr">'+[1,1.5,2].map(function(s){return'<button class="fssp'+(S.spd===s?" on":"")+'" data-a="speed" data-v="'+s+'">'+s+'x</button>'}).join("")+'</span></div></div>'+
 '<div class="fsbar" id="fsbar"><div class="fstrk"><b id="fsfill"></b></div></div>'}

/* ===== v19: ❤️ Like + 💬 Comment (dramas.id = video_id, bigint) ===== */
function socOn(){return!!(SB&&S.live&&!S.noSoc)}
function socHtml(d){
 var s=S.soc&&String(S.soc.id)===String(d.id)?S.soc:{};
 return'<div class="socbar" id="sbar">'+socBar(d,s)+"</div>"}
function socBar(d,s){
 var sv=S.list.indexOf(String(d.id))>-1,h="";
 if(socOn())h+='<button class="sbtn'+(s.liked?" on":"")+'" data-a="like" aria-pressed="'+(s.liked?"true":"false")+'"><i>'+(s.liked?"❤️":"🤍")+"</i><span>"+fmt(d.lk||0)+"</span></button>"+likeIcon(d)+
  '<button class="sbtn" data-a="cmts" aria-label="'+esc(t("cm_ph"))+'"><i>💬</i><span>'+fmt(d.cm||0)+"</span></button>";
 if(S.fs&&S.ep)h+='<button class="sbtn" data-a="fseps" aria-label="'+esc(t("fs_eps"))+'"><i>☰</i><span>'+S.ep+"/"+d.eps+"</span></button>";
 h+='<button class="sbtn" data-a="share" aria-label="'+esc(t("share_lbl"))+'"><i>↗️</i><span>'+t("share_lbl")+"</span></button>"+
  '<button class="sbtn bm'+(sv?" on":"")+'" data-a="save" aria-pressed="'+(sv?"true":"false")+'" aria-label="'+esc(sv?t("list_rm"):t("list_add"))+'"><i>🔖</i><span>'+t("bm_lbl")+"</span></button>";
 return h}
function agoTxt(iso){
 var s=Math.max(0,(Date.now()-new Date(iso).getTime())/1000);
 if(s<60)return t("cm_now");if(s<3600)return t("cm_min",Math.floor(s/60));
 if(s<86400)return t("cm_hr",Math.floor(s/3600));return t("cm_day",Math.floor(s/86400))}
function cmItem(c,rp){
 var mine=S.me&&c.user_id===S.me.id,can=mine||isAdm(),sz=rp?24:30;
 var nm=esc(c.user_name||"User"),cc2=!!(S.me&&!mine&&c.user_id&&socChatOn()),nmh=cc2?'<b class="cmn" data-a="chatwith" data-v="'+esc(c.user_id)+'" title="'+esc(t("ch_chat_tip"))+'">'+nm+"</b>":"<b>"+nm+"</b>";
 return'<div class="cm'+(rp?" rp":"")+'"><span class="avs'+(cc2?" cmav":"")+'"'+(cc2?' data-a="chatwith" data-v="'+esc(c.user_id)+'" title="'+esc(t("ch_chat_tip"))+'"':"")+' style="width:'+sz+'px;height:'+sz+'px;'+avBg(c.user_avatar)+'">'+(c.user_avatar?"":"☺")+'</span><div class="cmb"><div class="cmh">'+nmh+'<span>'+esc(agoTxt(c.created_at))+(can?' <button class="cmx" data-a="cmdel" data-v="'+esc(c.id)+'">'+t("cm_del")+"</button>":"")+'</span></div><div class="cmt">'+esc(c.content)+'</div>'+(S.noRep?"":'<div class="cma"><button class="cmrp" data-a="cmreply" data-v="'+esc(c.id)+'">'+t("cm_reply")+"</button></div>")+"</div></div>"}
function cmThread(c,s){
 var rs=(s.reps&&s.reps[c.id])||[],h=cmItem(c,false);
 if(rs.length){
  var ex=!!(s.exp&&s.exp[c.id]);
  h+='<div class="cmrs">'+(ex?rs.map(function(r){return cmItem(r,true)}).join(""):"")+'<button class="cmtog" data-a="cmtog" data-v="'+esc(c.id)+'">'+(ex?t("cm_hide_rep"):t("cm_view_rep",rs.length))+"</button></div>"}
 return'<div class="cmth">'+h+"</div>"}
function cmList(s){
 if(s.list==null)return'<p class="note" style="padding:8px 0">'+t("cm_loading")+"</p>";
 if(!s.list.length)return'<p class="note" style="padding:8px 0">'+t("cm_none")+"</p>";
 return s.list.map(function(c){return cmThread(c,s)}).join("")}
function crBar(s){return s.replyTo?'<div class="crb"><span>↩ '+esc(t("cm_replying","@"+s.replyTo.name))+'</span><button class="cclose" data-a="crcancel" aria-label="'+esc(t("close"))+'">✕</button></div>':""}
function socBox(d,s){
 var form=S.me?'<div class="cmf"><textarea class="in" id="cmin" rows="1" maxlength="500" placeholder="'+esc(t("cm_ph"))+'" style="margin:0;flex:1;min-width:0;width:auto;resize:none"></textarea><button class="chip on" data-a="cmsend">'+t("cm_send")+"</button></div>"
  :'<p class="note" style="padding:8px 0">'+t("cm_login")+"</p>";
 return'<div class="chd"><b id="ctit">💬 '+fmt(d.cm||0)+'</b><button class="cclose" data-a="cclose" aria-label="'+esc(t("close"))+'">✕</button></div><div id="clist">'+cmList(s)+'</div><div class="cfoot"><div id="crbar">'+crBar(s)+"</div>"+form+"</div>"}
function csClose(){var c=$("#csheet");if(c)c.className="csheet";if(S.soc)S.soc.open=false}
function socInit(d){
 if(!SB||!S.live||S.noSoc)return;
 if(!S.soc||String(S.soc.id)!==String(d.id)){
  csClose();S.soc={id:d.id,liked:false,open:false,list:null,busy:false,reps:{},exp:{},replyTo:null};
  if(S.me){var id=d.id;SB.from("video_likes").select("video_id").eq("video_id",id).eq("user_id",S.me.id).maybeSingle().then(function(r){
   if(r.error||!S.soc||S.soc.id!==id)return;S.soc.liked=!!r.data;socRefBar()},function(){})}}}
function socRefBar(){var d=find(S.sel),b=$("#sbar");if(d&&b)b.innerHTML=socBar(d,S.soc||{});var ti=$("#ctit");if(d&&ti)ti.textContent="💬 "+fmt(d.cm||0)}
function socRefList(){var l=$("#clist");if(l&&S.soc)l.innerHTML=cmList(S.soc)}
async function socLoad(d){
 var id=d.id,C0="id,user_id,user_name,user_avatar,content,created_at",r,reps={};
 if(!S.noRep){
  r=await SB.from("video_comments").select(C0+",parent_id").eq("video_id",id).is("parent_id",null).order("created_at",{ascending:false}).limit(100);
  if(r.error&&/parent_id|column/i.test(r.error.message||"")){S.noRep=true;r=null}
 }
 if(S.noRep||!r)r=await SB.from("video_comments").select(C0).eq("video_id",id).order("created_at",{ascending:false}).limit(100);
 if(!S.soc||S.soc.id!==id)return;
 if(r.error){S.soc.list=[];socRefList();toast(/relation|schema|does not exist/i.test(r.error.message)?t("cm_need_sql"):r.error.message);return}
 var tops=r.data||[];
 if(!S.noRep&&tops.length){
  var rr=await SB.from("video_comments").select(C0+",parent_id").eq("video_id",id).in("parent_id",tops.map(function(c){return c.id})).order("created_at",{ascending:true}).limit(1000);
  if(!S.soc||S.soc.id!==id)return;
  (rr.data||[]).forEach(function(c){(reps[c.parent_id]=reps[c.parent_id]||[]).push(c)})}
 tops.concat(Object.keys(reps).reduce(function(a,k){return a.concat(reps[k])},[])).forEach(function(c){if(c.user_id)S.peers[c.user_id]={id:c.user_id,name:c.user_name||"User",avatar:c.user_avatar||null}});
 S.soc.list=tops;S.soc.reps=reps;S.soc.exp={};socRefList()}
/* ===== v42: Messenger-style Chat + Photo sharing (ဓာတ်ပုံ ၇ ရက်ပြည့်ရင် အလိုအလျောက်ဖျက်) ===== */
var CHC="id,sender_id,receiver_id,content,created_at,read_at",CHX=",image_path,image_expired",CHT=0,CHK=0,IMG_MS=7*864e5;
function chcol(){return S.noImg?CHC:CHC+CHX}
function imgColErr(m){return/image_path|image_expired/i.test(String(m||""))}
function socChatOn(){return!!(SB&&S.me&&!S.noChat)}
function chatNeedSql(m){return!imgColErr(m)&&/chat_|relation|schema|does not exist|could not find the function/i.test(String(m||""))}
function hhmm(iso){try{return new Date(iso).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
function dayTxt(iso){try{return new Date(iso).toLocaleDateString()}catch(e){return""}}
function chatAgo(iso){try{var dt=new Date(iso);return dt.toDateString()===new Date().toDateString()?hhmm(iso):dt.toLocaleDateString([],{month:"short",day:"numeric"})}catch(e){return""}}
/* ----- ဓာတ်ပုံ သက်တမ်း (၇ ရက်) ----- */
function imgLeft(iso){return Math.ceil((new Date(iso).getTime()+IMG_MS-Date.now())/864e5)}
function isImgMsg(m){return!!(m.image_path||m.image_expired)}
function imgGone(m){return!!m.image_expired||(!!m.image_path&&imgLeft(m.created_at)<=0)}
function capTxt(m){var c=m.content||"";return c==="📷"?"":c}
function peerRow(p,sub,tm,un){
 return'<div class="clr'+(un>0?" unr":"")+'" data-a="chatwith" data-v="'+esc(p.id)+'">'+avDot(p.avatar,54)+'<div class="cli"><div class="clt"><b class="cln">'+esc(p.name)+'</b>'+(tm?'<span class="chtm">'+esc(tm)+"</span>":"")+'</div><div class="clb"><span class="chsub">'+esc(sub||"")+"</span>"+(un>0?'<b class="nbadge2">'+(un>99?"99+":un)+"</b>":"")+"</div></div></div>"}
function inboxHtml(){
 if(S.inbox==null)return note(t("ch_loading"));
 if(!S.inbox.length)return'<div class="empty">'+esc(t("ch_none"))+"</div>";
 return S.inbox.map(function(x){var last=x.last==="📷"?t("ch_photo"):x.last;return peerRow(x.p,(x.mine?t("ch_you"):"")+last,chatAgo(x.at),x.un)}).join("")}
function chatTab(){
 var h='<div class="chtop"><h1 class="chttl serif">'+t("ch_title")+"</h1></div>";
 if(!SB||!S.me)return h+note(t("ch_login"))+(SB?'<button class="btn" data-a="tab" data-v="me">'+esc(t("login"))+"</button>":"");
 return h+'<div class="chsrch">'+ICO.search+'<input id="cq" placeholder="'+esc(t("ch_search_ph"))+'" autocomplete="off"></div><div id="cres"></div><div id="cinbox">'+inboxHtml()+"</div>"}
function chatInit(){if(socChatOn()){chatInbox();chatPurge()}}
async function chatInbox(){
 if(!socChatOn())return;
 var r=await SB.rpc("chat_inbox");
 if(r.error){if(chatNeedSql(r.error.message)){S.noChat=true;toast(t("ch_need_sql"))}if(S.inbox==null)S.inbox=[]}
 else{S.inbox=(r.data||[]).map(function(x){var p={id:x.peer_id,name:x.peer_name||"User",avatar:x.peer_avatar||null};S.peers[p.id]=p;return{p:p,last:x.last_content,at:x.last_at,mine:!!x.last_mine,un:+x.unread||0}});
  var n=S.inbox.reduce(function(a,x){return a+x.un},0);if(n!==S.chatUn){S.chatUn=n;navBar()}}
 var e=$("#cinbox");if(e&&S.tab==="chat")e.innerHTML=inboxHtml()}
async function chatSearch(q){
 var box=$("#cres");if(!box)return;q=(q||"").trim();
 if(q.length<2){box.innerHTML="";return}
 var r=await SB.rpc("chat_search_users",{p_q:q});
 box=$("#cres");if(!box||(($("#cq")||{}).value||"").trim()!==q)return;
 if(r.error){box.innerHTML=note(esc(chatNeedSql(r.error.message)?t("ch_need_sql"):r.error.message));return}
 var l=r.data||[];
 box.innerHTML=l.length?l.map(function(x){var p={id:x.id,name:x.name||"User",avatar:x.avatar_url||null};S.peers[p.id]=p;return peerRow(p,t("ch_chat_tip"),"",0)}).join(""):note(t("ch_nores"))}
async function chatUnreadLoad(){
 if(!socChatOn())return;
 var r=await SB.rpc("chat_unread");if(r.error)return;
 var n=+r.data||0;if(n!==S.chatUn){S.chatUn=n;navBar()}}
/* ----- ၇ ရက်ကျော် ဓာတ်ပုံများကို Storage ထဲက အမှန်တကယ်ဖျက် (ဘယ်သူ Chat ဖွင့်ဖွင့် တစ်နာရီ တစ်ကြိမ်) ----- */
async function chatPurge(){
 if(!SB||!S.me||S.noImg||S.purging)return;
 var now=Date.now();if(S.purgeAt&&now-S.purgeAt<36e5)return;
 S.purging=true;S.purgeAt=now;
 try{
  var r=await SB.rpc("chat_expired_images");
  if(r.error||!r.data||!r.data.length)return;
  var l=r.data.map(function(x){return typeof x==="string"?x:(x&&(x.image_path||x.chat_expired_images))}).filter(Boolean);
  if(!l.length)return;
  var rm=await SB.storage.from(BUCKET).remove(l);
  if(rm&&rm.error)return;
  await SB.rpc("chat_clear_image_paths",{p_paths:l});
 }catch(e){}finally{S.purging=false}}
function chatShell(){
 var p=S.chat.peer;
 return'<div class="chin"><div class="chh"><button class="chb" data-a="chatback" aria-label="'+esc(t("back_btn"))+'">'+ICO.back+"</button>"+avDot(p.avatar,38)+'<div class="chhi"><b class="chn">'+esc(p.name)+'</b></div></div><div id="cmsgs"></div><div id="cpend"></div><div class="chf"><label class="chpic" title="'+esc(t("ch_photo_btn"))+'">'+ICO.img+'<input class="fi" type="file" accept="image/*" data-c="chatimg"></label><textarea class="in" id="chin" rows="1" maxlength="1000" placeholder="'+esc(t("ch_ph"))+'"></textarea><button class="chsend" id="chsend" data-a="chatsend" aria-label="'+esc(t("ch_send"))+'">'+ICO.send+"</button></div></div>"}
function chatStart(p){
 if(!S.me){toast(t("need_login"));return}
 if(String(p.id)===String(S.me.id)){toast(t("ch_self"));return}
 csClose();
 S.chat={peer:p,msgs:[],loading:true,busy:false,sending:false,pend:null};
 var v=$("#chatv");if(!v)return;
 v.innerHTML=chatShell();v.className="chatv open";
 chatMsgsRef(true);navSync();chatLoad()}
function chatClose(){
 var c=S.chat;if(c&&c.pend){try{URL.revokeObjectURL(c.pend.url)}catch(e){}}
 S.chat=null;var v=$("#chatv");if(v){v.className="chatv";v.innerHTML=""}
 navSync();chatUnreadLoad();if(S.tab==="chat"&&!S.noChat)chatInbox()}
function pairF(){var a=S.me.id,b=S.chat.peer.id;return"and(sender_id.eq."+a+",receiver_id.eq."+b+"),and(sender_id.eq."+b+",receiver_id.eq."+a+")"}
async function chatLoad(){
 var c=S.chat;if(!c)return;
 var q=function(){return SB.from("chat_messages").select(chcol()).or(pairF()).order("id",{ascending:false}).limit(100)};
 var r=await q();
 if(r.error&&!S.noImg&&imgColErr(r.error.message)){S.noImg=true;r=await q()}
 if(S.chat!==c)return;
 c.loading=false;
 if(r.error){c.msgs=[];chatMsgsRef(true);if(chatNeedSql(r.error.message))S.noChat=true;toast(chatNeedSql(r.error.message)?t("ch_need_sql"):r.error.message);return}
 c.msgs=(r.data||[]).reverse();chatMsgsRef(true);
 if(c.msgs.some(function(m){return m.sender_id===c.peer.id&&!m.read_at}))SB.rpc("chat_mark_read",{p_peer:c.peer.id}).then(function(){chatUnreadLoad()},function(){})}
function bubHtml(m,first,last,mine){
 var cap=capTxt(m),cls="bub "+(mine?"me":"th")+(first?" f":"")+(last?" l":""),h="";
 if(isImgMsg(m)){
  cls+=" ph";
  if(imgGone(m))h='<div class="phx">🕒 '+esc(t("ch_photo_exp"))+"</div>";
  else{var u=pubUrl(m.image_path);h='<img class="phimg" src="'+esc(u)+'" alt="" loading="lazy" data-a="imgopen" data-v="'+esc(u)+'"><div class="phl">⏳ '+esc(t("ch_days_left",Math.max(1,imgLeft(m.created_at))))+"</div>"}
  if(cap)h+='<div class="bt">'+esc(cap)+"</div>"}
 else h='<div class="bt">'+esc(m.content)+"</div>";
 return'<div class="'+cls+'">'+h+"</div>"}
function chatMsgsRef(force){
 var c=S.chat,e=$("#cmsgs");if(!c||!e)return;
 var near=force||(e.scrollHeight-e.scrollTop-e.clientHeight<120);
 if(c.loading){e.innerHTML='<p class="note" style="margin:auto">'+esc(t("ch_loading"))+"</p>";return}
 if(!c.msgs.length){e.innerHTML='<p class="note" style="margin:auto">'+esc(t("ch_empty"))+"</p>";return}
 var h="",ld="",M=c.msgs,me=S.me.id,lm=-1;
 M.forEach(function(m,i){if(m.sender_id===me)lm=i});
 M.forEach(function(m,i){
  var dk=new Date(m.created_at).toDateString();
  if(dk!==ld){ld=dk;h+='<div class="bday">'+esc(dayTxt(m.created_at))+"</div>"}
  var p=M[i-1],n=M[i+1],mine=m.sender_id===me;
  var gp=p&&p.sender_id===m.sender_id&&new Date(p.created_at).toDateString()===dk&&(new Date(m.created_at)-new Date(p.created_at))<3e5;
  var gn=n&&n.sender_id===m.sender_id&&new Date(n.created_at).toDateString()===dk&&(new Date(n.created_at)-new Date(m.created_at))<3e5;
  var last=!gn;
  h+='<div class="brow '+(mine?"me":"th")+'">'+(mine?"":(last?avDot(c.peer.avatar,28):'<span class="avsp"></span>'))+bubHtml(m,!gp,last,mine)+"</div>";
  if(last)h+='<div class="btm2 '+(mine?"me":"th")+'">'+esc(hhmm(m.created_at))+(mine&&i===lm&&m.read_at?" · "+esc(t("ch_seen")):"")+"</div>"});
 e.innerHTML=h;
 if(near){e.scrollTop=e.scrollHeight;var im=e.querySelectorAll(".phimg");for(var k=0;k<im.length;k++){if(!im[k].complete)im[k].addEventListener("load",function(){e.scrollTop=e.scrollHeight},{once:true})}}}
async function chatPoll(){
 var c=S.chat;if(!c||c.busy||c.loading)return;c.busy=true;
 try{
  var last=c.msgs.length?c.msgs[c.msgs.length-1].id:0;
  var r=await SB.from("chat_messages").select(chcol()).gt("id",last).or(pairF()).order("id",{ascending:true}).limit(100);
  if(r.error){if(imgColErr(r.error.message))S.noImg=true;return}
  if(S.chat!==c)return;
  var have={};c.msgs.forEach(function(m){have[m.id]=1});
  var f=(r.data||[]).filter(function(m){return!have[m.id]});
  if(f.length){c.msgs=c.msgs.concat(f);chatMsgsRef(false);
   if(f.some(function(m){return m.sender_id===c.peer.id}))SB.rpc("chat_mark_read",{p_peer:c.peer.id}).then(function(){chatUnreadLoad()},function(){})}
 }catch(e){}finally{c.busy=false}}
/* ----- ဓာတ်ပုံ ရွေးခြင်း / Preview / ပို့ခြင်း ----- */
function chatSendState(){
 var b=$("#chsend"),i=$("#chin"),c=S.chat;if(!b)return;
 b.classList.toggle("on",!!(((i&&i.value)||"").trim()||(c&&c.pend)))}
function chatPendRef(){
 var e=$("#cpend"),c=S.chat;if(!e||!c)return;
 if(!c.pend)e.innerHTML="";
 else e.innerHTML='<div class="pendw"><div class="pendth"><img src="'+esc(c.pend.url)+'" alt=""><button class="pendx" data-a="chatimgx" aria-label="'+esc(t("ch_close"))+'">'+svgI('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',12)+'</button></div><div class="pendn">⏳ '+esc(t("ch_photo_note"))+"</div></div>";
 chatSendState()}
async function chatPick(f){
 var c=S.chat;if(!c||!f)return;
 if(f.type&&f.type.indexOf("image")!==0){toast(t("only_img"));return}
 if(f.size>25*1048576){toast(t("ch_img_big"));return}
 if(S.noImg){toast(t("ch_need_sql2"));return}
 var b=await shrink(f);
 if(S.chat!==c)return;
 if(c.pend){try{URL.revokeObjectURL(c.pend.url)}catch(e){}}
 c.pend={blob:b,url:URL.createObjectURL(b)};
 chatPendRef()}
async function chatSend(el){
 var c=S.chat,i=$("#chin");if(!c||!i||c.sending)return;
 var txt=(i.value||"").trim();if(txt.length>1000)txt=txt.slice(0,1000);
 var pend=c.pend;if(!txt&&!pend)return;
 var sb=$("#chsend"),path=null;
 c.sending=true;if(sb)sb.disabled=true;
 var row={sender_id:S.me.id,receiver_id:c.peer.id,content:txt||"📷"};
 if(pend){
  toast("⏳ "+t("ch_sending_img"));
  path="chat/"+S.me.id+"/"+Date.now()+"_"+Math.random().toString(36).slice(2,8)+".jpg";
  var u=await upl(path,pend.blob);
  if(u.error){c.sending=false;if(sb)sb.disabled=false;toast(t("ch_fail",u.error.message));return}
  row.image_path=path}
 var ins=function(){return SB.from("chat_messages").insert(row).select(chcol()).single()};
 var r=await ins();
 if(r.error&&!S.noImg&&imgColErr(r.error.message)){
  S.noImg=true;
  if(pend){rmFiles([path]);c.sending=false;if(sb)sb.disabled=false;toast(t("ch_need_sql2"));return}
  r=await ins()}
 c.sending=false;if(sb)sb.disabled=false;
 if(r.error){var em=String(r.error.message||"");if(path)rmFiles([path]);toast(/too fast/i.test(em)?t("ch_fast"):chatNeedSql(em)?t("ch_need_sql"):t("ch_fail",em));return}
 if(S.chat!==c)return;
 i.value="";i.style.height="";
 if(c.pend){try{URL.revokeObjectURL(c.pend.url)}catch(e){}c.pend=null}
 chatPendRef();
 if(!c.msgs.some(function(m){return m.id===r.data.id}))c.msgs.push(r.data);
 chatMsgsRef(true);i.focus()}
function chatRtStop(){try{if(S.rt&&SB)SB.removeChannel(S.rt)}catch(e){}S.rt=null;S.rtUid=null}
function chatRtStart(){
 if(!SB||!S.me||S.rtUid===S.me.id)return;chatRtStop();
 try{S.rt=SB.channel("chat-"+S.me.id).on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages",filter:"receiver_id=eq."+S.me.id},function(p){chatOnNew(p&&p.new)}).subscribe();S.rtUid=S.me.id}catch(e){}}
function chatOnNew(m){
 if(S.chat&&m&&m.sender_id===S.chat.peer.id)chatPoll();
 else{chatUnreadLoad();if(S.tab==="chat"&&!S.chat)chatInbox()}}
setInterval(function(){ /* Realtime မရတဲ့အခါအတွက် အရန် – ၅ စက္ကန့်တစ်ခါ စစ် */
 if(!S.me||!SB||S.noChat||document.hidden)return;
 CHK++;
 if(S.chat)chatPoll();
 else if(S.tab==="chat"){if(CHK%2===0)chatInbox()}
 else if(CHK%6===0)chatUnreadLoad()},5000);
function priceTxt(d){return isVip()?t("price_vip"):d.price<=0?t("price_free"):t("price_txt",d.free,d.price)}
function admBox(d,adm){
 if(!adm)return"";
 /* v26: Admin ထိန်းချုပ်ခန်းထဲမှာတင် အပိုင်းနံပါတ် Dropdown ရွေး – Player မဖွင့်ဘဲ ဗီဒီယိုလင့်ခ်/ဖိုင် တင်နိုင် */
 var ob="";for(var n=1;n<=d.eps;n++)ob+='<option value="'+n+'"'+(n===S.ep?" selected":"")+'>'+esc(t("adm_ep_opt",n))+(d.vids[n]?" ✓":"")+"</option>";
 var h='<div class="acard" id="admbox"><b>'+t("adm_ctrl")+'</b><p class="note" style="padding:6px 0">'+(S.ep?t("adm_ep_sel",S.ep):t("adm_ep_none"))+"</p>"+
 '<label class="note" style="display:block;padding:4px 0 0" for="admep">'+t("adm_ep_pick")+'</label><select class="in" id="admep" data-c="admep" style="margin:6px 0;width:100%"><option value=""'+(S.ep?"":" selected")+' disabled>'+esc(t("adm_ep_none"))+"</option>"+ob+"</select>";
 if(S.ep){
  h+='<label class="note" style="display:block;padding:4px 0 0" for="epurl">'+t("adm_vurl_lbl",S.ep)+'</label><input class="in" id="epurl" type="url" inputmode="url" autocomplete="off" placeholder="'+esc(t("ph_video_url"))+'" value="'+esc(/^https?:/i.test(d.vids[S.ep]||"")?d.vids[S.ep]:"")+'" style="margin:6px 0;width:100%">'+pickBtn("epurl","vid",1,t("adm_pick_vid"))+'<button class="chip on" data-a="setepurl">'+t("adm_vurl_btn")+'</button> '}
 h+='<label class="note" style="display:block;padding:10px 0 0" for="cvurl">'+t("adm_curl_lbl")+'</label><input class="in" id="cvurl" type="url" inputmode="url" autocomplete="off" placeholder="'+esc(t("ph_cover_url"))+'" value="'+esc(/^https?:/i.test(d.cp||"")?d.cp:"")+'" style="margin:6px 0;width:100%">'+pickBtn("cvurl","img",1)+'<button class="chip" data-a="setcvurl">'+t("adm_curl_btn")+'</button> '+
 (S.ep&&d.vids[S.ep]?'<button class="chip" style="color:var(--coral)" data-a="delep">'+t("adm_delep",S.ep)+"</button>":"")+
 '<div id="upst"></div>'+
 '<label class="note" style="display:block;padding:12px 0 0" for="neps">'+t("eps_edit_h")+'</label><div style="display:flex;gap:8px;margin-top:6px;align-items:center"><input class="in" id="neps" type="number" min="1" max="200" value="'+d.eps+'" placeholder="'+esc(t("ph_eps"))+'" style="margin:0;width:50%"><button class="chip on" data-a="seteps">'+t("eps_edit_btn")+'</button></div><p class="note" style="padding:4px 0 0">'+t("eps_edit_hint")+'</p>'+
 '<div style="display:flex;gap:8px;margin-top:12px"><input class="in" id="pp" type="number" min="0" value="'+d.price+'" placeholder="'+esc(t("pp_ph"))+'" style="margin:0;width:50%"><input class="in" id="pf" type="number" min="0" value="'+d.free+'" placeholder="'+esc(t("pf_ph"))+'" style="margin:0;width:50%"></div>'+
 '<p class="note" style="padding:4px 0 8px">'+t("price_hint")+'</p>'+
 (S.noExt?"":'<div style="margin:0 0 10px"><button class="chip'+(d.hot?" on":"")+'" data-a="sethot">'+t(d.hot?"hot_on":"hot_off")+'</button></div>')+
 '<button class="chip on" data-a="setprice">'+t("save_price")+'</button> <button class="chip" style="color:var(--coral)" data-a="deldrama">'+t("del_drama")+"</button></div>";
 return h}
/* v26: Admin ထိန်းချုပ်ခန်းကိုပဲ ပြန်ဆွဲ (Player/Sheet မထိ) + အပိုင်းစာရင်းမှာ ရွေးထားတာ/ဗီဒီယိုရှိတာ အမှတ်အသား update */
function refAdm(d){
 var b=$("#admbox");if(!b||!d)return;
 b.outerHTML=admBox(d,isAdm()&&S.live);
 var g=document.querySelector("#sb .eps");
 if(g)Array.prototype.forEach.call(g.children,function(c){var n=+c.getAttribute("data-v");c.classList.toggle("cur",n===S.ep);c.classList.toggle("has",!!d.vids[n])});
 admFill(d)}
/* v26: ဇာတ်လမ်း၏ စုစုပေါင်းအပိုင်းအရေအတွက် ပြင်/လျှော့ – ပိုနေတဲ့ episodes row (+ Storage ဖိုင်) ကို အလိုအလျောက်ဖျက် */
async function setEps(d,v,btn){
 var n=parseInt(v,10);
 if(!d||!Number.isFinite(n)||n<1||n>200){toast(t("eps_bad"));return}
 var old=d.eps;
 if(n===old){toast(t("eps_same"));return}
 var cut=n<old?Object.keys(d.vids).filter(function(k){return+k>n}):[];
 if(n<old&&!confirm(t("eps_cut_q",old,n,n+1,cut.length)))return;
 if(btn)btn.disabled=true;
 try{
  var paths=[];
  if(n<old){
   paths=(await Promise.all(cut.map(function(k){return oldPath(d,k)}))).filter(Boolean);
   var dr=await SB.from("episodes").delete().eq("drama_id",d.id).gt("n",n);
   if(dr.error){toast(t("del_fail",dr.error.message));return}}
  var r=await SB.from("dramas").update({eps:n}).eq("id",d.id);
  if(r.error){toast(t("failed",r.error.message));try{await loadDr()}catch(e){}return}
  if(paths.length)await rmFiles(paths);
  cut.forEach(function(k){delete d.vids[k];delete VC[vkey(d,k)]});
  if(S.ep>n)S.ep=0;
  var wasOpen=sheetOpen(),sid=String(d.id);
  await loadDr();if(S.dash){try{await loadAdmin()}catch(e){}}
  render();if(wasOpen&&find(sid)){S.sel=sid;sheet()}
  toast(n<old?t("eps_saved_cut",n,old-n):t("eps_saved",n))
 }catch(e){toast(t("failed",e&&e.message||e))}
 finally{if(btn)btn.disabled=false}}
/* v25: video_path ကို ဇာတ်လမ်းစာရင်းနဲ့အတူ မဆွဲတော့ (Coin ပေးရမယ့် အပိုင်း URL ပေါ်မနေအောင် + payload ပေါ့စေအောင်)
   d.vids[n] = 1 (ဗီဒီယိုရှိကြောင်း marker) – URL အစစ်ကို ဖွင့်မယ့်အချိန် get_episode_video() RPC ကနေ ယူ။
   supabase-v25 SQL မ Run ရသေးရင် episodes ဇယားကို တိုက်ရိုက်ဖတ်တဲ့ နည်းအဟောင်းနဲ့ အလိုအလျောက် အလုပ်လုပ် */
var VC={};
function vkey(d,n){return d.id+"_"+n}
function cfgVid(d,n){return (C.videos||{})[vkey(d,n)]||null}
async function epUrl(d,n){
 var k=vkey(d,n);
 if(VC[k])return VC[k];
 var p=d.vids[n],path=null;
 if(typeof p==="string"&&p.length>1)path=p;
 else if(SB&&S.live&&p){
  var r=await SB.rpc("get_episode_video",{p_drama:+d.id,p_n:+n});
  if(r.error){
   var m=String(r.error.message||"");
   if(r.error.code==="PGRST202"||/could not find the function|schema cache/i.test(m)){
    var q=await SB.from("episodes").select("video_path").eq("drama_id",d.id).eq("n",n).maybeSingle();
    if(q.error)return{url:null,path:null,error:q.error.message};
    path=q.data&&q.data.video_path||null
   }else return{url:null,path:null,error:m,locked:/locked/i.test(m)}
  }else path=r.data||null
 }
 var u=path?(/^https?:/i.test(path)?path:(SB?pubUrl(path):null)):cfgVid(d,n);
 var o={url:u||null,path:path};
 if(u)VC[k]=o;
 return o}
var SPD=[0.75,1,1.25,1.5,2];
function spdBar(){return'<div id="pc" class="chips" style="padding:10px 0 0;display:none">'+SPD.map(function(s){return'<button class="chip '+(S.spd===s?"on":"")+'" data-a="speed" data-v="'+s+'">'+s+'x</button>'}).join("")+'<button class="chip" data-a="full">'+t("immersive")+'</button></div>'}
function applySpd(){var v=document.querySelector("#pl video");if(v)v.playbackRate=S.spd;var fb=$("#fsspd");if(fb)fb.textContent=spdTxt(S.spd);var fc=document.querySelectorAll(".fssp");for(var q=0;q<fc.length;q++)fc[q].className="fssp"+(+fc[q].getAttribute("data-v")===S.spd?" on":"");var pc=$("#pc");if(pc){var b=pc.querySelectorAll("[data-a=speed]");for(var i=0;i<b.length;i++)b[i].className="chip"+(+b[i].getAttribute("data-v")===S.spd?" on":"")}}
function isStandalone(){return window.matchMedia&&matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
function isIOS(){return/iphone|ipad|ipod/i.test(navigator.userAgent)}
function installBar(){
 if(!S.me||isStandalone())return"";
 if(S.inst)return'<button class="btn" style="margin-top:0" data-a="install">'+t("set_install_btn")+"</button>";
 if(isIOS())return note(t("ios_note"));
 return""}
/* ===== v27: Watch history (နောက်ဆုံးကြည့်ခဲ့တဲ့ အပိုင်း + စက္ကန့်) ===== */
function wKey(id,u){return"zw:"+(u||(S.me?S.me.id:"x"))+":"+id}
function wGet(id){var ks=[wKey(id)];if(S.me)ks.push(wKey(id,"x"));
 for(var i=0;i<ks.length;i++){try{var o=JSON.parse(localStorage.getItem(ks[i]));if(o&&o.n>0)return o}catch(e){}}return null}
function wSet(id,n,tm){try{localStorage.setItem(wKey(id),JSON.stringify({n:n,t:Math.max(0,Math.floor(tm||0)),u:Date.now()}))}catch(e){}}
function autoStart(){
 var d=find(S.sel);if(!d||!(d.eps>0))return;
 var w=wGet(d.id),n=1,tm=0;
 if(w&&w.n>=1&&w.n<=d.eps){n=w.n;tm=w.t||0}
 /* Coin နှုတ်ရမယ့် (Lock) အပိုင်းကို အလိုအလျောက် မဖွင့် – အပိုင်း ၁ ကိုပဲ ပြန်ကြည့် */
 if(locked(d,n)){if(n!==1&&!locked(d,1)){n=1;tm=0}else return}
 S.rsm={id:d.id,n:n,t:tm};
 playEp(n)}
function showVideo(d,n,u){
 var pl=$("#pl");
 var pc=$("#pc");if(pc)pc.style.display=u?"flex":"none";
 if(!u){pl.className="player";pl.innerHTML='<div><div style="font-size:40px">⏸</div><b>'+t("ep_title",n)+'</b><div class="sub" style="margin-top:6px">'+t("no_video")+'</div></div>';return}
 pl.className="player v"+(S.fs?(S.fsDir<0?" fsdn":" fsup"):"");S.fsDir=0;var ov=pl.querySelector("video");if(ov)killVid(ov);pl.innerHTML="";
 var v=document.createElement("video");v.controls=!S.fs;v.playsInline=true;v.setAttribute("playsinline","");v.preload="metadata";v.src=u;
 v.onerror=function(){toast(t("vid_fail"))};
 v.addEventListener("loadedmetadata",function(){v.playbackRate=S.spd;if(S.fs&&v.videoWidth&&v.videoHeight)v.style.objectFit=v.videoWidth/v.videoHeight<.8?"cover":"contain"});
 v.addEventListener("timeupdate",function(){if(!v.isConnected)return;var f=document.getElementById("fsfill");if(f&&v.duration)f.style.width=(v.currentTime/v.duration*100)+"%"});
 v.addEventListener("play",function(){var p=document.getElementById("fsplay");if(p&&v.isConnected)p.className="fsplay"});
 v.addEventListener("pause",function(){var p=document.getElementById("fsplay");if(p&&v.isConnected&&!v.ended&&S.fs)p.className="fsplay show"});
 v.onended=function(){var nx=n+1;if(nx<=d.eps&&d.vids[nx]&&!locked(d,nx)){toast(t("next_auto",nx));playEp(nx)}};
 var rt=0;if(S.rsm&&S.rsm.id===d.id&&S.rsm.n===n){rt=S.rsm.t||0;S.rsm=null}
 var wok=!(rt>1),wlast=0;
 v.addEventListener("loadedmetadata",function(){
  if(rt>1&&isFinite(v.duration)&&rt<v.duration-3){try{v.currentTime=rt}catch(e){}}
  wok=true});
 v.addEventListener("timeupdate",function(){if(!wok||!v.currentTime)return;var now=Date.now();if(now-wlast>3000){wlast=now;wSet(d.id,n,v.currentTime)}});
 v.addEventListener("pause",function(){if(wok&&v.currentTime&&!v.ended)wSet(d.id,n,v.currentTime)});
 v.addEventListener("ended",function(){wSet(d.id,n,0)});
 pl.appendChild(v);v.playbackRate=S.spd;var p=v.play();
 /* autoplay ကို browser က တားရင် Play အိုင်ကွန်ပြ – မဟုတ်ရင် မျက်နှာပြင်မဲနေပြီး ဘာလုပ်ရမှန်းမသိ */
 if(p&&p.catch)p.catch(function(){var fp=document.getElementById("fsplay");if(fp&&S.fs&&v.isConnected&&v.paused)fp.className="fsplay show"});
 if(SB&&S.live&&S.me&&!viewSeen(d.id,n)){var viewSent=false,played=0,last=null;
  v.addEventListener("seeking",function(){last=null});
  v.addEventListener("timeupdate",function(){
   if(viewSent)return;
   var c=v.currentTime;
   /* တကယ်ကြည့်တဲ့ playback စက္ကန့်ကိုပဲ ပေါင်းမယ် (ရှေ့ကို ဆွဲကျော်ရုံနဲ့ မရေတွက်) */
   if(last!==null&&!v.paused&&c>last&&c-last<1.5)played+=c-last;
   last=c;
   if(played>=30){viewSent=true;SB.rpc("record_episode_view",{p_drama:d.id,p_n:n}).then(function(r){if(r.error){console.warn("view count:",r.error.message);return}viewMark(d.id,n);SB.rpc("log_drama_view",{p_drama:d.id,p_n:n}).then(function(){},function(){})},function(){})}})}}
/* ===== v28: TikTok Creator လျှောက်လွှာ – လင့်ခ်ကို message ထဲ "TikTok: <url> | Note: <note>" ပုံစံနဲ့ သိမ်း (SQL/RLS မပြောင်း) ===== */
function ttNorm(u){u=String(u||"").trim();if(/^(www\.|m\.|vm\.|vt\.)?tiktok\.com\//i.test(u))u="https://"+u;
 return /^https:\/\/([a-z0-9-]+\.)*tiktok\.com\/[^\s"'<>]+$/i.test(u)&&u.length<=250?u:""}
function ttParse(m){var x=/^TikTok:\s*(\S+)(?:\s*\|\s*Note:\s*([\s\S]*))?$/.exec(String(m||"").trim());
 if(!x)return{url:"",note:String(m||"")};return{url:ttNorm(x[1]),raw:x[1],note:(x[2]||"").trim()}}
/* ===== v29: ပုံသေ Coin ဈေး၊ Genre Dropdown၊ Synopsis၊ Cover Preview၊ Hot flag ===== */
var FIXED_PRICE=30;
var GENRES=[["အချစ်","Romance"],["ဟာသ","Comedy"],["အက်ရှင်","Action"],["ဒရာမာ","Drama"],["သဘာဝလွန်","Supernatural"],["AI ဇာတ်လမ်း","AI Story"],["ထိတ်လန့်ဖွယ်","Horror"]];
function genreSel(id){return'<select class="in" id="'+id+'"><option value="" selected>'+esc(t("pick_genre"))+'</option>'+GENRES.map(function(g){return'<option value="'+esc(g[0])+'">'+esc(S.lang==="en"?g[1]:g[0])+'</option>'}).join("")+'</select>'}
function covPrevBox(id){return'<div class="covpv" id="pv_'+id+'"></div>'}
var _cpT={};function covPrev(id,u){clearTimeout(_cpT[id]);_cpT[id]=setTimeout(function(){covPrev0(id,u)},/^blob:/i.test(String(u||""))?0:700)}
function covPrev0(id,u){var b=document.getElementById("pv_"+id);if(!b)return;u=String(u||"").trim();
 if(!u||!(/^blob:/i.test(u)||okUrl(u))){b.innerHTML="";return}
 b.innerHTML='<img alt="" src="'+esc(u)+'"><div class="note">'+esc(t("cov_preview"))+'</div>';
 var im=b.querySelector("img");if(im)im.onerror=function(){b.innerHTML='<div class="note">'+esc(t("cov_bad"))+'</div>'}}
async function insDrama(row){
 var r=await SB.from("dramas").insert(row).select("id").single();
 if(r.error&&("description" in row||"is_hot" in row)&&/description|is_hot|column|schema cache/i.test(r.error.message||"")){
  var r2={};for(var k in row)if(k!=="description"&&k!=="is_hot")r2[k]=row[k];
  var q=await SB.from("dramas").insert(r2).select("id").single();
  if(!q.error){S.noExt=true;q.dropped=true}
  return q}
 return r}
function upName(d,a){
 var nm=function(p){if(!p)return"";var n=String(p.name||"").trim(),e=String(p.email||"").trim();return n&&e&&n!==e?n+" · "+e:(n||e)};
 var L=(a&&a.list)||[];
 if(d.o){var u=L.filter(function(q){return q.id===d.o})[0];return nm(u)||nm(S.cc[d.o])||String(d.o).slice(0,8)}
 var ad=L.filter(function(q){return q.is_admin})[0],x=nm(ad)||(typeof ADMIN_EMAIL==="string"?ADMIN_EMAIL:"");
 return t("uploader_admin")+(x?" ("+x+")":"")}
function viewKey(id,n){return"zv:"+(S.me?S.me.id:"x")+":"+id+":"+n}
function viewSeen(id,n){try{var x=parseInt(localStorage.getItem(viewKey(id,n)),10);return!!x&&Date.now()-x<864e5}catch(e){return false}}
function viewMark(id,n){try{localStorage.setItem(viewKey(id,n),String(Date.now()))}catch(e){}}
showVideo.c={};
async function playEp(n,ok){var go=S.fsReq;S.fsReq=false;
 var d=find(S.sel);if(!d)return;
 var hasEp=!!d.vids[n];
 if(locked(d,n)){
  if(!SB||!S.live){toast(t("need_backend"));return}
  if(!S.me){toast(t("need_login"));closeSheet();S.tab="me";render();return}
  /* v25: ဗီဒီယိုမတင်ရသေးတဲ့ အပိုင်းအတွက် Coin မနှုတ် */
  if(!hasEp){S.ep=n;if(go)S.fs=true;sheet();showVideo(d,n,null);return}
  /* v30: Coin မဖြတ်ခင် အတည်ပြုချက် အရင်မေး – "ဖွင့်ကြည့်မည်" နှိပ်မှ ဆက်လုပ် */
  if(!ok){if((+S.me.coins||0)<(+d.price||FIXED_PRICE)){toast(t("no_coin",d.price));return}ucmShow(d,n,go);return}
  var before=+S.me.coins||0;
  var r=await SB.rpc("unlock_episode",{p_drama:d.id,p_n:n});
  if(r.error){toast(/enough/i.test(r.error.message)?t("no_coin",d.price):t("unlock_fail"));return}
  S.un[d.id+"_"+n]=1;
  if(typeof r.data==="number"){S.me.coins=r.data;updTop();if(r.data<before)toast(t("unlocked",before-r.data))}}
 S.ep=n;if(go)S.fs=true;sheet();
 var u=cfgVid(d,n);
 if(hasEp){
  var pl=$("#pl");if(pl&&!VC[vkey(d,n)]){pl.className="player";pl.innerHTML='<div class="sub">⏳ '+t("vip_loading")+"</div>"}
  var info=await epUrl(d,n);
  /* ဗီဒီယို URL ယူနေတုန်း Episode ပြောင်း / Sheet ပိတ်သွားရင် မဖွင့်တော့ */
  if(S.ep!==n||find(S.sel)!==d||!sheetOpen())return;
  if(info.error){toast(info.locked?t("fs_lock",n):t("failed",info.error));showVideo(d,n,null);return}
  u=info.url||u}
 showVideo(d,n,u)}
function closeSheet(){readyClear();S.fs=false;S.fsReq=false;S.rsm=null;csClose();$("#sheet").className="sheet";var v=document.querySelector("#pl video");if(v)killVid(v);navSync()}

/* ---------- storage helpers ---------- */
function upl(path,f,cb){
 return new Promise(async function(res){
  try{
   var s=await SB.auth.getSession(),tk=s.data&&s.data.session&&s.data.session.access_token;
   if(!tk){res({error:{message:t("relogin")}});return}
   var fd=new FormData();fd.append("cacheControl","3600");fd.append("",f);
   var x=new XMLHttpRequest();
   x.open("POST",C.SUPABASE_URL+"/storage/v1/object/"+BUCKET+"/"+path.split("/").map(encodeURIComponent).join("/"));
   x.setRequestHeader("Authorization","Bearer "+tk);x.setRequestHeader("apikey",S.key||C.SUPABASE_KEY);x.setRequestHeader("x-upsert","false");
   x.upload.onprogress=function(e){if(e.lengthComputable&&cb)cb(Math.round(e.loaded*100/e.total))};
   x.onload=function(){if(x.status>=200&&x.status<300)res({});else{var m="";try{var j=JSON.parse(x.responseText);m=j.message||j.error||""}catch(e){}res({error:{message:(m||("HTTP "+x.status))+(/bucket|not found/i.test(m)?t("err_bucket"):"")+(/row-level|policy|unauthorized|permission/i.test(m)?t("err_policy"):"")}})}};
   x.onerror=function(){res({error:{message:t("net_lost")}})};
   x.send(fd)
  }catch(e){res({error:{message:e.message||String(e)}})}
 })}
function shrink(f){
 return new Promise(function(res){
  try{
   var im=new Image(),u=URL.createObjectURL(f);
   im.onload=function(){var m=1200,w=im.width,h=im.height,k=Math.min(1,m/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||f)},"image/jpeg",.86)};
   im.onerror=function(){URL.revokeObjectURL(u);res(f)};
   im.src=u
  }catch(e){res(f)}})}
/* v25: Storage path (အဟောင်း) ကို ဖျက်ဖို့ လက်ရှိ path ကို ယူ – marker (1) ဆိုရင် RPC ကနေ ယူ (Admin သာ) */
async function saveEpisode(did,n,path){
 var r=await SB.rpc("admin_set_episode_video",{p_drama:+did,p_n:+n,p_video_path:path});
 if(r.error&&(r.error.code==="PGRST202"||/could not find the function|schema cache/i.test(r.error.message||"")))r=await SB.from("episodes").upsert({drama_id:did,n:n,video_path:path});
 return r}
async function oldPath(d,n){var p=d.vids[n];if(!p)return null;if(typeof p==="string"&&p.length>1)return p;try{var r=await epUrl(d,n);return r&&r.path||null}catch(e){return null}}
function admFill(d){var n=S.ep;if(!n||!isAdm()||!S.live||!d.vids[n]||typeof d.vids[n]==="string")return;
 epUrl(d,n).then(function(r){var i=$("#epurl");if(i&&S.ep===n&&!i.value&&r&&r.path&&/^https?:/i.test(r.path))i.value=r.path},function(){})}
async function rmFiles(paths){
 var l=(paths||[]).filter(function(p){return typeof p==="string"&&p.length>1&&!/^https?:/i.test(p)});
 if(!l.length||!SB)return;
 try{await SB.storage.from(BUCKET).remove(l)}catch(e){}}
function syncList(id,add){
 if(!SB||!S.me||!S.live||!/^\d+$/.test(id))return;
 var q=add?SB.from("my_list").insert({user_id:S.me.id,drama_id:+id}):SB.from("my_list").delete().eq("user_id",S.me.id).eq("drama_id",+id);
 q.then(function(){},function(){})}
function vidExt(f){return((f.name.split(".").pop()||"mp4").toLowerCase().replace(/[^a-z0-9]/g,""))||"mp4"}
/* ---------- backend ---------- */
async function loadDr(){
 if(!SB)return;
 var base="id,title,genre,eps,color_a,color_b,views,cover_path,price,free_eps,owner_id,episodes(n)";
 var V=[[1,1,1],[1,1,0],[1,0,0],[0,1,0],[0,0,0]],r;
 for(var vi=0;vi<V.length;vi++){
  r=await SB.from("dramas").select(base+(V[vi][0]?",description,is_hot":"")+(V[vi][1]?",likes_count,comments_count":"")+(V[vi][2]?",likes_override":"")).order("id",{ascending:false});
  if(!r.error){S.noExt=!V[vi][0];S.noSoc=!V[vi][1];S.noLk=!V[vi][2];break}
  if(!/likes_count|comments_count|likes_override|description|is_hot|column/i.test(r.error.message||""))break}
 S.err=r.error?r.error.message:"";
 if(r.error||!r.data||!r.data.length){S.dr=SAMPLE;S.live=false;return}
 S.live=true;
 S.dr=r.data.map(function(x){var v={};(x.episodes||[]).forEach(function(e){v[e.n]=1});return{id:x.id,t:x.title,g:x.genre||"",eps:x.eps,a:x.color_a,b:x.color_b,v:x.views||0,vids:v,cp:x.cover_path||null,cover:x.cover_path?pubUrl(x.cover_path):null,price:x.price==null?30:x.price,free:x.free_eps==null?10:x.free_eps,o:x.owner_id||null,desc:x.description||"",hot:!!x.is_hot,lk:(x.likes_override!=null?+x.likes_override:+x.likes_count)||0,lko:x.likes_override!=null,cm:+x.comments_count||0}});
 S.dr.sort(newest);
 loadWeekly();
 loadCC(S.dr.map(function(d){return d.o})).then(function(){var b=$("#by"),d=find(S.sel);if(b&&d)b.innerHTML=byHtml(d)})}
async function setUser(ses){
 VC={}; /* user ပြောင်း/logout လုပ်ရင် မှတ်ထားတဲ့ ဗီဒီယို URL cache ရှင်း */
 if(!ses){S.me=null;S.kw=null;S.un={};chatRtStop();S.chat=null;S.inbox=null;S.chatUn=0;var cv=$("#chatv");if(cv){cv.className="chatv";cv.innerHTML=""}imgShut();render();return}
 var em=String(ses.user.email||""),isAd=em.toLowerCase()===ADMIN_EMAIL;
 var meta=ses.user.user_metadata||{},nm=meta.name||meta.full_name||em;
 /* profile ယူမရလည်း signOut မလုပ်ဘူး – fallback profile နဲ့ တန်းဝင်ခွင့်ပေးမယ် */
 S.kw=null;S.me={id:ses.user.id,coins:0,streak:0,name:nm,email:em,is_admin:isAd};
 render();
 try{
  var q=function(){return SB.from("profiles").select("*").eq("id",ses.user.id).maybeSingle()};
  var r=await q();
  if(!r.data){try{await SB.rpc("ensure_profile")}catch(e){}r=await q()}
  if(r.data&&isAd&&!r.data.is_admin){try{await SB.rpc("ensure_profile")}catch(e){}r=await q()}
  if(r.data)S.me=r.data;
 }catch(e){}
 S.me.email=em;if(isAd)S.me.is_admin=true;
 try{var u=await SB.from("unlocked_episodes").select("drama_id,n");S.un={};
 ((u&&u.data)||[]).forEach(function(x){S.un[x.drama_id+"_"+x.n]=1})}catch(e){}
 try{
  var ml=await SB.from("my_list").select("drama_id"),sv=((ml&&ml.data)||[]).map(function(x){return String(x.drama_id)});
  var lo=S.list.filter(function(id){return/^\d+$/.test(id)&&sv.indexOf(id)<0});
  if(lo.length&&S.live)await SB.from("my_list").insert(lo.map(function(id){return{user_id:ses.user.id,drama_id:+id}}));
  var all=S.list.concat(sv).filter(function(x,i,ar){return ar.indexOf(x)===i});S.list=all;save()
 }catch(e){}
 if(S.dash&&S.me.is_admin){try{await loadAdmin()}catch(e){}}
 chatRtStart();chatUnreadLoad();chatPurge();render();tryPend()}
async function copyTxt(txt){
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(txt);return true}}catch(e){}
 try{
  var ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");
  ta.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(ta);
  ta.select();ta.setSelectionRange(0,txt.length);
  var ok=document.execCommand("copy");document.body.removeChild(ta);return!!ok
 }catch(e){return false}}
function deepOpen(){
 var v=BOOT.qs.get("d");if(!v||deepOpen.done)return;deepOpen.done=1;
 var d=find(v);if(d)ACT.open(String(d.id))}
function cleanUrl(){try{history.replaceState(history.state,"",location.pathname)}catch(e){}}
async function initAuth(){
 if(!SB)return;
 var qs=BOOT.qs,hs=BOOT.hs;
 var oerr=qs.get("error_description")||hs.get("error_description")||qs.get("error")||hs.get("error");
 var back=false;try{back=sessionStorage.getItem("zoauth")==="1"}catch(e){}
 var ses=null;
 try{var s=await SB.auth.getSession();ses=s.data&&s.data.session}catch(e){}
 /* library က URL ထဲက #access_token / ?code ကို မဖမ်းမိရင် ကိုယ်တိုင် ချက်ချင်းဖမ်းမယ် */
 if(!ses){
  var code=qs.get("code"),at=hs.get("access_token"),rt=hs.get("refresh_token");
  try{
   if(at&&rt){var y=await SB.auth.setSession({access_token:at,refresh_token:rt});if(y.error)throw y.error;ses=y.data&&y.data.session}
   else if(code){var x=await SB.auth.exchangeCodeForSession(code);if(x.error)throw x.error;ses=x.data&&x.data.session}
  }catch(e){oerr=oerr||e.message}
 }
 if(BOOT.search.indexOf("code=")>-1||BOOT.search.indexOf("error")>-1||BOOT.hash.indexOf("access_token")>-1||BOOT.hash.indexOf("error")>-1)cleanUrl();
 try{sessionStorage.removeItem("zoauth")}catch(e){}
 /* Gmail ထဲက Reset Link ကို နှိပ်ပြီးပြန်လာရင် Password အသစ်ပေးတဲ့ form ပြမယ် */
 if(ses&&hs.get("type")==="recovery"){S.recov=true;S.tab="me"}
 if(ses){S.tab=(back||S.recov)?"me":S.tab;await setUser(ses);if(back&&!S.recov){S.tab="me";render();toast(t("google_ok"))}}
 else{
  await setUser(null);
  if(oerr||back){S.tab="me";render();fail(t("google_fail",oerr||t("no_ses")))}
 }
 SB.auth.onAuthStateChange(function(ev,s2){
  if(ev==="SIGNED_OUT"){setTimeout(function(){setUser(null)},0);return}
  if(S.fp)return; /* Forgot Password လုပ်နေစဉ် UI ကို မနှောင့်ယှက် */
  if(ev==="PASSWORD_RECOVERY"&&s2){S.recov=true;S.tab="me";setTimeout(function(){setUser(s2)},0);return}
  if(ev==="INITIAL_SESSION"||!s2)return;
  if((ev==="TOKEN_REFRESHED"||ev==="SIGNED_IN"||ev==="USER_UPDATED")&&S.me&&S.me.id===s2.user.id)return;
  setTimeout(function(){setUser(s2)},0)})}

/* ----- forgot password helpers ----- */
function mailRedirect(){return location.origin+location.pathname.replace(/index\.html$/,"")}
async function sendCode(em,btn){
 if(btn)btn.disabled=true;
 try{
  var r=await SB.auth.signInWithOtp({email:em,options:{shouldCreateUser:false}});
  if(r.error){fail(/signups? not allowed|not found|no user/i.test(r.error.message)?t("fp_noacct"):r.error.message);return false}
  clrErr();S.fp={step:2,email:em,next:Date.now()+60000};render();toast(t("fp_send_ok"));return true
 }catch(e){fail(e&&e.message||e);return false}
 finally{if(btn)btn.disabled=false}}
function pwCheck(){
 var pw=($("#fn")||{}).value||"",cf=($("#fn2")||{}).value||"";
 if(pw.length<6){toast(t("pw_short"));return null}
 if(pw!==cf){toast(t("pw_mismatch"));return null}
 return pw}
async function afterPwChange(){
 S.fp=null;S.recov=false;S.mode="login";S.tab="me";clrErr();
 var s=await SB.auth.getSession();
 await setUser(s.data&&s.data.session);toast(t("fp_done"))}

var ACT={
 tab:function(v){S.pset=false;S.rw=false;if(v==="rewards"){v="me";S.rw=!!S.me;if(S.me)kwLoad()}S.tab=v;render();window.scrollTo(0,0)},
 pfdaily:function(){S.rw=true;S.pset=false;kwLoad();render();window.scrollTo(0,0)},
 pfset:function(){S.pset=!S.pset;render();window.scrollTo(0,0)},
 crtab:function(v){S.ct=v==="pay"?"pay":"up";render();window.scrollTo(0,0)},
 rank:function(v){S.rank=v;render()},
 open:function(v){if(needGate(v))return;openDrama(v)},
 ep:function(v){csClose();S.fsReq=true;playEp(+v)},
 close:closeSheet,
 like:async function(){
  var d=find(S.sel);if(!d||!S.soc)return;
  if(!S.me){toast(t("need_login"));return}
  if(S.soc.busy)return;S.soc.busy=true;
  var r=await SB.rpc("toggle_video_like",{p_video_id:+d.id});S.soc.busy=false;
  if(r.error){toast(/function|schema/i.test(r.error.message)?t("cm_need_sql"):r.error.message);return}
  var x=r.data||{};S.soc.liked=!!x.liked;if(!d.lko)d.lk=+x.likes_count||0;socRefBar()},
 cmts:function(){
  var d=find(S.sel);if(!d||!S.soc)return;
  S.soc.open=true;
  $("#cpanel").innerHTML=socBox(d,S.soc);$("#csheet").className="csheet open";
  if(S.soc.list==null)socLoad(d)},
 cclose:function(){csClose()},
 cshade:function(v,e2,e){if(e.target===e2)csClose()},
 cmsend:async function(v,el){
  var d=find(S.sel),i=$("#cmin");if(!d||!S.soc||!i)return;
  if(!S.me){toast(t("need_login"));return}
  var txt=(i.value||"").trim();if(!txt){toast(t("cm_empty"));return}
  if(txt.length>500)txt=txt.slice(0,500);
  var rt=S.soc.replyTo,row={video_id:+d.id,user_id:S.me.id,content:txt};
  if(rt)row.parent_id=+rt.id;
  if(el)el.disabled=true;
  var r=await SB.from("video_comments").insert(row).select("id,user_id,user_name,user_avatar,content,created_at"+(S.noRep?"":",parent_id")).single();
  if(el)el.disabled=false;
  if(r.error){var em=String(r.error.message||"");toast(/too (fast|many)/i.test(em)?"မှတ်ချက် မြန်လွန်းနေပါတယ် – ခဏစောင့်ပြီး ထပ်ရေးပါ":/parent_id|relation|schema|does not exist/i.test(em)?t("cm_need_sql"):em);return}
  if(!S.soc||S.soc.id!==d.id)return;
  i.value="";
  if(rt){var k=String(rt.id);S.soc.reps[k]=(S.soc.reps[k]||[]).concat([r.data]);S.soc.exp[k]=true;S.soc.replyTo=null;i.placeholder=t("cm_ph");var cb=$("#crbar");if(cb)cb.innerHTML=""}
  else S.soc.list=[r.data].concat(S.soc.list||[]);
  d.cm=(d.cm||0)+1;socRefList();socRefBar();if(!rt){var cl=$("#clist");if(cl)cl.scrollTop=0}},
 cmreply:function(v){
  if(!S.soc)return;
  if(!S.me){toast(t("need_login"));return}
  var c=null,root=null,isRep=false;
  (S.soc.list||[]).forEach(function(x){if(String(x.id)===String(v)){c=x;root=x.id}});
  if(!c)Object.keys(S.soc.reps||{}).forEach(function(k){S.soc.reps[k].forEach(function(x){if(String(x.id)===String(v)){c=x;root=k;isRep=true}})});
  if(!c)return;
  S.soc.replyTo={id:root,name:c.user_name||"User"};
  var cb=$("#crbar");if(cb)cb.innerHTML=crBar(S.soc);
  var i=$("#cmin");if(i){i.placeholder=t("cm_ph_rep");if(isRep&&!i.value)i.value="@"+(c.user_name||"User")+" ";i.focus()}},
 crcancel:function(){
  if(!S.soc)return;S.soc.replyTo=null;
  var cb=$("#crbar");if(cb)cb.innerHTML="";var i=$("#cmin");if(i)i.placeholder=t("cm_ph")},
 cmtog:function(v){
  if(!S.soc)return;S.soc.exp[v]=!S.soc.exp[v];socRefList()},
 cmdel:async function(v){
  var d=find(S.sel);if(!d||!S.soc||!confirm(t("cm_del_ask")))return;
  var r=await SB.from("video_comments").delete().eq("id",+v).select("id");
  if(r.error){toast(r.error.message);return}
  if(!r.data||!r.data.length){toast(t("cm_del_fail"));return}
  if(!S.soc||S.soc.id!==d.id)return;
  var gone=1,key=String(v);
  if(S.soc.reps[key]){gone+=S.soc.reps[key].length;delete S.soc.reps[key]}
  Object.keys(S.soc.reps).forEach(function(k){S.soc.reps[k]=S.soc.reps[k].filter(function(c){return String(c.id)!==key})});
  S.soc.list=(S.soc.list||[]).filter(function(c){return String(c.id)!==key});
  if(S.soc.replyTo&&String(S.soc.replyTo.id)===key){S.soc.replyTo=null;var cb=$("#crbar");if(cb)cb.innerHTML=""}
  d.cm=Math.max(0,(d.cm||0)-gone);socRefList();socRefBar()},

 shade:function(v,e2,e){if(e.target===e2)closeSheet()},
 lang:function(v){if(v!=="my"&&v!=="en")return;S.lang=v;try{localStorage.setItem("zlang",v)}catch(e){}document.documentElement.lang=v;render()},
 install:async function(){var p=S.inst;if(!p){ACT.guide();return}try{p.prompt();await p.userChoice}catch(e){}S.inst=null;render()},
 guide:function(){
  var ios=isIOS(),a=t("guide_android"),i=t("guide_ios"),pc=t("guide_pc");
  $("#sb").innerHTML=backbar()+"<h2>"+t("guide_title")+'</h2><div class="note" style="padding:12px 0 4px">'+(ios?i+"</div><div class=\"note\" style=\"padding:8px 0 4px\">"+a:a+"</div><div class=\"note\" style=\"padding:8px 0 4px\">"+i)+'</div><div class="note" style="padding:8px 0 12px">'+pc+'</div><button class="btn" style="margin:0;width:100%" data-a="close">'+t("close")+"</button>";
  $("#sheet").className="sheet open";navSync()},
 clearcache:async function(){
  try{if(window.caches){var k=await caches.keys();await Promise.all(k.map(function(x){return caches.delete(x)}))}}catch(e){}
  try{if(navigator.serviceWorker){var rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(function(r){return r.unregister()}))}}catch(e){}
  try{sessionStorage.removeItem("sw_cleaned")}catch(e){}
  toast(t("set_cleared"));
  setTimeout(function(){location.replace(location.pathname+"?r="+Date.now())},800)},
 fsback:function(){var v=fsVid();if(v)killVid(v);S.fs=false;S.fsReq=false;csClose();if(isAdm())sheet();else closeSheet()},
 fsspd:function(){var L=[1,1.25,1.5,2],i=L.indexOf(S.spd);S.spd=L[(i+1)%L.length];try{localStorage.setItem("zsp",String(S.spd))}catch(e){}applySpd()},
 fseps:function(){
  var d=find(S.sel);if(!d)return;
  var e="";for(var n=1;n<=d.eps;n++){var lk=locked(d,n);e+='<div class="ep'+(lk?" lock":"")+(n===S.ep?" cur":"")+(d.vids[n]?" has":"")+'" data-a="ep" data-v="'+n+'">'+(lk?"🔒":"")+n+"</div>"}
  $("#cpanel").innerHTML='<div class="chd"><b>☰ '+t("fs_eps")+'</b><button class="cclose" data-a="cclose" aria-label="'+esc(t("close"))+'">✕</button></div><div id="eplist" style="flex:1;min-height:0;overflow-y:auto"><div class="eps">'+e+"</div></div>";
  $("#csheet").className="csheet open"},
 speed:function(v){S.spd=parseFloat(v)||1;try{localStorage.setItem("zsp",String(S.spd))}catch(e){}applySpd()},
 full:function(){var v=document.querySelector("#pl video");if(!v)return;var f=v.requestFullscreen||v.webkitRequestFullscreen;if(f)try{f.call(v)}catch(e){}else if(v.webkitEnterFullscreen)try{v.webkitEnterFullscreen()}catch(e){}},
 save:function(){var id=String(S.sel),i=S.list.indexOf(id);if(i>-1)S.list.splice(i,1);else S.list.push(id);save();syncList(id,i<=-1);toast(i>-1?t("removed"):t("saved"));socRefBar();if(S.tab==="list")render()},
 share:async function(){
  var d=find(S.sel);if(!d)return;
  var url=mailRedirect()+"?d="+encodeURIComponent(d.id);
  if(navigator.share){
   try{await navigator.share({title:d.t,text:d.t,url:url});return}
   catch(e){if(e&&e.name==="AbortError")return}}
  if(await copyTxt(url))toast(t("link_copied"));
  else window.prompt(t("share_lbl"),url)},
 mode:function(){S.mode=S.mode==="reg"?"login":"reg";S.fp=null;render()},
 forgot:function(){S.mode="forgot";S.fp={step:1,email:(($("#ae")||{}).value||"").trim().toLowerCase(),next:0};clrErr();render()},
 fpback:function(){S.mode="login";S.fp=null;clrErr();render()},
 fpedit:function(){S.fp={step:1,email:S.fp?S.fp.email:"",next:0};render()},
 fpsend:async function(v,btn){
  if(!SB){fail(t("backend_no"));return}
  var em=(($("#fe")||{}).value||"").trim().toLowerCase();
  if(!/^\S+@\S+\.\S+$/.test(em)){toast(t("bad_email"));return}
  await sendCode(em,btn)},
 fpresend:async function(v,btn){
  if(!SB||!S.fp)return;
  var w=Math.ceil((S.fp.next-Date.now())/1000);
  if(w>0){toast(t("fp_wait",w));return}
  await sendCode(S.fp.email,btn)},
 fpdone:async function(v,btn){
  if(!SB||!S.fp)return;
  var code=(($("#fc")||{}).value||"").replace(/\s/g,"");
  if(code.length<6){toast(t("bad_code"));return}
  var pw=pwCheck();if(!pw)return;
  if(btn)btn.disabled=true;
  try{
   var vr=await SB.auth.verifyOtp({email:S.fp.email,token:code,type:"email"});
   if(vr.error){fail(t("fp_invalid")+" ("+vr.error.message+")");return}
   var ur=await SB.auth.updateUser({password:pw});
   if(ur.error){fail(ur.error.message);return}
   await afterPwChange()
  }catch(e){fail(e&&e.message||e)}
  finally{if(btn)btn.disabled=false}},
 setnewpw:async function(v,btn){
  if(!SB)return;var pw=pwCheck();if(!pw)return;
  if(btn)btn.disabled=true;
  try{var ur=await SB.auth.updateUser({password:pw});if(ur.error){fail(ur.error.message);return}await afterPwChange()}
  catch(e){fail(e&&e.message||e)}
  finally{if(btn)btn.disabled=false}},
 cancelpw:function(){S.recov=false;render()},
 doauth:async function(){
   if(!SB){fail(t("backend_no"));return}
   var em=$("#ae").value.trim().toLowerCase(),pw=$("#ap").value,reg=S.mode==="reg";
   if(!em||pw.length<6){toast(t("email_pw_req"));return}
   var btn=document.querySelector('[data-a="doauth"]');if(btn)btn.disabled=true;
   try{
    var ses=await authCore(em,pw,reg,reg?($("#an").value||"").trim():"");
    if(!ses)return;
    clrErr();
    S.tab="me";await setUser(ses);toast(reg?t("reg_ok"):t("login_ok"));
   }catch(e){fail(e&&e.message||e)}
   finally{var bt=document.querySelector('[data-a="doauth"]');if(bt)bt.disabled=false}},
 google:async function(){
  if(!SB){toast(t("backend_no"));return}
  try{sessionStorage.setItem("zoauth","1")}catch(e){}
  var r=await SB.auth.signInWithOAuth({provider:"google",options:{redirectTo:mailRedirect(),queryParams:{prompt:"select_account"}}});
  if(r.error){try{sessionStorage.removeItem("zoauth")}catch(e){}fail(r.error.message)}},
 dash:async function(){S.dash=true;S.creatorDash=false;try{await loadAdmin()}catch(e){toast(t("dash_fail"))}render()},
 creatorDash:async function(){if(!S.me||!(S.me.is_vip||S.me.is_creator)){toast("Creator အကောင့် မရှိသေးပါ");return}S.dash=false;S.creatorDash=true;S.ct="up";S.creatorFiles={};await loadCreator();render();window.scrollTo(0,0)},
 creatorBack:function(){S.creatorDash=false;render()},
 creatorDelDrama:async function(v,btn){
  if(!SB||!S.me||!S.me.is_vip){toast("VIP Creator များသာ ဖျက်နိုင်ပါတယ်");return}
  var id=+v;if(!id)return;
  var cd=S.creatorData&&S.creatorData.dramas||[],x=cd.filter(function(q){return+q.id===id})[0];
  if(!confirm("«"+(x?x.title:"")+"» ကို ဗီဒီယိုအားလုံးနဲ့တကွ အပြီးဖျက်မှာ သေချာပါသလား?\n(ပြန်မရနိုင်ပါ)"))return;
  if(btn)btn.disabled=true;
  try{
   var pr=await SB.rpc("creator_item_paths",{p_drama:id,p_n:null});
   if(pr.error)throw pr.error;
   await rmFiles(pr.data||[]); /* Storage ကို အရင်ရှင်း (Row မပျက်ခင် – ပိုင်ရှင်ဖြစ်မှ ဖျက်ခွင့်ရ) */
   var r=await SB.rpc("creator_delete_drama",{p_drama:id});
   if(r.error)throw r.error;
   if(String(S.sel)===String(id)&&sheetOpen())closeSheet();
   delete VC[id];
   await loadCreator();await loadDr();render();toast("✔ ဖျက်ပြီးပါပြီ")
  }catch(e){toast(/creator_item_paths|creator_delete|function|schema/i.test(e.message||"")?"supabase-v40-creator-delete.sql ကို Supabase မှာ အရင် Run ပါ":"ဖျက်မရပါ: "+(e.message||e))}
  finally{if(btn)btn.disabled=false}},
 creatorDelEp:async function(v,btn){
  if(!SB||!S.me||!S.me.is_vip){toast("VIP Creator များသာ ဖျက်နိုင်ပါတယ်");return}
  var p=String(v).split("|"),id=+p[0],n=parseInt(p[1],10);if(!id||!n)return;
  if(!confirm("Episode "+n+" ကို အပြီးဖျက်မှာ သေချာပါသလား?"))return;
  if(btn)btn.disabled=true;
  try{
   var pr=await SB.rpc("creator_item_paths",{p_drama:id,p_n:n});
   if(pr.error)throw pr.error;
   await rmFiles(pr.data||[]);
   var r=await SB.rpc("creator_delete_episode",{p_drama:id,p_n:n});
   if(r.error)throw r.error;
   var d=find(id);if(d){delete d.vids[n];delete VC[vkey(d,n)]}
   await loadCreator();await loadDr();render();toast("✔ Episode "+n+" ဖျက်ပြီးပါပြီ")
  }catch(e){toast(/creator_item_paths|creator_delete|function|schema/i.test(e.message||"")?"supabase-v40-creator-delete.sql ကို Supabase မှာ အရင် Run ပါ":"ဖျက်မရပါ: "+(e.message||e))}
  finally{if(btn)btn.disabled=false}},
 creatorSubmit:async function(v,btn){
  if(!SB||!S.me||!S.me.is_vip){toast("VIP Creator များသာ Video တင်နိုင်ပါတယ်");return}
  var title=($("#crtitle")||{}).value||"",genre=($("#crgenre")||{}).value||"",cover=(($("#crcover")||{}).value||"").trim(),video=(($("#crvideo")||{}).value||"").trim(),desc=(($("#crdesc")||{}).value||"").trim().slice(0,1000);
  if(!title.trim()||!video){toast("ဇာတ်လမ်းအမည်နဲ့ ပထမအပိုင်း ဗီဒီယိုလင့်ခ် လိုအပ်ပါတယ်");return}
  if(!okUrl(video)){toast(t("bad_url"));return}
  if(cover&&!okUrl(cover)){toast(t("bad_url"));return}
  if(btn)btn.disabled=true;
  var id=null;
  try{
   var crow={title:title.trim(),genre:genre.trim()||"အထွေထွေ",eps:1,color_a:"#3a2a5a",color_b:"#c06a8a",price:FIXED_PRICE,free_eps:1,owner_id:S.me.id,moderation_status:"pending",submitted_at:new Date().toISOString(),cover_path:cover||null};
   if(desc&&!S.noExt)crow.description=desc;
   var dr=await insDrama(crow);
   if(dr.error)throw dr.error;
   id=dr.data.id;
   var ep=await SB.from("episodes").insert({drama_id:id,n:1,video_path:video,uploaded_by:S.me.id,moderation_status:"pending",submitted_at:new Date().toISOString()});
   if(ep.error)throw ep.error;
   id=null; /* အောင်မြင်ပြီ – ဆက်ပြီး ဖျက်စရာမလို */
   toast("Admin ထံ တင်သွင်းပြီးပါပြီ။ အတည်ပြုချက်ကို စောင့်ပါ။");
   await loadCreator();await loadDr();render();
  }catch(e){
   if(id){try{await SB.from("dramas").delete().eq("id",id)}catch(_){}}
   toast("တင်မရပါ: "+(e.message||e))}
  finally{if(btn)btn.disabled=false}
 },
 creatorEpisodeSubmit:async function(v,btn){
  if(!SB||!S.me||!S.me.is_vip){toast("VIP Creator များသာ Video တင်နိုင်ပါတယ်");return}
  var id=($("#crepisodeDrama")||{}).value,n=parseInt(($("#crEpNo")||{}).value,10),u=(($("#crEpVideo")||{}).value||"").trim();
  if(!id||!n||!u){toast("ဇာတ်လမ်း၊ Episode နံပါတ်နဲ့ ဗီဒီယိုလင့်ခ် ဖြည့်ပါ");return}
  if(!okUrl(u)){toast(t("bad_url"));return}
  if(btn)btn.disabled=true;
  try{
   var r=await SB.rpc("creator_submit_episode",{p_drama:+id,p_n:n,p_video_path:u});
   if(r.error)throw r.error;
   toast("Episode ကို Admin ထံ တင်သွင်းပြီးပါပြီ။");await loadCreator();await loadDr();render();
  }catch(e){toast("Episode တင်မရပါ: "+(e.message||e))}
  finally{if(btn)btn.disabled=false}
 },
 creatorWithdraw:async function(v,btn){
  var amount=parseFloat(($("#crAmount")||{}).value),method=(($("#crMethod")||{}).value||"").trim(),account=(($("#crAccount")||{}).value||"").trim();
  if(!amount||!method||!account){toast("ငွေပမာဏနဲ့ ငွေလက်ခံအချက်အလက် ဖြည့်ပါ");return}
  if(btn)btn.disabled=true;
  try{var r=await SB.rpc("request_creator_withdrawal",{p_amount:amount,p_method:method,p_account:account});if(r.error)throw r.error;toast("ငွေထုတ်တောင်းဆိုမှု ပို့ပြီးပါပြီ");await loadCreator();render()}
  catch(e){toast("တောင်းဆိုမရပါ: "+(e.message||e))}
  finally{if(btn)btn.disabled=false}
 },
 reviewDrama:async function(v){var p=String(v).split("|");var note=prompt("Admin မှတ်ချက် (မလိုလျှင် ဗလာထားပါ)","");var r=await SB.rpc("admin_review_drama",{p_drama:+p[0],p_approved:p[1]==="1",p_note:note||null});if(r.error){toast(r.error.message);return}await loadDr();await loadAdmin();render();toast("Moderation အခြေအနေ ပြောင်းပြီးပါပြီ")},
 reviewEpisode:async function(v){var p=String(v).split("|"),note=prompt("Admin မှတ်ချက် (မလိုလျှင် ဗလာထားပါ)","");var r=await SB.from("episodes").update({moderation_status:p[2],moderation_note:note||null,reviewed_at:new Date().toISOString()}).eq("drama_id",+p[0]).eq("n",+p[1]);if(r.error){toast(r.error.message);return}await loadDr();await loadAdmin();render();toast("Episode စစ်ဆေးပြီးပါပြီ")},
 reviewWithdrawal:async function(v){var p=String(v).split("|");var note=prompt("ငွေပေးချေမှု မှတ်ချက် (မလိုလျှင် ဗလာထားပါ)","");var r=await SB.rpc("admin_review_withdrawal",{p_withdrawal:+p[0],p_status:p[1],p_note:note||null});if(r.error){toast(r.error.message);return}await loadAdmin();render();toast("ငွေထုတ်စာရင်း ပြင်ဆင်ပြီးပါပြီ")},
 saveCreatorSettings:async function(){var rate=parseFloat(($("#creatorRate")||{}).value),min=parseFloat(($("#creatorMin")||{}).value);if(!Number.isFinite(rate)||!Number.isFinite(min)||rate<0||min<0){toast("နှုန်းထားကို မှန်ကန်စွာ ဖြည့်ပါ");return}var r=await SB.rpc("admin_set_creator_settings",{p_rate:rate,p_min:min});if(r.error){toast(r.error.message);return}await loadAdmin();render();toast("Creator နှုန်းထား သိမ်းပြီးပါပြီ")},
 navback:function(){if(NAV.hd>0&&!NAV.nb)history.back();else closeTop()},
 setepurl:async function(v,btn){
  var d=find(S.sel);if(!d)return;
  if(!S.ep){toast(t("pick_ep_first"));return}
  var u=(($("#epurl")||{}).value||"").trim();
  if(!okUrl(u)){toast(t("bad_url"));return}
  var n=S.ep,old=await oldPath(d,n);
  if(btn)btn.disabled=true;
  try{
   var r=await saveEpisode(d.id,n,u);
   if(r.error){toast(t("save_fail",r.error.message));return}
   if(old&&old!==u)await rmFiles([old]);
   d.vids[n]=u;delete VC[vkey(d,n)];toast(t("up_done"));if(find(S.sel)===d&&S.ep===n)refAdm(d);if(S.dash)loadAdmin().catch(function(){})
  }catch(e){toast(t("save_fail",e&&e.message||e))}
  finally{if(btn)btn.disabled=false}},
 setcvurl:async function(v,btn){
  var d=find(S.sel);if(!d)return;
  var u=(($("#cvurl")||{}).value||"").trim();
  if(!okUrl(u)){toast(t("bad_url"));return}
  var oldc=d.cp;
  if(btn)btn.disabled=true;
  try{
   var r=await SB.from("dramas").update({cover_path:u}).eq("id",d.id);
   if(r.error){toast(t("save_fail",r.error.message));return}
   if(oldc&&oldc!==u)await rmFiles([oldc]);
   await loadDr();sheet();toast(t("cover_changed"));render()
  }catch(e){toast(t("save_fail",e&&e.message||e))}
  finally{if(btn)btn.disabled=false}},
 vipbox:async function(){
  if(!SB||!S.me)return;
  $("#sb").innerHTML=backbar()+"<h2>"+t("vip_title")+"</h2>"+note(t("vip_loading"));
  $("#sheet").className="sheet open";navSync();
  try{
   var pr=await SB.from("profiles").select("*").eq("id",S.me.id).maybeSingle();
   if(pr.data&&pr.data.is_vip){var em=S.me.email,ad=S.me.is_admin;S.me=pr.data;S.me.email=em;if(ad)S.me.is_admin=true;updTop();closeSheet();toast(t("vip_now"));await ACT.creatorDash();return}
   if(pr.data){S.me.coins=pr.data.coins;updTop()}
   var rs=await Promise.all([SB.from("creator_settings").select("vip_coin_price").eq("id",1).maybeSingle(),SB.from("vip_applications").select("id,status,admin_note,created_at").eq("user_id",S.me.id).order("created_at",{ascending:false}).limit(1)]);
   if(!sheetOpen())return;
   var price=Number((rs[0].data||{}).vip_coin_price||0),ap=(rs[1].data||[])[0]||null,coins=S.me.coins||0;
   var h=backbar()+"<h2>"+t("vip_title")+'</h2><p class="note" style="padding:6px 0">'+t("vip_desc")+"</p>";
   h+='<div class="acard"><b>'+t("vip_coin_h")+'</b><p class="note" style="padding:4px 0 8px">'+(price>0?t("vip_coin_txt",price,coins):t("vip_coin_off"))+"</p>"+(price>0?'<button class="btn" style="margin:0;width:100%" data-a="buyvip"'+(coins<price?" disabled":"")+">"+t("vip_buy",price)+"</button>":"")+"</div>";
   h+='<div class="acard"><b>'+t("vip_apply_h")+"</b>";
   if(ap&&ap.status==="pending")h+='<p class="note" style="padding:6px 0 0">'+t("vip_pending")+"</p>";
   else{
    if(ap&&ap.status==="rejected")h+='<p class="note" style="padding:6px 0 0">'+t("vip_rejected")+(ap.admin_note?": "+esc(ap.admin_note):"")+"</p>";
    h+='<p class="note" style="padding:4px 0 8px">'+t("vip_apply_txt")+'</p><label class="note" for="viptt" style="display:block;padding:0 0 4px">'+t("vip_tt_lbl")+'</label><input class="in" id="viptt" type="url" inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="250" placeholder="'+esc(t("vip_tt_ph"))+'" style="margin:0 0 10px;width:100%"><input class="in" id="vipmsg" maxlength="200" placeholder="'+esc(t("vip_msg_ph"))+'" style="margin:0 0 10px;width:100%"><button class="btn" style="margin:0;width:100%" data-a="applyvip">'+t("vip_apply_btn")+"</button>"}
   h+="</div>";
   h+='<button class="btn" style="margin:12px 0 0;width:100%;background:var(--panel);color:var(--text);border:1px solid var(--line)" data-a="close">'+t("close")+"</button>";
   $("#sb").innerHTML=h
  }catch(e){toast(t("failed",e&&e.message||e))}},
 buyvip:async function(v,btn){
  if(!SB||!S.me||!confirm(t("vip_buy_q")))return;
  if(btn)btn.disabled=true;
  try{
   var r=await SB.rpc("buy_vip");
   if(r.error){toast(/enough/i.test(r.error.message)?t("vip_no_coin"):t("failed",r.error.message));return}
   var d=r.data||{};S.me.is_vip=true;if(d.coins!=null)S.me.coins=d.coins;updTop();
   closeSheet();toast(t("vip_ok"));await ACT.creatorDash()
  }catch(e){toast(t("failed",e&&e.message||e))}
  finally{if(btn)btn.disabled=false}},
 applyvip:async function(v,btn){
  if(!SB||!S.me)return;
  var note=(($("#vipmsg")||{}).value||"").trim(),tt0=(($("#viptt")||{}).value||"").trim();
  if(!tt0){toast(t("vip_tt_req"));var ti=$("#viptt");if(ti)ti.focus();return}
  var tt=ttNorm(tt0);
  if(!tt){toast(t("vip_tt_bad"));var tj=$("#viptt");if(tj)tj.focus();return}
  var msg="TikTok: "+tt+(note?" | Note: "+note.slice(0,200):"");
  if(btn)btn.disabled=true;
  try{
   var r=await SB.rpc("apply_for_vip",{p_message:msg});
   if(r.error){toast(/pending/i.test(r.error.message)?t("vip_pending"):t("failed",r.error.message));return}
   toast(t("vip_applied"));await ACT.vipbox()
  }catch(e){toast(t("failed",e&&e.message||e))}
  finally{if(btn)btn.disabled=false}},
 reviewVip:async function(v){var p=String(v).split("|");var note=prompt("Admin မှတ်ချက် (မလိုလျှင် ဗလာထားပါ)","");var r=await SB.rpc("admin_review_vip_application",{p_id:+p[0],p_approved:p[1]==="1",p_note:note||null});if(r.error){toast(r.error.message);return}await loadAdmin();render();toast(p[1]==="1"?"VIP ပေးပြီးပါပြီ":"လျှောက်လွှာ ပယ်ချပြီးပါပြီ")},
 saveVipPrice:async function(){var n=parseInt(($("#vipPrice")||{}).value,10);if(!Number.isFinite(n)||n<0){toast("VIP ဈေးကို မှန်ကန်စွာ ဖြည့်ပါ");return}var r=await SB.rpc("admin_set_vip_price",{p_price:n});if(r.error){toast(r.error.message);return}await loadAdmin();render();toast("VIP ဈေး သိမ်းပြီးပါပြီ")},
 undash:function(){S.dash=false;render()},
 moreep:async function(v){var d=find(v);if(!d||d.eps>=200)return;var nn=d.eps+1,r=await SB.from("dramas").update({eps:nn}).eq("id",d.id);if(r.error){toast(t("failed",r.error.message));return}await loadDr();await loadAdmin();render();toast(t("ep_added"));
  /* အပိုင်းအသစ်ကို ရွေးပြီး ဖွင့်ပေးမယ် – ဗီဒီယိုလင့်ခ် ချက်ချင်း paste လုပ်နိုင်အောင် */
  S.sel=String(d.id);S.ep=nn;S.fs=false;S.fsReq=false;sheet()},
 editeps:function(v){var d=find(v);if(!d)return;var x=prompt(t("eps_prompt",d.t,d.eps),String(d.eps));if(x===null)return;setEps(d,x)},
 seteps:function(v,btn){var d=find(S.sel);if(!d)return;setEps(d,($("#neps")||{}).value,btn)},
 admep:function(v){var d=find(S.sel);if(!d)return;var n=parseInt(v,10);if(!n||n<1||n>d.eps)return;S.ep=n;S.fs=false;S.fsReq=false;refAdm(d)},
 grant:async function(v){var p=String(v).split("|"),amt=parseInt(p[1],10)||0;var r=await SB.rpc("admin_grant_coins",{p_user:p[0],p_amount:amt});if(r.error){toast(t("failed",r.error.message));return}
  var u=(S.ax.list||[]).filter(function(x){return x.id===p[0]})[0];if(u)u.coins=Math.max(0,u.coins+amt);refUl();toast(t("coin_ok",(amt>0?"+":"")+amt))},
 vip:async function(v){var p=String(v).split("|"),on=p[1]==="1";var r=await SB.rpc("admin_set_vip",{p_user:p[0],p_vip:on});if(r.error){toast(t("failed",r.error.message));return}
  var u=(S.ax.list||[]).filter(function(x){return x.id===p[0]})[0];if(u)u.is_vip=on;refUl();toast(on?t("vip_given"):t("vip_removed"))},
 editviews:async function(v){
  if(!isVE()){toast("Admin အဖြစ် အရင်ဝင်ပါ");return}
  if(!SB){toast("Server မချိတ်ရသေးပါ");return}
  var d=find(v);if(!d)return;
  var inp=prompt("View အရေအတွက်အသစ် ရိုက်ထည့်ပါ (ဥပမာ 10000 / 50k / 1.5M)\n"+d.t,String(d.v||0));
  if(inp===null)return;
  var n=parseViews(inp);
  if(n===null){toast("ဂဏန်း မမှန်ပါ – ဥပမာ 10000, 50k, 1.5M");return}
  var nv;
  if(S.vpw){
   var r=await SB.rpc("admin_set_views",{p_pass:S.vpw,p_drama:+d.id,p_views:n});
   if(r.error){var wrong=/wrong password/i.test(r.error.message||"");if(wrong){S.vpw=null;try{sessionStorage.removeItem("vpw")}catch(e){}render()}
    toast(wrong?"Password မမှန်တော့ပါ – Admin mode ပိတ်လိုက်ပါပြီ":t("failed",r.error.message));return}
   nv=+r.data
  }else{
   var r2=await SB.from("dramas").update({views:n}).eq("id",d.id).select("id,views");
   if(r2.error){toast(t("failed",r2.error.message));return}
   if(!r2.data||!r2.data.length){toast("မသိမ်းနိုင်ပါ – Admin ခွင့်ပြုချက် စစ်ပါ");return}
   nv=+r2.data[0].views
  }
  d.v=nv||0;render();toast("✔ Views → "+fmt(d.v))},
 editlikes:async function(v){
  if(!isVE()){toast("Admin အဖြစ် အရင်ဝင်ပါ");return}
  if(!SB){toast("Server မချိတ်ရသေးပါ");return}
  var d=find(v);if(!d)return;
  var inp=prompt("Like အရေအတွက်အသစ် ရိုက်ထည့်ပါ (ဥပမာ 250 / 5k / 1.2M)\n"+d.t,String(d.lk||0));
  if(inp===null)return;
  var n=parseViews(inp);
  if(n===null){toast("ဂဏန်း မမှန်ပါ – ဥပမာ 250, 5k, 1.2M");return}
  var nv;
  if(S.vpw){
   var r=await SB.rpc("admin_set_likes",{p_pass:S.vpw,p_drama:+d.id,p_likes:n});
   if(r.error){var wrong=/wrong password/i.test(r.error.message||"");if(wrong){S.vpw=null;try{sessionStorage.removeItem("vpw")}catch(e){}render()}
    toast(wrong?"Password မမှန်တော့ပါ – Admin mode ပိတ်လိုက်ပါပြီ":/admin_set_likes|function|schema|likes_override/i.test(r.error.message||"")?"supabase-v39-likes.sql ကို Supabase မှာ အရင် Run ပါ":t("failed",r.error.message));return}
   nv=+r.data
  }else{
   var r2=await SB.from("dramas").update({likes_override:n}).eq("id",d.id).select("id,likes_override");
   if(r2.error){toast(/likes_override|column|schema/i.test(r2.error.message||"")?"supabase-v39-likes.sql ကို Supabase မှာ အရင် Run ပါ":t("failed",r2.error.message));return}
   if(!r2.data||!r2.data.length){toast("မသိမ်းနိုင်ပါ – Admin ခွင့်ပြုချက် စစ်ပါ");return}
   nv=+r2.data[0].likes_override
  }
  d.lk=nv||0;d.lko=true;render();if(S.sel&&String(S.sel)===String(d.id))socRefBar();toast("✔ Likes → "+fmt(d.lk))},
 sethot:async function(){var d=find(S.sel);if(!d)return;
  var r=await SB.from("dramas").update({is_hot:!d.hot}).eq("id",d.id);
  if(r.error){toast(/is_hot|column|schema/i.test(r.error.message||"")?t("ext_need_sql"):t("failed",r.error.message));return}
  await loadDr();sheet();render();toast(t("hot_set"))},
 setprice:async function(){var d=find(S.sel);if(!d)return;var pr=Math.max(0,parseInt($("#pp").value,10)||0),fr=Math.max(0,parseInt($("#pf").value,10)||0);
  var r=await SB.from("dramas").update({price:pr,free_eps:fr}).eq("id",d.id);if(r.error){toast(t("price_fail",r.error.message));return}
  await loadDr();sheet();toast(pr<=0?t("all_free_set"):t("price_set",pr))},
 delep:async function(){var d=find(S.sel),n=S.ep;if(!d||!n||!d.vids[n]||!confirm(t("del_ep_q",n)))return;
  var p=await oldPath(d,n);var r=await SB.from("episodes").delete().eq("drama_id",d.id).eq("n",n);if(r.error){toast(t("del_fail",r.error.message));return}
  await rmFiles([p]);delete d.vids[n];delete VC[vkey(d,n)];sheet();if(S.dash)await loadAdmin();toast(t("vid_deleted"))},
 deldramaid:function(v){S.sel=v;ACT.deldrama()},
 reload:function(){location.reload()},
 logout:async function(){S.pset=false;S.rw=false;S.dash=false;S.creatorDash=false;await SB.auth.signOut();S.tab="home";render()},
 checkin:async function(){
  if(!SB||!S.me){toast(t("need_login"));S.tab="me";render();return}
  var r=await SB.rpc("checkin");
  if(r.error){toast(/already/i.test(r.error.message||"")?t("checkin_done"):t("failed",r.error.message));return}
  S.me.coins=r.data.coins;S.me.streak=r.data.streak;S.me.last_checkin=today();toast(t("coin_gain",r.data.gain));render()},
 adddrama:async function(v,btn){
  var ti=$("#nt").value.trim();if(!ti){toast(t("need_title"));return}
  var cu=($("#nc").value||"").trim(),vu=($("#nv").value||"").trim();
  if(cu&&!okUrl(cu)){toast(t("bad_url"));return}
  if(vu&&!okUrl(vu)){toast(t("bad_url"));return}
  var P=[["#3a2a5a","#c06a8a"],["#1f3a4a","#c97b5a"],["#5a2a2a","#e0b15a"],["#14262a","#5aa89a"],["#35224f","#9a7ad0"]],p=P[Math.floor(Math.random()*P.length)];
  var fr=$("#nf").value.trim(),eps=Math.max(1,Math.min(200,parseInt($("#ne").value,10)||20)),free=fr===""?10:Math.max(0,parseInt(fr,10)||0),allf=!!($("#nall")||{}).checked;
  /* v29: Lock ချထားသမျှ အပိုင်းအားလုံး ပုံသေ 30 Coin – အားလုံးအခမဲ့ ရွေး / အခမဲ့အပိုင်းရေ > စုစုပေါင်း ဆိုရင် Lock မချ (price=0) */
  var row={title:ti,genre:$("#ng").value.trim()||t("drama_default"),eps:eps,color_a:p[0],color_b:p[1],price:(allf||free>eps)?0:FIXED_PRICE,free_eps:free};
  var desc=(($("#nd")||{}).value||"").trim().slice(0,1000),hot=!!($("#nhot")||{}).checked;
  if(desc&&!S.noExt)row.description=desc;
  if(hot&&!S.noExt)row.is_hot=true;
  if(cu)row.cover_path=cu;
  if(btn)btn.disabled=true;
  try{
   setSt("ust2",t("adding"));
   var r=await insDrama(row);
   if(r.error){setSt("ust2","");fail(t("add_fail",r.error.message));return}
   var dropped=!!r.dropped||((desc||hot)&&S.noExt);
   var id=r.data.id;
   if(vu){
    var e2=await saveEpisode(id,1,vu);
    if(e2.error)toast(t("vid1_fail",e2.error.message))}
   await loadDr();await loadAdmin();
   /* ထည့်ပြီးတာနဲ့ ဇာတ်လမ်းကို ဖွင့်ပြီး အပိုင်းဗီဒီယိုလင့်ခ် ထည့်ဖို့ အဆင်သင့်ပေးမယ် */
   var nd=find(id);S.sel=String(id);S.ep=(nd&&nd.vids[1]&&nd.eps>1)?2:1;
   S.at="list";render();sheet();toast(dropped?t("ext_need_sql"):t("drama_added"))
  }catch(e){fail(e&&e.message||e)}
  finally{if(btn)btn.disabled=false;var st=$("#ust2");if(st&&!$("#sheet").classList.contains("open"))st.innerHTML=""}},
 deldrama:async function(){
  var d=find(S.sel);if(!d||!confirm(t("del_dr_q",d.t)))return;
  var paths=await Promise.all(Object.keys(d.vids).map(function(k){return oldPath(d,k)}));paths=paths.filter(Boolean);if(d.cp)paths.push(d.cp);
  var r=await SB.from("dramas").delete().eq("id",d.id);
  if(r.error){toast(t("del_fail",r.error.message));return}
  await rmFiles(paths);
  closeSheet();await loadDr();if(S.dash)await loadAdmin();render();toast(t("deleted"))}
};
/* ===== v44: Login ဝင်ပြီးမှ Video ကြည့်နိုင်သော စနစ် (Login Gate Modal) =====
   - Login မဝင်ရသေးဘဲ ဇာတ်လမ်းကို နှိပ်ရင် Player မဖွင့်ဘဲ Login/Register Modal ပေါ်မယ်
   - Login/Register ပြီးတာနဲ့ ခုနှိပ်ခဲ့တဲ့ ဇာတ်လမ်းကို အလိုအလျောက် ဖွင့်မယ် (Google ဆိုရင် redirect ပြီးပြန်လာတဲ့အခါ ဆက်ဖွင့်) */
function readyClear(){try{sessionStorage.removeItem("zready")}catch(e){}}
function openDrama(v){readyClear();S.sel=v;S.ep=0;S.fs=false;S.rsm=null;S.fsReq=!S.dash&&!S.creatorDash;sheet();autoStart();S.fsReq=false}
function needGate(v){
 if(!SB||S.me)return false;
 S.pend=String(v);S.pendTap=true;
 /* Session ပြန်စစ်နေတုန်းဆိုရင် authSettled() ပြီးမှ Modal / Player ဆုံးဖြတ်မယ် (Login ဝင်ပြီးသားကို Modal မပြမိစေရန်) */
 if(S.authDone)gateOpen();
 return true}
function authSettled(){
 S.authDone=true;
 if(S.me){tryPend();restoreReady();return}
 if(S.pend){
  if(S.pendTap)gateOpen();
  else{S.pend=null;try{sessionStorage.removeItem("zpend")}catch(e){}}}}
function tryPend(){
 var id=S.pend;if(!id||!S.me||!S.live)return;
 var d=find(id);S.pend=null;S.pendTap=false;
 try{sessionStorage.removeItem("zpend")}catch(e){}
 if(gateIsOpen())gateHide();
 /* Login ပြီးရင် auto-play မလုပ်ဘဲ "အသင့်" Screen ပဲ ပြမယ် – ▶ ထပ်နှိပ်မှ စဖွင့်မယ် */
 if(d)showReady(String(d.id))}
function showReady(id){
 var d=find(id);if(!d)return;
 S.sel=String(d.id);S.ep=0;S.fs=false;S.fsReq=false;S.rsm=null;
 try{sessionStorage.setItem("zready",String(d.id))}catch(e){}
 sheet();
 var pl=$("#pl");if(!pl)return;
 var w=wGet(d.id),sub=(w&&w.n>1&&w.n<=d.eps)?'<div class="rdys">'+esc(t("rdy_resume",w.n))+"</div>":"";
 pl.innerHTML='<div class="rdyb" data-a="readyplay" role="button" tabindex="0"><span>▶</span><b>'+esc(t("rdy_tap"))+"</b>"+sub+"</div>"}
/* reload / redirect ဖြစ်သွားလည်း အသင့် Screen ပြန်ပေါ်စေရန် */
function restoreReady(){
 var id=null;try{id=sessionStorage.getItem("zready")}catch(e){}
 if(!id||!S.me||!S.live||S.pend||sheetOpen())return;
 if(find(id))showReady(id);else readyClear()}

function gateIsOpen(){var e=document.getElementById("lgm");return!!(e&&e.classList.contains("open"))}
function gateHide(){var e=document.getElementById("lgm");if(e){e.className="lgm";e.innerHTML=""}}
function gateHtml(){
 var reg=S.gmode==="reg",d=S.pend&&find(S.pend);
 return'<div class="lgmb"><button class="lgmx" type="button" data-a="gtclose" aria-label="'+esc(t("close"))+'">'+ICO.x+"</button>"
  +'<h3 class="lgmt">'+esc(t("gt_title"))+"</h3>"+(d?'<p class="lgms">▶ '+esc(d.t)+"</p>":"")+'<p class="lgmn">'+esc(t("gt_sub"))+"</p>"
  +(reg?'<input class="in" id="gn" placeholder="'+esc(t("name_ph"))+'" autocomplete="name">':"")
  +'<input class="in" id="ge" type="email" placeholder="Email" autocomplete="email"><input class="in" id="gp" type="password" placeholder="'+esc(t("pw_ph"))+'" autocomplete="'+(reg?"new-password":"current-password")+'">'
  +'<button class="btn" data-a="gtauth">'+t(reg?"reg_btn":"login_btn")+"</button>"
  +(reg?"":'<button class="link" style="padding-top:0" data-a="gtforgot">'+t("forgot_link")+"</button>")
  +'<div class="or">'+t("or")+'</div><button class="gbtn" data-a="gtgoogle">'+GSVG+t("google")+'</button><button class="link" data-a="gtmode">'+t(reg?"to_login":"to_reg")+"</button></div>"}
function gateOpen(){
 var e=document.getElementById("lgm");
 if(!e){e=document.createElement("div");e.id="lgm";e.className="lgm";e.setAttribute("role","dialog");e.setAttribute("aria-modal","true");e.setAttribute("data-a","gtshade");document.body.appendChild(e)}
 e.innerHTML=gateHtml();e.className="lgm open";navSync()}
async function authCore(em,pw,reg,name){
 var ses=null;
 if(reg){
  var r=await SB.auth.signUp({email:em,password:pw,options:{data:{name:name||""}}});
  if(r.error){fail(r.error.message);return null}
  ses=r.data&&r.data.session;
  /* session မပြန်လာရင် ချက်ချင်း signIn ဆက်ခေါ်မယ် */
  if(!ses){var r2=await SB.auth.signInWithPassword({email:em,password:pw});if(r2.error){fail(r2.error.message);return null}ses=r2.data&&r2.data.session}
 }else{
  var r3=await SB.auth.signInWithPassword({email:em,password:pw});
  if(r3.error){fail(r3.error.message);return null}
  ses=r3.data&&r3.data.session}
 if(!ses){fail(t("no_session"));return null}
 return ses}
ACT.readyplay=function(){if(!S.sel)return;openDrama(String(S.sel))};
ACT.gtclose=function(){S.pend=null;S.pendTap=false;try{sessionStorage.removeItem("zpend")}catch(e){}gateHide();navSync()};
ACT.gtshade=function(v,el,e){if(e&&e.target===el)ACT.gtclose()};
ACT.gtmode=function(){
 var em=(($("#ge")||{}).value||""),e=document.getElementById("lgm");if(!e)return;
 S.gmode=S.gmode==="reg"?"login":"reg";e.innerHTML=gateHtml();var i=$("#ge");if(i)i.value=em};
ACT.gtauth=async function(){
 if(!SB){fail(t("backend_no"));return}
 var reg=S.gmode==="reg",em=(($("#ge")||{}).value||"").trim().toLowerCase(),pw=($("#gp")||{}).value||"",nm=reg?((($("#gn")||{}).value)||"").trim():"";
 if(!em||pw.length<6){toast(t("email_pw_req"));return}
 var btn=document.querySelector('[data-a="gtauth"]');if(btn)btn.disabled=true;
 try{
  var ses=await authCore(em,pw,reg,nm);if(!ses)return;
  clrErr();gateHide();navSync();
  await setUser(ses); /* setUser အဆုံးမှာ tryPend() က ခုနှိပ်ခဲ့တဲ့ ဇာတ်လမ်းကို ဖွင့်ပေးမယ် */
  toast(reg?t("reg_ok"):t("login_ok"));
 }catch(e){fail(e&&e.message||e)}
 finally{var bt=document.querySelector('[data-a="gtauth"]');if(bt)bt.disabled=false}};
ACT.gtgoogle=async function(){
 if(!SB){toast(t("backend_no"));return}
 try{sessionStorage.setItem("zpend",S.pend||"")}catch(e){}
 var r=await SB.auth.signInWithOAuth({provider:"google",options:{redirectTo:mailRedirect(),queryParams:{prompt:"select_account"}}});
 if(r.error){try{sessionStorage.removeItem("zpend")}catch(e){}fail(r.error.message)}};
ACT.gtforgot=function(){
 var em=(($("#ge")||{}).value||"").trim().toLowerCase();
 gateHide();S.tab="me";S.mode="forgot";S.fp={step:1,email:em,next:0};clrErr();render();navSync();window.scrollTo(0,0)};
document.addEventListener("keydown",function(e){
 var id=e.target&&e.target.id;
 if(e.key==="Enter"&&(id==="ge"||id==="gp"||id==="gn")){e.preventDefault();ACT.gtauth()}});
/* ===== v44: နေ့စဉ် ကျပ် ၂၀၀ – Claim / ဖုန်းဘေ ထုတ်ယူ ===== */
ACT.kyreload=function(){S.kw=null;S.kwBusy=false;render()};
ACT.kyop=function(v){
 if(!S.kw)return;S.kw.op=v;
 Array.prototype.forEach.call(document.querySelectorAll(".kyop"),function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)})};
ACT.kyclaim=async function(v,btn){
 var k=S.kw;if(!SB||!S.me){toast(t("need_login"));return}
 if(!k||!k.can||k.busy)return;
 k.busy=true;if(btn)btn.disabled=true;
 try{
  var r=await SB.rpc("kyat_claim");
  if(r.error){var m=r.error.message||"";if(/already/i.test(m)){k.can=false;toast(t("ky_done"))}else toast(kyErr(m));return}
  var x=r.data||{};k.balance=+x.balance||k.balance+KY.DAY;k.can=false;toast(t("ky_gain",+x.gain||KY.DAY));
 }catch(e){toast(kyErr(e&&e.message||e))}
 finally{k.busy=false;render()}};
ACT.kywd=async function(v,btn){
 var k=S.kw;if(!SB||!S.me||!k||k.busy||k.balance<KY.GOAL)return;
 var raw=(($("#kwph")||{}).value)||k.phone||"";k.phone=raw;
 if(!k.op){toast(t("ky_need_op"));return}
 var ph=kyPhone(raw);if(!ph){toast(t("ky_bad_phone"));return}
 if(!confirm(t("ky_wd_q",k.op,ph,kk(KY.GOAL))))return;
 k.busy=true;if(btn)btn.disabled=true;
 try{
  var r=await SB.rpc("kyat_withdraw",{p_operator:k.op,p_phone:ph});
  if(r.error){k.busy=false;toast(kyErr(r.error.message));render();return}
  k.phone="";toast(t("ky_wd_ok"));
 }catch(e){k.busy=false;toast(kyErr(e&&e.message||e));render();return}
 finally{k.busy=false}
 S.kwBusy=false;await kwLoad();render()};
/* ---------- v13: နောက်သို့ (Back) + Android Back = Browser History စနစ် ----------
   Layer (အဆင့်) ကို UI အခြေအနေကနေ တွက်တယ်:  Home(0) < Tab တစ်ခု(1) < Dashboard/Forgot(2) < Popup/Modal(3)
   Layer တိုးရင် history.pushState၊ Back နှိပ်ရင် (popstate) အပေါ်ဆုံး layer ကို ပိတ်၊ Home မှာမှ App ထွက် */
function sheetOpen(){var e=$("#sheet");return!!(e&&e.classList.contains("open"))}
function subLayer(){
 if(S.tab!=="me"||!SB)return null;
 if(S.recov)return"recov";
 if(!S.me)return S.mode==="forgot"?"forgot":null;
 if(S.dash&&S.me.is_admin)return"dash";
 if(S.creatorDash&&(S.me.is_vip||S.me.is_creator))return"creator";
 if(S.rw)return"rw";
 if(S.pset)return"pset";
 return null}
function depth(){return(S.tab!=="home"?1:0)+(subLayer()?1:0)+(sheetOpen()?1:0)+(ucmIsOpen()?1:0)+(gateIsOpen()?1:0)+(S.chat?1:0)+(imgOpenQ()?1:0)}
function closeTop(){
 if(imgOpenQ()){imgShut();return}
 if(ucmIsOpen()){ucmClose();return}
 if(gateIsOpen()){ACT.gtclose();return}
 if(S.chat){chatClose();return}
 if(sheetOpen()){closeSheet();return}
 var l=subLayer();
 if(l==="recov")S.recov=false;
 else if(l==="forgot"){S.mode="login";S.fp=null;clrErr()}
 else if(l==="dash")S.dash=false;
 else if(l==="creator")S.creatorDash=false;
 else if(l==="rw")S.rw=false;
 else if(l==="pset")S.pset=false;
 else if(S.tab!=="home")S.tab="home";
 else return;
 render();window.scrollTo(0,0)}
function navSync(){
 if(NAV.nb){NAV.nr=1;return}
 var D=depth(),H=NAV.hd;
 try{
  if(D>H){for(var i=H+1;i<=D;i++)history.pushState({zl:i},"");NAV.hd=D}
  else if(D<H){NAV.nb=1;NAV.hd=D;history.go(D-H);
   setTimeout(function(){if(NAV.nb){NAV.nb=0;if(NAV.nr){NAV.nr=0;navSync()}}},700)}
 }catch(e){NAV.nb=0}}
window.addEventListener("popstate",function(e){
 if(NAV.nb){NAV.nb=0;if(NAV.nr){NAV.nr=0;navSync()}return}
 var z=(e.state&&e.state.zl)||0;NAV.hd=z;
 var g=6;while(depth()>NAV.hd&&g-->0)closeTop();
 render()});
/* ===== v22: Full-screen gestures – tap = Play/Pause, double tap = ❤️ + Like, swipe up/down = next/prev EP, bar = seek ===== */
var FG={x:0,y:0,t:0,on:false,lt:0,lx:0,ly:0,lh:0,tm:0,seek:false};
function fsVid(){return document.querySelector("#pl video")}
function fsToggle(){var v=fsVid();if(!v)return;if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()}
function fsHeart(x,y){
 var w=$("#sheet .pwrap");if(!w)return;
 var r=w.getBoundingClientRect(),h=document.createElement("span");
 h.className="fsheart";h.textContent="❤️";h.style.left=(x-r.left)+"px";h.style.top=(y-r.top)+"px";h.style.setProperty("--r",(Math.random()*40-20).toFixed(0)+"deg");
 w.appendChild(h);setTimeout(function(){if(h.parentNode)h.parentNode.removeChild(h)},900);
 if(S.me&&S.soc&&!S.soc.liked&&socOn())ACT.like()}
function fsStep(dir){
 var d=find(S.sel);if(!d||!S.fs)return;
 var n=S.ep+dir;
 if(n<1){toast(t("fs_first"));return}
 if(n>d.eps){toast(t("fs_last"));return}
 S.fsDir=dir;if(locked(d,n))S.fsReq=true;playEp(n)}
function fsSeek(e){
 var v=fsVid(),b=document.getElementById("fsbar");
 if(!v||!b||!isFinite(v.duration)||!v.duration)return;
 var r=b.getBoundingClientRect();
 v.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*v.duration}
function isCls(e,c){var n=e.target;return!!(n&&n.classList&&n.classList.contains(c))}
document.addEventListener("pointerdown",function(e){
 var bar=e.target.closest&&e.target.closest(".fsbar");
 if(bar&&S.fs){FG.seek=true;try{bar.setPointerCapture(e.pointerId)}catch(_){}fsSeek(e);return}
 if(!S.fs||!isCls(e,"fsgest"))return;
 FG.on=true;FG.x=e.clientX;FG.y=e.clientY;FG.t=Date.now();
 try{e.target.setPointerCapture(e.pointerId)}catch(_){}});
document.addEventListener("pointermove",function(e){if(FG.seek)fsSeek(e)});
document.addEventListener("pointercancel",function(){FG.on=false;FG.seek=false});
document.addEventListener("pointerup",function(e){
 if(FG.seek){FG.seek=false;return}
 if(!FG.on)return;FG.on=false;
 var dx=e.clientX-FG.x,dy=e.clientY-FG.y,now=Date.now();
 if(Math.abs(dy)>56&&Math.abs(dy)>Math.abs(dx)*1.4){clearTimeout(FG.tm);FG.lt=0;fsStep(dy<0?1:-1);return}
 if(Math.abs(dx)>14||Math.abs(dy)>14||now-FG.t>450)return;
 var dbl=FG.lt&&now-FG.lt<300&&Math.hypot(e.clientX-FG.lx,e.clientY-FG.ly)<70;
 if(dbl||now-FG.lh<350){clearTimeout(FG.tm);FG.lt=0;FG.lh=now;fsHeart(e.clientX,e.clientY);return}
 FG.lt=now;FG.lx=e.clientX;FG.ly=e.clientY;
 clearTimeout(FG.tm);FG.tm=setTimeout(function(){FG.lt=0;fsToggle()},280)});
ACT.atab=function(v){S.at=v;["add","list","vip","users"].forEach(function(k){var e=document.getElementById("at_"+k);if(e)e.hidden=(k!==v)});var b=document.querySelectorAll("#atabs .chip");for(var i=0;i<b.length;i++){var on=b[i].getAttribute("data-v")===v;b[i].className="chip"+(on?" on":"")}var tb=document.getElementById("atabs");if(tb&&tb.getBoundingClientRect().top<0)tb.scrollIntoView()};
ACT.chatwith=function(v){var p=S.peers[v];if(!p){toast(t("ch_nores"));return}chatStart(p)};
ACT.chatback=function(){chatClose()};
ACT.chatsend=function(v,el){chatSend(el)};
ACT.chatimgx=function(){var c=S.chat;if(!c||!c.pend)return;try{URL.revokeObjectURL(c.pend.url)}catch(e){}c.pend=null;chatPendRef()};
function imgOpenQ(){var e=$("#imgv");return!!(e&&e.className.indexOf("open")>-1)}
function imgShut(){var e=$("#imgv");if(e){e.className="imgv";e.innerHTML=""}}
ACT.imgopen=function(v){var e=$("#imgv");if(!e||!v)return;e.innerHTML='<img src="'+esc(v)+'" alt=""><button class="imgsv" data-a="imgsave" data-v="'+esc(v)+'">'+ICO.dl+"<span>"+esc(t("ch_save"))+'</span></button><button class="imgx" data-a="imgclose" aria-label="'+esc(t("ch_close"))+'">'+ICO.x+"</button>";e.className="imgv open";navSync()};
ACT.imgclose=function(){imgShut();navSync()};
/* v43: ချတ်ထဲက ဓာတ်ပုံကို ဖုန်းထဲ Save – iOS: Share sheet (Save Image) · တခြား: Download */
async function imgSave(u){
 var name="shwezat_"+Date.now()+".jpg",ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 try{
  var r=await fetch(u,{mode:"cors"});if(!r.ok)throw new Error("http");
  var b=await r.blob(),ty=b.type||"image/jpeg";
  name="shwezat_"+Date.now()+"."+(ty.split("/")[1]||"jpg").replace("jpeg","jpg").replace(/[^a-z0-9]/gi,"");
  var f=null;try{f=new File([b],name,{type:ty})}catch(e){}
  if(ios&&f&&navigator.canShare&&navigator.canShare({files:[f]})){
   try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==="AbortError")return;throw e}}
  var a=document.createElement("a"),bu=URL.createObjectURL(b);
  a.href=bu;a.download=name;a.style.display="none";document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(bu)},6000);
  toast(t("ch_saved"));
 }catch(e){toast(t("ch_save_fail"))}}
ACT.imgsave=function(v,el){if(!v||!el)return;el.disabled=true;imgSave(v).then(function(){el.disabled=false},function(){el.disabled=false})};
document.addEventListener("input",function(e){
 var id=e.target&&e.target.id;
 if(id==="cq"){var v=e.target.value;clearTimeout(CHT);CHT=setTimeout(function(){chatSearch(v)},350)}
 else if(id==="chin"){e.target.style.height="auto";e.target.style.height=Math.min(e.target.scrollHeight,120)+"px";chatSendState()}});
ACT.ucmok=function(){ucmYes()};
ACT.ucmno=function(){ucmClose()};
ACT.ucmshade=function(v,el,e){if(e.target===el)ucmClose()};
ACT.hgo=function(v){if(HC.go)HC.go(+v)};
/* v38: Admin ဝင်ရန် – Logo ကို ၂ စက္ကန့်အတွင်း ၅ ချက်ဆက်နှိပ် → Password မေးမယ် (အကြိမ်ထပ်နှိပ်ရင် Admin mode ပိတ်ဖို့မေးမယ်) */
(function(){var n=0,tm=0;try{S.vpw=sessionStorage.getItem("vpw")||null}catch(e){}
 document.addEventListener("click",async function(e){var lg=e.target.closest("#hlogo");if(!lg)return;n++;clearTimeout(tm);tm=setTimeout(function(){n=0},2000);
  if(n<5)return;n=0;
  if(S.vpw){if(confirm("Admin mode ကို ပိတ်မလား?")){S.vpw=null;try{sessionStorage.removeItem("vpw")}catch(_){}render();toast("Admin mode ပိတ်ပြီး")}return}
  if(!SB){toast("Server မချိတ်ရသေးပါ");return}
  var pw=prompt("Admin Password ရိုက်ထည့်ပါ");if(!pw)return;
  var r=await SB.rpc("admin_check_pass",{p_pass:pw});
  if(r.error){toast(/admin_check_pass|function|schema/i.test(r.error.message||"")?"supabase-v38-views.sql ကို Supabase မှာ အရင် Run ပါ":t("failed",r.error.message));return}
  if(r.data!==true){toast("Password မှားနေပါတယ်");return}
  S.vpw=pw;try{sessionStorage.setItem("vpw",pw)}catch(_){}render();toast("🔧 Admin mode ON – ✎ ကိုနှိပ်ပြီး Views ပြင်ပါ")})})();
document.addEventListener("click",function(e){var el=e.target.closest("[data-a]");if(!el||el.disabled)return;var f=ACT[el.getAttribute("data-a")];if(f)f(el.getAttribute("data-v"),el,e)});
document.addEventListener("input",function(e){if(e.target.id==="q"){S.q=e.target.value;grid()}else if(e.target.id==="us")refUl();else if(e.target.id==="nc"||e.target.id==="crcover")covPrev(e.target.id,e.target.value);else if(e.target.id==="kwph"&&S.kw)S.kw.phone=e.target.value});
document.addEventListener("change",async function(e){
 var el=e.target,c=el.getAttribute&&el.getAttribute("data-c");if(!c)return;
 var f=el.files&&el.files[0];
 if(c==="admep"){ACT.admep(el.value);return}
 if(c==="pick"){el.value="";if(f)pickUp(f,el.getAttribute("data-t"),el.getAttribute("data-k"));return}
 if(c==="avatar"){el.value="";if(f)setAvatar(f);return}
  if(c==="chatimg"){el.value="";if(f)chatPick(f);return}
 if(c==="creatorCover"||c==="creatorVideo"||c==="creatorEpisodeVideo"){if(f){if(c==="creatorCover")S.creatorFiles.cover=f;else if(c==="creatorVideo")S.creatorFiles.video=f;else S.creatorFiles.episode=f;toast("ဖိုင်ရွေးပြီးပါပြီ")}return}
 var d=find(S.sel);el.value="";if(!f||!d)return;
 if(c==="up"){
  if(!S.ep){toast(t("pick_ep_first"));return}
  if(f.type&&f.type.indexOf("video")!==0){toast(t("only_video"));return}
  if(f.size>MAXMB*1048576){toast(t("too_big",MAXMB,Math.round(f.size/1048576)));return}
  var n=S.ep,old=await oldPath(d,n),path="videos/"+d.id+"/"+n+"-"+Date.now()+"."+vidExt(f);
  setSt("upst",t("uploading"),0);
  var u=await upl(path,f,function(p){setSt("upst",t("uploading_s"),p)});
  if(u.error){setSt("upst","");toast(t("up_fail",u.error.message));return}
  var r=await saveEpisode(d.id,n,path);
  if(r.error){toast(t("save_fail",r.error.message));return}
  if(old)await rmFiles([old]);
  d.vids[n]=path;delete VC[vkey(d,n)];toast(t("up_done"));playEp(n)}
 else if(c==="cover"){
  if(f.type&&f.type.indexOf("image")!==0){toast(t("only_img"));return}
  setSt("upst",t("cover_prep"));
  var blob=await shrink(f),cp="covers/"+d.id+"-"+Date.now()+".jpg",oldc=d.cp;
  var u2=await upl(cp,blob,function(p){setSt("upst",t("cover_up"),p)});
  if(u2.error){setSt("upst","");toast(t("up_fail",u2.error.message));return}
  var r2=await SB.from("dramas").update({cover_path:cp}).eq("id",d.id);
  if(r2.error){toast(t("save_fail",r2.error.message));return}
  if(oldc)await rmFiles([oldc]);
  var ep=S.ep;await loadDr();sheet();if(ep){S.ep=ep}toast(t("cover_changed"));render()}
});
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();S.inst=e;if(S.tab==="home"||S.tab==="me")render()});
window.addEventListener("appinstalled",function(){S.inst=null;toast(t("installed_ok"));render()});
function showErr(m){var b=$("#err");if(!b)return;b.style.display="block";b.textContent=m}
window.addEventListener("error",function(e){var m=e&&e.message||"";if(!m||/^Script error\.?$/i.test(m)||/ResizeObserver loop/i.test(m))return;showErr("Error: "+m)});
window.addEventListener("unhandledrejection",function(e){var rs=e&&e.reason,nm=rs&&rs.name,m=String(rs&&rs.message||rs||"");
 if(nm==="AbortError"||nm==="NotAllowedError"||/play\(\) request/i.test(m))return; /* ဗီဒီယို autoplay / episode ပြောင်းလိုက်လို့ ဖြစ်တဲ့ ပုံမှန်အမှား */
 showErr("Error: "+m)});
(async function boot(){
 document.documentElement.lang=S.lang;
 try{history.replaceState({zl:0},"")}catch(e){}
 try{
  if(C.SUPABASE_URL&&C.SUPABASE_KEY&&window.supabase){
   var k=C.SUPABASE_KEY;
   SB=mkClient(k);S.key=k;
  }
 }catch(e){}
 if(BOOT.qs.get("r")&&!BOOT.qs.get("code"))cleanUrl();
 try{var zp=sessionStorage.getItem("zpend");if(zp)S.pend=zp}catch(e){}
 render();
 loadDr().then(function(){render();deepOpen();tryPend();restoreReady()},function(){});
 initAuth().catch(function(e){showErr(t("auth_err",e&&e.message||e))}).then(function(){authSettled()});
})();
})();

// App Launch Splash Screen: Full-screen Splash ကို ၅ စက္ကန့်တိတိ (5000ms) ပြပြီးမှ ပင်မစာမျက်နှာသို့ Smooth ဝင်မည်
(function(){
  var SPLASH_MS=5000;            // ← ပြသချိန် (milliseconds)
  var splash=document.getElementById('splash-screen');
  if(!splash)return;
  var t0=window.__SPLASH_T0||Date.now();   // Splash စပေါ်ချိန်ကစပြီး တွက်မည် (index.html ထဲက script က သတ်မှတ်သည်)
  var closed=false;
  function closeSplash(){
    if(closed)return; closed=true;
    splash.classList.add('hide');                                  // Fade-out (.6s)
    setTimeout(function(){ if(splash.parentNode)splash.remove() },700);
  }
  setTimeout(closeSplash,Math.max(0,SPLASH_MS-(Date.now()-t0)));
})();
