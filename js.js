var weather = prompt(`
  Select Weather:
  1- Winter
  2- Summer
  3- Autumn
  4- Spring
  `).toLowerCase();
if (weather === "winter") {
  document.writeln(`

    <section class="f-page" style=" background-image: url(./images/winter.jpg);">
        <div class="text">

            <h1 class="head">
                <span class="typing">Welcome To Winter❄️</span>
            </h1>
            <div class="card">
                <img src="./images/wintergif.gif" class="card-img-top" alt="...">
                <div class="card-body">

                    <p class="card-text">Winter is the coldest season of the year with snowy days and cozy nights.
                        <a href="#scroll" class="btn">More About Winter<span> <i
                                    class="fa-solid fa-angle-down"></i></span></a>
                </div>
            </div>
            <div class="card mb-3" style="max-width: 540px;">
    <div class="row g-0">
     
        <div class="col-md-4" style="display: flex; align-items: center;">
            <img src="./images/wintergif.gif" class="img-fluid" alt="Winter" style="height: 300px;">
        </div>

       
        <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
            <div class="card-body">
                <h3 class="card-title">❄️ Winter Months</h3>
                <ul class="card-text" style="list-style: none; padding-left: 0;">
                    <li>December</li>
                    <li>January</li>
                    <li>February</li>
                </ul>
            </div>
        </div>
    </div>
</div>

            <div class="card mb-3" style="max-width: 540px;" id="scroll">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/winclo-removebg-preview.png" class="img-fluid " alt="..."
                            style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">What We Wear in Winter</h3>
                            <ul class="card-text" style="list-style: none;">
                                <li> Jackets & Coats</li>
                                <li> Scarves & Gloves</li>
                                <li> Woolen Caps</li>
                                <li> Warm Boots</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/win.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Winter Foods</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Hot Chocolate</li>
                                <li> Soups</li>
                                <li> Coffee</li>
                                <li> Warm Desserts</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/win-ac.png" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Winter Activities</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Building a Snowman</li>
                                <li> Ice Skating</li>
                                <li> Skiing & Snowboarding</li>
                                <li> Winter Festivals</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>


            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/wintergif.gif" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Fun Winter Facts</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Snowflakes always have 6 sides.</li>
                                <li> Winter has the longest night of the year.</li>
                                <li> Antarctica is the coldest place on Earth.</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
    `);
} else if (weather === "summer") {
  document.writeln(`<section class="f-page s-page" style="background-image: url(./images/sun.avif);">
        <div class="text">

            <h1 class="head">
                <span class="typing">Welcome To summers☀️</span>
            </h1>
            <div class="card">
                <img src="./images/summergif.gif" class="card-img-top" alt="...">
                <div class="card-body">

                    <p class="card-text">Summer is a bright season of hot days, sunny beaches, and fun outdoor
                        adventures..
                        <a href="#scroll" class="btn">More About Summers<span> <i
                                    class="fa-solid fa-angle-down"></i></span></a>
                </div>
            </div>
            <div class="card mb-3" style="max-width: 540px;">
    <div class="row g-0">
        <div class="col-md-4" style="display: flex; align-items: center;">
            <img src="./images/summergif.gif" class="img-fluid" alt="Summer" style="height: 300px;">
        </div>
        <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
            <div class="card-body">
                <h3 class="card-title">☀️ Summer Months</h3>
                <ul class="card-text" style="list-style: none; padding-left: 0;">
                    <li>June</li>
                    <li>July</li>
                    <li>August</li>
                </ul>
            </div>
        </div>
    </div>
</div>

            <div class="card mb-3" style="max-width: 540px;" id="scroll">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/sum-clo.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">What We Wear in Summers</h3>
                            <ul class="card-text" style="list-style: none;">
                                <li> Shorts, Tank Tops</li>
                                <li> Sandals, flip-flops</li>
                                <li>Sunglasses, Hats</li>
                                <li> Swimsuits</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/sum-food.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Summers Foods</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Ice cream, popsicles</li>
                                <li> Fresh fruit bowls</li>
                                <li> Barbecue / grilled foods</li>
                                <li> Cold drinks, lemonade</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/sum-ac.png" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Summers Activities</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Beach volleyball / swimming</li>
                                <li> Hiking / camping</li>
                                <li> Outdoor festivals / concerts</li>
                                <li> Picnics in the park</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>


            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/summergif.gif" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Fun Summer Facts</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Summer days are the longest of the year.</li>
                                <li> The hottest temperature recorded was 56.7°C in Death Valley.</li>
                                <li> Many fruits like watermelon and mango peak in summer.</li>

                            </ul>

                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
`);
} else if (weather === "autumn") {
  document.writeln(` <section class="f-page s-page" style="background-image: url(./images/aut.avif);">
        <div class="text">

            <h1 class="head">
                <span class="typing">Welcome To Autumn 🍂 </span>
            </h1>
            <div class="card">
                <img src="./images/autumngif.gif" class="card-img-top" alt="...">
                <div class="card-body">

                    <p class="card-text">Autumn is a colorful season of falling leaves, crisp air, and cozy evenings.
                        <a href="#scroll" class="btn">More About Autumn<span> <i
                                    class="fa-solid fa-angle-down"></i></span></a>
                </div>
            </div>
                <div class="card mb-3" style="max-width: 540px;">
    <div class="row g-0">
        <div class="col-md-4" style="display: flex; align-items: center;">
            <img src="./images/autumngif.gif" class="img-fluid" alt="Autumn" style="height: 300px;">
        </div>
        <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
            <div class="card-body">
                <h3 class="card-title">🍂 Autumn Months</h3>
                <ul class="card-text" style="list-style: none; padding-left: 0;">
                    <li>September</li>
                    <li>October</li>
                    <li>November</li>
                </ul>
            </div>
        </div>
    </div>
</div>
            <div class="card mb-3" style="max-width: 540px;" id="scroll">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/aut-clo.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">What We Wear in Autumn</h3>
                            <ul class="card-text" style="list-style: none;">
                                <li> Sweaters, hoodies, coats</li>
                                <li> Boots, scarves, hats</li>
                                <li> Layered outfits</li>
                                <li> Cozy socks</li>
                            </ul>


                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/aut-food.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Autumn Foods</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Pumpkin spice lattes</li>
                                <li> Soups, stews</li>
                                <li> Apples, pies, baked goods</li>
                                <li> Warm drinks</li>

                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/aut-ac.png" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Autumn Activities</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Leaf-peeping / walking in foliage</li>
                                <li> Pumpkin picking / hayrides</li>
                                <li> Hiking</li>
                                <li> Baking or indoor crafts</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>


            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/autumngif.gif" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Fun Autumn Facts</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Autumn leaves change color because chlorophyll fades.</li>
                                <li> Many animals prepare for winter during autumn.</li>
                                <li> Autumn has the harvest moon, the brightest full moon.</li>

                            </ul>

                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>`);
} else if (weather === "spring") {
  document.writeln(`<section class="f-page s-page" style="background-image: url(./images/spring.jpg);">
        <div class="text">

            <h1 class="head">
                <span class="typing">Welcome To Spring 🌸</span>
            </h1>
            <div class="card">
                <img src="./images/springgif.gif" class="card-img-top" alt="...">
                <div class="card-body">

                    <p class="card-text">Spring is a fresh season of blooming flowers, gentle rains, and sunny
                        afternoons.
                        <a href="#scroll" class="btn">More About Spring<span> <i
                                    class="fa-solid fa-angle-down"></i></span></a>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/springgif.gif" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">🌸 Spring Months</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> March</li>
                                <li> April</li>
                                <li> May</li>

                            </ul>


                        </div>
                    </div>
                </div>
            </div>
            <div class="card mb-3" style="max-width: 540px;" id="scroll">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/spr-clo.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">What We Wear in Spring</h3>
                            <ul class="card-text" style="list-style: none;">
                                <li> Light jackets, cardigans</li>
                                <li> Sneakers, flats</li>
                                <li> Hats, sunglasses</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/spr-food.png" class="img-fluid " alt="..." style="height: 300px;">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Spring Foods</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Fresh salads</li>
                                <li>Fruit smoothies</li>
                                <li> Light sandwiches</li>
                                <li> Herbal teas</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>

            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/spr-ac.png" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Spring Activities</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li>Kids flying kites</li>
                                <li>People gardening</li>
                                <li>Walking in parks / cherry blossoms</li>
                                <li>Biking</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>


            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4" style="display: flex; align-items: center;">
                        <img src="./images/springgif.gif" class="img-fluid " alt="..." style="height: 300px; ">
                    </div>
                    <div class="col-md-8" style="display: flex; align-items: center; text-align: center;">
                        <div class="card-body">


                            <h3 class="card-title">Fun Spring Facts</h3>
                            <ul class="card-text" style="list-style: none;">

                                <li> Spring begins when day and night become equal in length.</li>
                                <li> Many animals wake from hibernation in spring.</li>
                                <li> Flowers bloom because warmer weather boosts growth.</li>

                            </ul>


                        </div>
                    </div>
                </div>
            </div>



        </div>
    </section>`);
}
