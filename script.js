let tg=window.Telegram.WebApp;
tg.ready();
tg.expand();
tg.setHeaderColor('#000000')

const shareBtn=document.getElementById('shareBtn');
if (shareBtn){
    shareBtn.addEventListener('click', async()=>{
        const shareDate={
            title:'درگاه هوشمند کانون های فرهنگی دانشگاه جهرم',
            text:'دسترسی سریع به کانال های کانون فرهنگی',
            url:''
        }

    })
}
const conect=document.querySelector(".admin_btn");
if (conect){
    conect.addEventListener('click', ()=>{
        window.Telegram.WebApp.openTelegramLink('https://t.me/EyHoseini')

    })
}
if (navigator.share){
    try{
        await navigator.share(shareData)
    }catch(error){
        console.log('اشتراک گذاری لغو شد یا خطایی رخ داد')
    }
}else{
    try{
        await navigator.clipboard.writeText();
        alert('لینک با موفقیت کپی شد')
    }catch(error){
        alert('امکان کپی خودکار وجود ندارد.دستی کپی کنید')

    }
}
const kanoonData={
    'helal':{link:'https://t.me/helal1jums'},
    'hiva':{link:'https://t.me/Jums_Poem'},
    
    'hodhod':{link:'https://t.me/QuranEtrat_jums'},
    'saba':{link:'https://t.me/jumsca'},
    'mahor':{link:'https://t.me/jums_reyhaneh'},
    'shabahang':{link:'https://t.me/Gam_jums405'},
    'samar':{link:'https://t.me/JUMS_PFC'},
    'maham':{link:'https://t.me/barancharity_jums'},
    'karafarini':{link:'https://t.me/Jums_Kanoon'}


}
const allcard=document.querySelectorAll('.clubs-card')
allcard.forEach(card=>{
    card.addEventListener('click',()=>{
        if(window.Telegram && window.Telegram.WebApp){
            window.Telegram.WebApp.HapticFeedback.selectionChanged();
        }
        createSpark(e.pageX, e.pageY)
        const info=kanoonData[card.id];
        if(info){
            window.Telegram.WebApp.openTelegramLink(info.link);

        }else{
            console.log("این کارت هنوز تنظیم نشده است")
        }
    })
})
function createSpark(x,y){
    const spark=document.createElement('div');
    spark.className='spark';
    spark.style.left=`${x}px` ;
    spark.style.top=`${y}px` ;
    document.body.appendChild(spark);
    spark.addEventListener.apply('animationed',()=>{
        spark.remove();
    });
}