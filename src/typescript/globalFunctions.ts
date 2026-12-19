export class Utilities
{
    public static sleep = (milliseconds:number) => new Promise(resolve => setTimeout(resolve, milliseconds));

    public static async DocumentReady()
    {
        // check that the document is ready
        while (!document.getElementById("menu-div")) 
        {
            await Utilities.sleep(10)
        }
    }
}

export function toggleMenu()
{
    var menu = document.getElementById("menu")
    var menuOff = document.getElementById("menu-off")

    if (menu && menuOff && menu.classList.contains("menu-closing"))
    {
        menu.classList.remove("menu-closing")
        menu.onanimationend = null
        menuOff.style.display = "block"
    }
    else if (menu && menuOff && menu.style.display === "block")
    {
        const closingMenu = menu
        menu.onanimationend = (event) =>
        {
            if (event.animationName === "menu-collapse")
            {
                closingMenu.style.display = "none"
                closingMenu.classList.remove("menu-closing")
            }
        }
        menu.classList.add("menu-closing")
        menuOff.style.display = "none"
    }
    else if (menu && menuOff)
    {
        menu.style.display = "block"
        menuOff.style.display = "block"
    }
}

export async function renderMenu()
{
    await Utilities.DocumentReady()

    var path = window.location.pathname

    var home       = ""
    var cities     = ""
    var kc         = ""
    var other      = ""
    var days       = ""
    var ministries = ""
    var water      = ""
    var foodpantry = ""
    var contact    = ""
    
    var hrefPrefix = ""
    if (path.includes("cities.html"))
    {
        cities = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("kc.html"))
    {
        kc = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("other.html"))
    {
        other = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("ministries.html"))
    {
        ministries = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("water-evangelism.html"))
    {
        water = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("food-pantry.html"))
    {
        foodpantry = "button-inactive"
        hrefPrefix = "../"
    }
    else if (path.includes("40days.html"))
    {
        days = "button-inactive"
    }
    else if (path.includes("contact.html"))
    {
        contact = "button-inactive"
    }
    else if (path.includes("index.html"))
    {
        home = "button-inactive"
    }

    var menudiv = document.getElementById("menu-div")
    if (menudiv != null)
    {
        menudiv.innerHTML = "<div id=\"menu-icon\" href=\"javascript:void(0);\" onclick=\"toggleMenu()\">\
                                 <i class=\"fa fa-bars\"></i>\
                                 <div id=\"menu-off\"></div>\
                             </div>\
                             <div id=\"menu\">\
                                 <button class=\"button-top " + home + "\" onclick=\"location.href='" + hrefPrefix + "index.html'\">\
                                     Home\
                                 </button>\
                                 <button class=\"" + cities + "\" onclick=\"location.href='" + hrefPrefix + "cities/cities.html'\">\
                                     Volunteer Info\
                                 </button>\
                                 <button class=\"button-tabbed " + kc + "\" onclick=\"location.href='" + hrefPrefix + "cities/kc.html'\">\
                                     Kansas City\
                                 </button>\
                                 <button class=\"button-tabbed " + other + "\" onclick=\"location.href='" + hrefPrefix + "cities/other.html'\">\
                                     Other\
                                 </button>\
                                 <button class=\"" + days + "\" onclick=\"location.href='" + hrefPrefix + "40days.html'\">\
                                     40 Days of Prayer\
                                 </button>\
                                 <button class=\"" + ministries + "\" onclick=\"location.href='" + hrefPrefix + "ministries/ministries.html'\">\
                                     Ministries\
                                 </button>\
                                 <button class=\"button-tabbed " + water + "\" onclick=\"location.href='" + hrefPrefix + "ministries/water-evangelism.html'\">\
                                     Water Evangelism\
                                 </button>\
                                 <button class=\"button-tabbed " + foodpantry + "\" onclick=\"location.href='" + hrefPrefix + "ministries/food-pantry.html'\">\
                                     Food Pantry\
                                 </button>\
                                 <button class=\"button-bottom " + contact + "\" onclick=\"location.href='" + hrefPrefix + "contact.html'\">\
                                     Contact\
                                 </button>\
                             </div>"
    }
}
renderMenu()

async function initWaveCanvas()
{
    await Utilities.DocumentReady();

    var elements : HTMLCanvasElement[] = Array.from(document.getElementsByClassName("wave-canvas") as HTMLCollectionOf<HTMLCanvasElement>)

    for (var element of elements)
    {
        var context = element?.getContext("2d")
        if (!element || !context)
        {
            return
        }

        var height  = element.clientHeight
        var width   = element.clientWidth
        element.height = height
        element.width  = width

        context.fillStyle = "#89CEE7"

        context.beginPath()
        context.moveTo(0, height * 0.5)
        context.bezierCurveTo(width * 0.5, height * 0.25, 
                              width * 0.5, height * 0.75,
                              width,       height * 0.5)
        context.lineTo(width, height)
        context.lineTo(0, height)
        context.lineTo(0, height * 0.5)
        context.fill()
    }
}
initWaveCanvas()

// support chat
var _support : any = _support || { 'ui': {}, 'user': {} };

_support['account'] = '37857738-2260-11f1-86ed-7cd30aca5428';
_support['ui']['contactMode'] = 'mixed';
_support['ui']['enableKb'] = 'true';
_support['ui']['mailbox'] = '79257991';
_support['ui']['styles'] = {
    widgetColor: 'rgba(16, 162, 197, 1)',
    gradient: true,
};
_support['ui']['shoutboxFacesMode'] = '';
_support['ui']['widget'] = {
    allowBotProcessing: 'false',
    slug: 'water-evangelism-webchat',
    label: {
        text: 'Let us know if you have any questions! 😊',
        mode: "notification",
        delay: 3,
        duration: 30,
        primary: '',
        sound: true,
    },
    position: 'bottom-right'
};
_support['apps'] = {
    recentConversations: {},
    faq: {"enabled":true}
};