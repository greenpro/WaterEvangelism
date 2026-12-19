import type { Dictionary, Statistics } from "./typeDefs"

declare const Utilities: typeof import("./globalFunctions").Utilities

export class Events
{
    private distributions: Dictionary<Statistics> = {
        "total": { // May 15, 2026 - Oct 8, 2026 
            name:       "",
            icon:       "",
            bottles:    12696,
            total:      566,
            unique:     410,
            languages:  5,
        },
        "pathfinder": {
            name:       "Pathfinder Service Day 2026",
            icon:       "pathfinder.png",
            bottles:    100,
            total:      24, 
            unique:     24,
            languages:  1,
        },
        "art": {
            name:       "57th Annual Artist Alley, Chanute 2026",
            icon:       "art.png",
            bottles:    675,
            total:      11,
            unique:     5,
            languages:  1,
        },
        "fair": {
            name:       "Johnson County Fair 2026",
            icon:       "fair.png",
            bottles:    1921, 
            total:      70, 
            unique:     52, 
            languages:  2,
        },
        "soccer": {
            name:       "Soccer Tournament 2026",
            icon:       "soccer.png",
            bottles:    10000, 
            total:      407, 
            unique:     304, 
            languages:  5
        },
    }

    private distributionPopulate()
    {
        var container = document.getElementById("events")

        if (container == null)
        {
            return
        }

        for (let distributionKey in this.distributions)
        {
            if (distributionKey == "total")
            {
                continue
            }

            container.innerHTML += "<div class='flex-item section event'>\
                                        <div class='section-title'>\
                                            <div class='img-box'>\
                                                <img src='events/" + this.distributions[distributionKey].icon + "' class='event-icon'>\
                                            </div>\
                                            <br />" +
                                            this.distributions[distributionKey].name +
                                        "</div>\
                                        Number of bottles: <span id='" + distributionKey + "-bottles'>0</span><br />\
                                        Total scans: <span id='" + distributionKey + "-total'>0</span><br />\
                                        Unique scans: <span id='" + distributionKey + "-unique'>0</span><br />\
                                        languages: <span id='" + distributionKey + "-languages'>0</span><br />\
                                    </div>"
        }
    }

    private async updateItemNumber(elementId:string, total:number)
    {
        var element = document.getElementById(elementId)
    
        if (!element)
        {
            return
        }
    
        var time = 10
        var perSecond = 20
        var count = time * perSecond
        for (var i=0; i<=count; i++)
        {
            element.innerText = Math.floor(total*i/count).toString()
            await Utilities.sleep(1000/perSecond)
        }
        element.innerText = total.toString()
    }

    private async updateNumbers()
    {
        for (let distributionKey in this.distributions)
        {
            this.updateItemNumber(distributionKey + "-bottles",   this.distributions[distributionKey].bottles)
            this.updateItemNumber(distributionKey + "-total",     this.distributions[distributionKey].total)
            this.updateItemNumber(distributionKey + "-unique",    this.distributions[distributionKey].unique)
            this.updateItemNumber(distributionKey + "-languages", this.distributions[distributionKey].languages)
        }
    }

    public async runPopulate()
    {
        await Utilities.DocumentReady()

        this.distributionPopulate()
        this.updateNumbers()
    }
}

var events: Events = new Events()
events.runPopulate()