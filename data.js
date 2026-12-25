const qaData = [
    {
      question: `<P style="color: brown;">Explosives से सम्बंधित प्रश्न</p>`,
      answer: ``,
    },
    {
        question: `1. What is an Explosive? Write its definition.`,
        answer: `
            <p>Explosive is a chemical substance or mixture which, when initiated, decomposes very rapidly and produces large volume of hot gases, heat and high pressure. This pressure does useful work like breaking rock in mining.</p>

            <p>In simple words, explosive stores chemical energy. On initiation, this energy is released suddenly in very short time.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                तेज chemical reaction<br>
                = Gas + Heat + Pressure
            </div>
        `
    },
    {
        question: `2. What are the main constituents of an Explosive?`,
        answer: `
            <ol>
                <li><b>Oxidizer:</b> It supplies oxygen for reaction. Example: ammonium nitrate, sodium nitrate, calcium nitrate.</li>
                <li><b>Fuel:</b> It burns with oxygen and produces heat and gas. Example: fuel oil, carbon, charcoal, aluminium powder.</li>
                <li><b>Sensitizer:</b> It makes explosive easier to initiate and helps detonation to continue.</li>
                <li><b>Stabilizer:</b> It keeps explosive stable during storage and transport.</li>
                <li><b>Thickener or gelatinizer:</b> It gives gel-like consistency, mainly in slurry explosive.</li>
                <li><b>Emulsifier:</b> It keeps oil and water phase mixed in emulsion explosive.</li>
                <li><b>Flame retarder:</b> It reduces flame temperature. It is used in permitted explosives for gassy mines.</li>
                <li><b>Other additives:</b> Water, density controller, colouring material etc. are added for special property.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Oxidizer = oxygen देने वाला<br>
                Fuel = जलने वाला<br>
                Sensitizer = start कराने वाला
            </div>
        `
    },
    {
        question: `3. What are the characteristics of an Ideal Explosive?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li>It should have high strength and sufficient energy to break rock.</li>
                <li>Its density and velocity of detonation should suit rock and hole diameter.</li>
                <li>It should be safe in handling, transport and storage.</li>
                <li>It should not be too sensitive to shock, friction and heat.</li>
                <li>It should initiate reliably with detonator or booster, as required.</li>
                <li>It should have good water resistance for wet holes.</li>
                <li>It should produce minimum poisonous fumes after blasting.</li>
                <li>It should remain stable for long storage life.</li>
                <li>It should be easy to load in blast hole.</li>
                <li>It should be economical in cost.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Strong + Safe + Stable<br>
                + कम fumes + सस्ता = Ideal
            </div>
        `
    },
    {
        question: `4. Differentiate between Low Explosives and High Explosives.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Reaction:</b> Low explosive deflagrates, that is burns very rapidly. High explosive detonates by shock wave.</li>
                <li><b>Speed:</b> Low explosive reaction speed is less than 1000 m/sec. High explosive velocity of detonation is generally 2000 to 7000 m/sec in mining.</li>
                <li><b>Pressure:</b> Low explosive produces pressure slowly. High explosive produces very high pressure suddenly.</li>
                <li><b>Effect:</b> Low explosive gives pushing or heaving effect. High explosive gives shattering and fragmentation effect.</li>
                <li><b>Initiation:</b> Low explosive is generally ignited by flame or spark. High explosive is initiated by detonator or booster shock.</li>
                <li><b>Example:</b> Gunpowder is low explosive. Dynamite, slurry, emulsion and ANFO are high explosives.</li>
                <li><b>Use:</b> Low explosive is used where gentle heaving is required. High explosive is used for rock blasting in mining.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Low = जलता है, धक्का देता है<br>
                High = detonate करता है, तोड़ता है
            </div>
        `
    },
    {
        question: `5. What is Gunpowder? Write the names of its constituents.`,
        answer: `
            <p>Gunpowder is also called black powder. It is a low explosive. It burns rapidly and gives heaving effect. Earlier it was used in mining and quarrying. Now its direct use in rock blasting is very limited.</p>

            <p><u><b>Constituents of gunpowder:</b></u></p>
            <ol>
                <li><b>Potassium nitrate:</b> It acts as oxidizer and supplies oxygen.</li>
                <li><b>Charcoal:</b> It acts as fuel.</li>
                <li><b>Sulphur:</b> It acts as fuel and helps in easy ignition.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Gunpowder = शोरा + कोयला + गंधक
            </div>
        `
    },
    {
        question: `6. What is ANFO? Write its full form.`,
        answer: `
            <p><b>ANFO</b> full form is <b>Ammonium Nitrate Fuel Oil</b>.</p>

            <p>It is a dry, free-flowing blasting agent used mainly in opencast mining and quarrying. It is economical and gives good result in dry blast holes.</p>

            <ol>
                <li>It has no water resistance, so it is not suitable for wet holes.</li>
                <li>It is not cap-sensitive.</li>
                <li>It needs booster or primer for proper detonation.</li>
                <li>It is generally used as bulk explosive in large diameter holes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                AN = Ammonium Nitrate<br>
                FO = Fuel Oil<br>
                ANFO = सूखे hole का explosive
            </div>
        `
    },
    {
        question: `7. Write the names of different explosives used in mining.`,
        answer: `
            <ol>
                <li><b>Gunpowder or black powder:</b> Low explosive.</li>
                <li><b>Dynamite:</b> Nitroglycerine based high explosive.</li>
                <li><b>Blasting gelatine and semi-gelatine:</b> Gelatinous explosives.</li>
                <li><b>Permitted explosives:</b> Used in underground gassy coal mines.</li>
                <li><b>ANFO:</b> Used in dry holes, mainly opencast mines.</li>
                <li><b>Heavy ANFO:</b> ANFO with emulsion, gives higher density and better water resistance than plain ANFO.</li>
                <li><b>Slurry or watergel explosive:</b> Water resistant explosive.</li>
                <li><b>Emulsion explosive:</b> Modern water resistant explosive, used in cartridge and bulk form.</li>
                <li><b>Bulk explosive:</b> Site mixed slurry or emulsion used in opencast mines.</li>
                <li><b>Booster explosive:</b> Strong charge used to initiate ANFO and other non-cap-sensitive explosives.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पुराना = Gunpowder, Dynamite<br>
                आज का = ANFO, Slurry, Emulsion
            </div>
        `
    },
    {
        question: `8. What are the physical properties affecting the selection of explosives?`,
        answer: `
            <ol>
                <li><b>Density:</b> High density explosive packs more energy in same hole volume. It is useful in hard rock.</li>
                <li><b>Velocity of detonation (VOD):</b> High VOD gives more shattering effect. Low VOD gives more heaving effect.</li>
                <li><b>Strength:</b> More strength means more energy for breaking rock.</li>
                <li><b>Sensitivity:</b> Explosive should be safe in handling but should initiate reliably.</li>
                <li><b>Water resistance:</b> Wet hole needs slurry or emulsion. ANFO is only for dry hole.</li>
                <li><b>Fume characteristics:</b> Underground mine needs explosive producing less poisonous gases.</li>
                <li><b>Stability and shelf life:</b> Explosive should remain good during storage.</li>
                <li><b>Consistency and form:</b> Cartridge, bulk, pumpable or free-flowing form is selected according to hole and loading method.</li>
                <li><b>Critical diameter:</b> Explosive should detonate properly in selected hole diameter.</li>
                <li><b>Flame and permissibility:</b> In gassy coal mine, only permitted explosive is selected.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Density, VOD, Strength,<br>
                पानी, Sensitivity, Fumes देखकर selection
            </div>
        `
    },
    {
        question: `9. What is the strength of an Explosive?`,
        answer: `
            <p>Strength of explosive is its energy content or ability to do work in breaking rock. More strength means more useful energy from same quantity of explosive.</p>

            <ol>
                <li><b>Absolute weight strength:</b> Energy released per unit weight of explosive, for example MJ/kg.</li>
                <li><b>Absolute bulk strength:</b> Energy released per unit volume of explosive. It depends on weight strength and density.</li>
                <li><b>Relative weight strength (RWS):</b> Energy per unit weight compared with standard explosive. ANFO is generally taken as 100.</li>
                <li><b>Relative bulk strength (RBS):</b> Energy per unit volume compared with ANFO taken as 100.</li>
            </ol>

            <p>RWS = Energy per kg of explosive / Energy per kg of ANFO x 100</p>
            <p>RBS = RWS x Density of explosive / Density of ANFO</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Strength = कितनी ताकत, कितना काम<br>
                Weight strength = per kg<br>
                Bulk strength = per volume
            </div>
        `
    },
    {
        question: `10. What is the sensitivity of an Explosive?`,
        answer: `
            <p>Sensitivity of explosive is the ease with which it can be initiated by heat, flame, friction, impact, shock or detonator.</p>

            <ol>
                <li><b>High sensitivity:</b> Explosive initiates very easily. It is dangerous in handling and transport.</li>
                <li><b>Low sensitivity:</b> Explosive is safer in handling, but it may need strong booster for initiation.</li>
                <li><b>Cap sensitivity:</b> Ability of explosive to detonate by a detonator.</li>
                <li><b>Gap sensitivity:</b> Ability of detonation to pass from one cartridge to another across air gap.</li>
                <li><b>Impact and friction sensitivity:</b> Ease of initiation by blow or rubbing.</li>
            </ol>

            <p>Ideal explosive should have moderate sensitivity. It should be safe in handling and reliable in blasting.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Sensitivity = कितनी आसानी से<br>
                explosive start होगा
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Detonator से सम्बंधित प्रश्न</p>`,
      answer: ``,
    },
        {
        question: `11. What is a Detonator?`,
        answer: `
            <p>Detonator is a small initiating device used to start detonation of primer or main explosive charge. It is also called blasting cap.</p>

            <p>Detonator contains small quantity of sensitive explosive. On initiation, it produces strong shock wave. This shock initiates the main explosive in blast hole.</p>

            <p>Common strengths of detonator are No. 6 and No. 8. No. 8 detonator is stronger than No. 6.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Detonator = छोटा starter<br>
                Main explosive को start करता है
            </div>
        `
    },
    {
        question: `****12. Describe the construction and working of a Plain Detonator.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Plain detonator is also called ordinary detonator. It is initiated by safety fuse.</p>

            <p><u><b>Construction:</b></u></p>
            <ol>
                <li><b>Shell:</b> Small aluminium or copper tube, closed at bottom and open at top.</li>
                <li><b>Base charge:</b> Strong high explosive charge kept at bottom of shell. It gives main shock output.</li>
                <li><b>Primary charge:</b> Sensitive initiating charge kept above base charge. It is easily initiated by flame.</li>
                <li><b>Empty space:</b> Upper empty part of shell receives safety fuse.</li>
            </ol>

            <p><u><b>Working:</b></u></p>
            <ol>
                <li>Flame from safety fuse reaches primary charge.</li>
                <li>Primary charge detonates.</li>
                <li>Its shock initiates base charge.</li>
                <li>Base charge produces strong shock and initiates primer or main explosive.</li>
            </ol>

            <p>Plain detonator is simple and cheap, but it is not used in gassy underground coal mine.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Safety fuse की flame<br>
                Primary charge, फिर Base charge
            </div>
        `
    },
    {
        question: `***13. What is an Electric Detonator?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Electric detonator is a detonator which is initiated by electric current. It is fired from safe distance by blasting machine or exploder.</p>

            <p><u><b>Main parts:</b></u></p>
            <ol>
                <li><b>Shell:</b> Aluminium or copper tube containing charges.</li>
                <li><b>Base charge:</b> Kept at bottom, gives shock output.</li>
                <li><b>Primary charge:</b> Kept above base charge.</li>
                <li><b>Fusehead:</b> Small head containing bridge wire and flashing composition.</li>
                <li><b>Leg wires:</b> Two insulated wires connected to fusehead.</li>
                <li><b>Sealing plug:</b> It seals shell and keeps moisture out.</li>
            </ol>

            <p><u><b>Working:</b></u> Electric current passes through leg wires and heats bridge wire. Fusehead flashes and initiates primary charge. Primary charge initiates base charge, which initiates main explosive.</p>

            <p>Instantaneous electric detonator has no delay element, so it fires almost immediately after current is given.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Current, Bridge wire गरम<br>
                Fusehead flash, Detonator fire
            </div>
        `
    },
    {
        question: `***14. What is a Delay Electric Detonator?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Delay electric detonator is an electric detonator in which a delay element is placed between fusehead and primary charge. It fires after a fixed time interval, not immediately.</p>

            <p>When current heats fusehead, delay element starts burning. After its fixed burning time, it initiates primary and base charge. Delay number is marked on detonator.</p>

            <ol>
                <li><b>Millisecond or short delay detonator:</b> Delay increases in small millisecond steps, commonly 25 ms between periods. It is used mainly in opencast and bench blasting.</li>
                <li><b>Half-second or long delay detonator:</b> Delay increases in half-second steps. It is used mainly in tunnel and underground heading blasting.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Delay element = time रोकने वाला<br>
                MS = छोटा delay, HS = लंबा delay
            </div>
        `
    },
    {
        question: `15. Write the advantages of Delay Detonators.`,
        answer: `
            <ol>
                <li>Holes fire in planned sequence, not all together.</li>
                <li>First holes create free face for next holes.</li>
                <li>Rock fragmentation becomes better and boulders are reduced.</li>
                <li>Ground vibration, noise and air blast are reduced.</li>
                <li>Throw and muckpile shape can be controlled.</li>
                <li>Backbreak and flyrock are reduced.</li>
                <li>Explosive and drilling cost can be reduced.</li>
                <li>Secondary blasting is reduced due to better breakage.</li>
                <li>In tunnel blasting, cut holes fire first and make space for other holes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                एक के बाद एक hole<br>
                अच्छा fragmentation, कम vibration
            </div>
        `
    },
    {
        question: `16. Write the advantages of Non-Electric Detonators.`,
        answer: `
            <p>Non-electric detonator is generally used with shock tube. Shock wave travels through tube and initiates detonator. No electric current is used in hole.</p>

            <ol>
                <li>It is safe from stray current, static electricity and radio frequency energy.</li>
                <li>Lightning and electrical disturbance have very less effect.</li>
                <li>Connection of many holes is simple.</li>
                <li>Large number of holes can be fired in one blast.</li>
                <li>Surface delay and downhole delay both are available.</li>
                <li>It works well in wet condition compared to plain detonator.</li>
                <li>Noise and air blast are less than detonating cord system.</li>
                <li>Timing sequence can be controlled for better fragmentation and less vibration.</li>
            </ol>

            <p>Only approved type should be used in underground gassy mine.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Non-electric = current का खतरा नहीं<br>
                Shock tube से signal जाता है
            </div>
        `
    },
    {
        question: `****17. Classify the different types of Detonators.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p><u><b>1. According to method of initiation:</b></u></p>
            <ol>
                <li><b>Plain detonator:</b> Initiated by safety fuse.</li>
                <li><b>Electric detonator:</b> Initiated by electric current.</li>
                <li><b>Non-electric detonator:</b> Initiated by shock tube signal.</li>
                <li><b>Electronic detonator:</b> Delay is controlled by electronic circuit. It gives very accurate timing.</li>
            </ol>

            <p><u><b>2. According to delay:</b></u></p>
            <ol>
                <li><b>Instantaneous detonator:</b> No delay.</li>
                <li><b>Millisecond delay detonator:</b> Short delay.</li>
                <li><b>Half-second or long delay detonator:</b> Long delay.</li>
            </ol>

            <p><u><b>3. According to use:</b></u></p>
            <ol>
                <li><b>General detonator:</b> For general blasting work.</li>
                <li><b>Permitted detonator:</b> Specially made for underground gassy coal mines.</li>
            </ol>

            <p><u><b>4. According to strength:</b></u></p>
            <ol>
                <li>No. 6 detonator.</li>
                <li>No. 8 detonator, stronger than No. 6.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Plain, Electric, Non-electric, Electronic<br>
                Instantaneous, MS delay, HS delay
            </div>
        `
    },
    {
        question: `18. Differentiate between a Detonator and an Explosive.`,
        answer: `
            <ol>
                <li><b>Purpose:</b> Detonator initiates explosive. Explosive breaks rock.</li>
                <li><b>Size and quantity:</b> Detonator is very small and contains very small quantity of charge. Explosive is used in large quantity in blast hole.</li>
                <li><b>Sensitivity:</b> Detonator is highly sensitive. Main explosive is comparatively less sensitive.</li>
                <li><b>Energy:</b> Detonator gives strong shock but small total energy. Explosive gives large gas energy for rock breaking.</li>
                <li><b>Position:</b> Detonator is placed in primer cartridge or booster. Explosive forms main charge column in hole.</li>
                <li><b>Example:</b> Plain, electric and non-electric are detonators. ANFO, emulsion, slurry and dynamite are explosives.</li>
                <li><b>Handling:</b> Both are dangerous, but detonator needs extra care because it is more sensitive.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Detonator = starter<br>
                Explosive = rock तोड़ने वाला
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Shot Firing एवं Blasting</P>`,
      answer: ``,
    },
        {
        question: `19. What is Shot Firing?`,
        answer: `
            <p>Shot firing is the process of firing the explosive charge placed in a shot hole with the help of detonator, safety fuse, electric system or non-electric system to break coal or rock.</p>

            <p>The authorised person who does shot firing is called shot-firer. In underground coal mine, shot firing is done only by authorised shot-firer as per regulations.</p>

            <p>Blasting is the complete operation. Shot firing is the actual firing part of blasting.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Hole में charge को<br>
                safely fire करना = Shot Firing
            </div>
        `
    },
    {
        question: `20. Write the names of the equipment used in Shot Firing.`,
        answer: `
            <ol>
                <li><b>Exploder or shot-firing apparatus:</b> For firing electric detonators.</li>
                <li><b>Exploder key:</b> Kept by shot-firer for safety.</li>
                <li><b>Shot-firing cable:</b> Well insulated cable for connecting detonator circuit to exploder.</li>
                <li><b>Circuit tester or blasting galvanometer:</b> For testing continuity and resistance of electric circuit.</li>
                <li><b>Wooden charging and stemming rod:</b> For charging and stemming shot holes.</li>
                <li><b>Scraper:</b> Brass or wooden scraper for cleaning shot hole.</li>
                <li><b>Crimpers:</b> For crimping plain detonator with safety fuse, where plain detonator is used.</li>
                <li><b>Pricker:</b> Wooden or non-ferrous pricker for priming cartridge.</li>
                <li><b>Methanometer:</b> For testing inflammable gas in underground coal mine.</li>
                <li><b>Electric lamp or torch:</b> For proper light at working place.</li>
                <li><b>Whistle:</b> For giving warning signal.</li>
                <li><b>Stop watch:</b> For noting time, mainly after misfire.</li>
                <li><b>Tool for detecting cracks:</b> For checking cracks in roof and sides.</li>
                <li><b>Stemming material:</b> Sand, soft clay or suitable inert material.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Exploder, Cable, Tester,<br>
                Wooden rod, Methanometer
            </div>
        `
    },
    {
        question: `21. Describe the procedure of Shot Firing.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li>Only authorised shot-firer should do shot firing.</li>
                <li>First examine roof, sides, ventilation and working place. In underground coal mine, test gas before charging and again before firing.</li>
                <li>Check shot holes for depth, direction, cracks, water and blockage.</li>
                <li>Bring only required quantity of explosive and detonators. Keep surplus explosive at safe place away from shot.</li>
                <li>Prepare charge and charge the holes as per approved blast design.</li>
                <li>Stem every hole properly with suitable non-inflammable stemming material.</li>
                <li>Connect detonator leads or shock tubes as per system used. For electric firing, test circuit with approved circuit tester.</li>
                <li>Keep exploder disconnected and its key with shot-firer till final firing time.</li>
                <li>Withdraw all persons from danger area. Guard all entrances and give warning signal by whistle.</li>
                <li>Shot-firer takes proper shelter at safe distance. In underground coal mine, cable should be long enough for shelter and not less than 50 m.</li>
                <li>After final checking and all-clear from guards, fire the shot.</li>
                <li>Wait for prescribed time. Disconnect exploder from cable.</li>
                <li>Allow smoke, dust and fumes to clear by ventilation.</li>
                <li>Shot-firer first inspects the place for misfire, loose rock and roof condition and makes it safe.</li>
                <li>Give all-clear signal only after inspection.</li>
                <li>If misfire occurs, fence the place, stop other work and inform authority. Misfire should be dealt only as per regulations by authorised person.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Check, Charge, Stem, Test,<br>
                Guard, Warn, Shelter, Fire, Inspect
            </div>
        `
    },
    {
        question: `22. Write the precautions to be taken during Blasting.`,
        answer: `
            <ol>
                <li>Blasting should be done only by authorised and competent shot-firer.</li>
                <li>Use only approved explosive and detonator. In gassy coal mine, use only permitted explosive and permitted detonator.</li>
                <li>Test gas and check ventilation before charging and before firing in underground coal mine.</li>
                <li>No smoking, naked flame or unauthorised person should be allowed near blasting place.</li>
                <li>Keep detonators separate from explosive till priming time.</li>
                <li>Do not use damaged, wet or deteriorated explosive.</li>
                <li>Check burden, spacing, hole depth and free face before charging.</li>
                <li>Do not drill near charged hole or misfired hole.</li>
                <li>Stem hole properly. Coal dust should never be used as stemming.</li>
                <li>Remove surplus explosive from vicinity of shot before firing.</li>
                <li>Guard all entrances, withdraw persons and give proper warning signal.</li>
                <li>Test electric circuit with approved tester only.</li>
                <li>Keep exploder key with shot-firer and connect exploder only at firing time.</li>
                <li>Take proper shelter before firing.</li>
                <li>After blasting, wait for prescribed time and allow fumes to clear.</li>
                <li>Inspect for misfire and loose rock before allowing persons to enter.</li>
                <li>Never pull detonator leads, remove stemming or bore out a charged or misfired hole.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Authorised man, Gas test,<br>
                Guarding, Warning, Shelter, Inspection
            </div>
        `
    },
    {
        question: `***23. What is a Free Face?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Free face is the exposed surface of rock or coal towards which broken rock can move during blasting.</p>

            <p>Bench face in opencast mine is a free face. In tunnel or heading, the face is one free face and cut holes create additional free face for other holes.</p>

            <p>Distance from blast hole to nearest free face is called burden.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Free face = खुली सतह<br>
                Rock इसी तरफ move होगा
            </div>
        `
    },
    {
        question: `24. What is the importance of a Free Face in Blasting?`,
        answer: `
            <ol>
                <li>Free face gives relief and space for broken rock to move.</li>
                <li>Shock wave reflects from free face as tensile wave. Rock is weak in tension, so cracks and spalling increase.</li>
                <li>Gas pressure easily extends cracks towards free face.</li>
                <li>Fragmentation becomes better and boulders are reduced.</li>
                <li>Less explosive energy is wasted in confinement, so blasting becomes economical.</li>
                <li>Ground vibration and backbreak are reduced when burden is correct.</li>
                <li>Direction of throw and muckpile shape can be controlled.</li>
                <li>Without free face, rock is fully confined. Result is poor breakage, high vibration and possible blown-out shot.</li>
                <li>If burden is too small, flyrock and air blast increase. So free face and burden both should be correct.</li>
                <li>In delay blasting, first holes create new free face for next holes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Free face होगा तो rock खुलेगा,<br>
                fragmentation अच्छा होगा
            </div>
        `
    },
    {
        question: `***25. Describe the method of Charge Preparation.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Charge preparation means arranging primer, main charge and stemming in blast hole in correct order and quantity as per blast design. It should be done only by authorised shot-firer.</p>

            <ol>
                <li>First select type and quantity of explosive according to rock, hole diameter, burden and water condition.</li>
                <li>Check blast hole is clean, dry or wet as expected, and of correct depth.</li>
                <li>Keep explosive and detonators separate till priming time.</li>
                <li>Prepare primer cartridge or booster at blasting site by approved method. Primer starts main charge.</li>
                <li>For non-cap-sensitive explosive like ANFO, booster or primer is necessary.</li>
                <li>Place primer or booster in hole at designed position, generally near bottom for bottom initiation.</li>
                <li>Add main charge or column charge in designed quantity above primer.</li>
                <li>If deck charge is in design, inert deck material is placed between charge parts.</li>
                <li>Protect detonator leads or shock tube from damage during charging.</li>
                <li>Fill remaining top portion with stemming material like sand, soft clay or crushed stone as suitable.</li>
                <li>Stemming confines gas pressure, improves breakage and reduces flyrock and blown-out shot.</li>
            </ol>

            <p>Order in hole from bottom to top is generally primer or booster, main charge and stemming.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                नीचे Primer, बीच में Main charge,<br>
                ऊपर Stemming
            </div>
        `
    },
    {
        question: `26. What is Powder Factor? Write its formula.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Powder factor shows relation between quantity of explosive used and quantity of rock broken. It is used to judge blasting efficiency and cost.</p>

            <p><u><b>Formula 1, explosive per unit rock:</b></u></p>
            <p>Powder Factor = Quantity of explosive used in kg / Volume of rock broken in m³</p>
            <p>Unit = kg/m³</p>
            <p>For one hole, Powder Factor = Q / (B x S x H)</p>

            <p><u><b>Formula 2, rock broken per kg explosive:</b></u></p>
            <p>Powder Factor = Tonnes of rock broken / Quantity of explosive used in kg</p>
            <p>Unit = tonne/kg</p>

            <p>Here Q = explosive per hole in kg, B = burden in m, S = spacing in m and H = bench height in m.</p>

            <p>Both forms are used in mining. Unit must be seen carefully. kg/m³ form is also called specific charge.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Unit देखो<br>
                kg ऊपर है या tonne ऊपर है
            </div>
        `
    },
    {
        question: `27. How is the quantity of Explosive calculated?`,
        answer: `
            <p>Quantity of explosive is calculated by two methods. Final quantity is fixed by approved blast design.</p>

            <p><u><b>Method 1, by powder factor:</b></u></p>
            <ol>
                <li>Volume of rock per hole, V = B x S x H</li>
                <li>Tonnes of rock per hole = V x density of rock</li>
                <li>If powder factor is in kg/m³, explosive per hole Q = Powder Factor x V</li>
                <li>If specific charge is in kg/tonne, Q = Specific Charge x tonnes of rock per hole</li>
                <li>If powder factor is in tonne/kg, Q = Tonnes of rock per hole / Powder Factor</li>
                <li>Total explosive = Q x number of holes</li>
            </ol>

            <p><u><b>Method 2, by charge length in hole:</b></u></p>
            <ol>
                <li>Hole depth, L = Bench height + Subdrill</li>
                <li>Charge length, Lc = Hole depth - Stemming length</li>
                <li>Linear charge, q = π/4 x d² x density of explosive</li>
                <li>Explosive per hole, Q = q x Lc</li>
                <li>Total explosive = Q x number of holes</li>
            </ol>

            <p>Here d = hole diameter in m, density of explosive in kg/m³ and q = explosive in kg per metre of hole.</p>

            <p>For cartridge explosive, Q = number of cartridges per hole x mass of one cartridge. Primer or booster quantity is added separately if required.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले rock volume, फिर Powder Factor<br>
                या Charge length x kg per metre
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Safety एवं Accidents से सम्बंधित प्रश्न</P>`,
      answer: ``,
    },
        {
        question: `28. Write the common causes of accidents caused by Explosives.`,
        answer: `
            <ol>
                <li><b>Unauthorised or untrained person:</b> Handling explosive by person who is not trained or authorised.</li>
                <li><b>Careless handling:</b> Dropping, throwing, striking or rough handling of explosive and detonators.</li>
                <li><b>Blast area not guarded:</b> Persons remain too close to blast or enter danger area before all-clear signal.</li>
                <li><b>Flyrock:</b> Too small burden, excess charge, weak stemming, cracks or voids in rock throw stones to long distance.</li>
                <li><b>Premature explosion:</b> Stray current, static electricity, lightning, heat, friction or damaged detonator fires charge before time.</li>
                <li><b>Misfire:</b> Unexploded charge remains in hole or muck. Accident occurs during drilling, digging or improper handling of misfire.</li>
                <li><b>Wrong explosive:</b> Non-permitted explosive used in gassy coal mine may ignite gas or coal dust.</li>
                <li><b>Poor ventilation:</b> Poisonous blasting fumes remain at face and harm persons entering early.</li>
                <li><b>Bad storage and transport:</b> Detonators kept with explosive, excess quantity, heat, fire or damaged packages.</li>
                <li><b>Defective equipment:</b> Faulty exploder, damaged cable, poor connection or wrong circuit testing.</li>
                <li><b>Blown-out shot:</b> Insufficient stemming or cracked rock allows flame and gas to blow out from hole.</li>
                <li><b>Loose rock and roof fall:</b> Persons enter face without inspection and dressing of loose rock after blasting.</li>
                <li><b>Smoking and naked flame:</b> Fire source near explosive magazine or charging place.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Guarding नहीं, Flyrock,<br>
                Premature blast, Misfire
            </div>
        `
    },
    {
        question: `29. What is a Misfired Shot? Write its causes.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Misfired shot is a shot in which entire explosive charge in shot hole fails to explode after firing attempt. It is also called misfire.</p>

            <p>Suspected misfire should always be treated as actual misfire till it is proved safe by shot-firer.</p>

            <p><u><b>Causes of misfired shot:</b></u></p>
            <ol>
                <li><b>Defective detonator:</b> Old, damaged, wet or weak detonator fails to initiate charge.</li>
                <li><b>Bad explosive:</b> Deteriorated, wet or poor quality explosive does not detonate properly.</li>
                <li><b>Water in hole:</b> ANFO and other non-water-resistant explosive lose strength in wet hole.</li>
                <li><b>Defective exploder:</b> Exploder gives insufficient firing current.</li>
                <li><b>Cable and connection fault:</b> Broken cable, short circuit, open circuit, loose joint or wrong connection stops current.</li>
                <li><b>Current leakage:</b> Damaged insulation and wet ground leak firing current.</li>
                <li><b>Damaged leads or shock tube:</b> Leads or tube are cut or damaged during charging and stemming.</li>
                <li><b>Wrong priming:</b> Primer or booster is absent, weak or wrongly placed for non-cap-sensitive explosive.</li>
                <li><b>Gap in charge column:</b> Detonation does not pass properly through explosive column.</li>
                <li><b>Cut-off hole:</b> Ground movement from earlier hole cuts lead or tube of later hole before it fires.</li>
                <li><b>Wrong delay sequence:</b> Holes fire in wrong order and disturb unfired holes.</li>
                <li><b>Safety fuse fault:</b> Wet fuse, cut fuse or fuse pulled out during stemming.</li>
                <li><b>Blocked or collapsed hole:</b> Charge does not reach proper position in hole.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Detonator खराब, Connection खराब,<br>
                Explosive गीला, Hole cut-off
            </div>
        `
    },
    {
        question: `30. Write the remedial measures for a Misfired Shot.`,
        answer: `
            <ol>
                <li>Stop work and keep all persons away from misfire place.</li>
                <li>Disconnect exploder from cable and keep exploder key with shot-firer.</li>
                <li>Wait for prescribed time before re-entry. In underground coal mine after electric firing, no person should re-enter till five minutes after source of electricity is disconnected from cable.</li>
                <li>Fence or barricade all entrances to working place. In opencast working, mark misfire place with red flag.</li>
                <li>No work other than locating or relieving misfire should be done in that place.</li>
                <li>Inform official and next shift shot-firer. Record misfire report in bound paged book.</li>
                <li>Shot-firer should locate misfired hole and mark detonator leads with string or distinctive marker.</li>
                <li>If misfire is only due to faulty cable or faulty connection, defect may be remedied and shot fired as soon as practicable by authorised shot-firer after proper guarding, warning and shelter.</li>
                <li>In other cases, fire a relieving shot in a new relieving hole. Relieving hole should be drilled in presence of shot-firer and should not be nearer than 30 cm from misfired hole at any point.</li>
                <li>After relieving shot, carefully search brought-down material for cartridges and detonators in presence of shot-firer.</li>
                <li>If misfire is not dislodged, repeat relieving procedure as per regulations.</li>
                <li>If misfired hole cannot be dealt with, plug it securely with wooden plug. Only shot-firer, official or authorised person should remove plug.</li>
                <li>In opencast mine, follow detailed misfire procedure plan prepared by mine management.</li>
            </ol>

            <p><u><b>Strictly prohibited:</b></u></p>
            <ol>
                <li>Do not place second charge in same misfired hole.</li>
                <li>Do not remove stemming from misfired hole.</li>
                <li>Do not pull out detonator leads.</li>
                <li>Do not remove explosive from misfired hole.</li>
                <li>Do not bore out, deepen or drill into charged hole or socket.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Wait, Fence, Inform, Locate,<br>
                Relieving hole 30 cm दूर
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Long Answer Questions (बहुत महत्वपूर्ण) प्रश्न</P>`,
      answer: ``,
    },
    
    {
        question: `1. Compare Low Explosives and High Explosives.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Reaction:</b> Low explosive burns very rapidly. This is called deflagration. High explosive decomposes by detonation shock wave.</li>
                <li><b>Velocity:</b> Low explosive reaction velocity is generally a few hundred metre per second. Industrial high explosive velocity of detonation is generally about 2000 to 7000 m/s.</li>
                <li><b>Pressure:</b> Low explosive produces comparatively low pressure. High explosive produces very high pressure in very short time.</li>
                <li><b>Effect on rock:</b> Low explosive gives pushing or heaving effect. High explosive gives shattering and breaking effect.</li>
                <li><b>Confinement:</b> Low explosive needs strong confinement for useful work. High explosive can detonate even with less confinement, but stemming improves result.</li>
                <li><b>Initiation:</b> Low explosive is generally ignited by flame or spark. High explosive needs detonator, primer or booster for reliable initiation.</li>
                <li><b>Gas production:</b> Low explosive produces gas comparatively slowly. High explosive converts into gas almost instantly.</li>
                <li><b>Examples:</b> Black powder is low explosive. Dynamite, emulsion explosive and slurry explosive are high explosives. ANFO is blasting agent and needs primer or booster.</li>
                <li><b>Use:</b> Low explosive is used in safety fuse and special stone splitting work. High explosive is mainly used for rock blasting in mines and quarries.</li>
                <li><b>Safety:</b> Both are dangerous. High explosive is more powerful, so quantity, burden and stemming must be controlled carefully to avoid flyrock and vibration.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Low = जलता है, धक्का देता है<br>
                High = detonate करता है, तोड़ता है
            </div>
        `
    },
    {
        question: `***2. Explain the construction, working and advantages of a Delay Electric Detonator.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Delay electric detonator is an electric detonator which fires after a fixed delay time. Delay may be in millisecond or half-second series.</p>

            <p><u><b>Construction:</b></u></p>
            <ol>
                <li><b>Metal shell:</b> Small tube which contains all parts of detonator.</li>
                <li><b>Leg wires:</b> Two insulated wires which carry firing current from circuit to detonator.</li>
                <li><b>Sealing plug:</b> Seals top of shell and holds leg wires in position.</li>
                <li><b>Fusehead:</b> Contains fine bridge wire surrounded by ignition composition.</li>
                <li><b>Delay element:</b> Slow burning element which gives fixed delay time.</li>
                <li><b>Priming charge:</b> Sensitive charge which receives flame from delay element.</li>
                <li><b>Base charge:</b> Main detonator charge at bottom which initiates primer or explosive charge.</li>
            </ol>

            <p><u><b>Working:</b></u></p>
            <ol>
                <li>Exploder sends firing current through leg wires.</li>
                <li>Bridge wire becomes hot.</li>
                <li>Ignition composition of fusehead catches fire.</li>
                <li>Delay element starts burning and burns for its fixed time.</li>
                <li>After delay time, priming charge is initiated.</li>
                <li>Priming charge detonates base charge.</li>
                <li>Base charge initiates primer, booster or main explosive charge in hole.</li>
            </ol>

            <p><u><b>Advantages:</b></u></p>
            <ol>
                <li>Holes fire one after another in planned sequence.</li>
                <li>First holes create free face for later holes.</li>
                <li>Fragmentation becomes better and boulders reduce.</li>
                <li>Ground vibration, air blast, flyrock and backbreak are reduced.</li>
                <li>Throw of broken rock can be controlled.</li>
                <li>Complete round is fired in one operation, so shot-firer need not return again and again to face.</li>
                <li>In underground heading, cut holes fire first and other holes get relief.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Current, Bridge wire, Delay,<br>
                Priming charge, Base charge
            </div>
        `
    },
    {
        question: `3. Write the causes of Misfire and its preventive measures.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Misfire means complete or partial failure of explosive charge to explode as planned.</p>

            <p><u><b>Causes of misfire:</b></u></p>
            <ol>
                <li>Defective, old, damaged or wet detonator.</li>
                <li>Deteriorated or wet explosive.</li>
                <li>Non-water-resistant explosive used in wet hole.</li>
                <li>Defective exploder or insufficient firing current.</li>
                <li>Broken cable, short circuit, open circuit, loose joint or wrong connection.</li>
                <li>Current leakage through damaged insulation and wet ground.</li>
                <li>Detonator leads or shock tube damaged during charging and stemming.</li>
                <li>Primer or booster absent, weak or wrongly placed.</li>
                <li>Gap in explosive column.</li>
                <li>Cut-off hole due to ground movement from earlier hole.</li>
                <li>Wrong delay sequence.</li>
                <li>Wet, cut or pulled safety fuse.</li>
                <li>Blocked or collapsed blast hole.</li>
            </ol>

            <p><u><b>Preventive measures:</b></u></p>
            <ol>
                <li>Use only approved, in-date and properly stored explosive and detonators.</li>
                <li>Keep explosive and detonators separate in dry and secure magazine.</li>
                <li>Use water-resistant explosive in wet holes.</li>
                <li>Use detonators of same make and type in one electric circuit.</li>
                <li>Check exploder, cable and circuit tester regularly.</li>
                <li>Test electric circuit with approved circuit tester before connecting exploder.</li>
                <li>Protect detonator leads and shock tube during charging and stemming.</li>
                <li>Use correct primer or booster for ANFO and other non-cap-sensitive explosive.</li>
                <li>Maintain continuous explosive column without unnecessary gap.</li>
                <li>Select correct burden, spacing and delay sequence to avoid cut-off.</li>
                <li>Check hole depth and clean blocked hole before charging.</li>
                <li>Only authorised and trained shot-firer should charge and fire shots.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                अच्छा material, सही connection,<br>
                circuit test, सही delay
            </div>
        `
    },
    {
        question: `***4. Explain the complete procedure of Shot Firing with a diagram.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p><u><b>Before charging:</b></u></p>
            <ol>
                <li>Only authorised shot-firer should do shot firing.</li>
                <li>Examine roof, sides, face and ventilation.</li>
                <li>In underground coal mine, test gas before charging and again before firing.</li>
                <li>Check shot holes for depth, direction, cracks, water and blockage.</li>
                <li>Check burden, spacing and free face.</li>
                <li>Bring only required quantity of explosive and detonators.</li>
            </ol>

            <p><u><b>Charging:</b></u></p>
            <ol>
                <li>Keep detonators separate from explosive till priming time.</li>
                <li>Prepare primer or booster and charge holes as per approved blast design.</li>
                <li>Place main charge in designed quantity.</li>
                <li>Protect detonator leads or shock tube from damage.</li>
                <li>Stem holes properly with suitable non-inflammable stemming material.</li>
                <li>Remove surplus explosive from vicinity of shot.</li>
            </ol>

            <p><u><b>Before firing:</b></u></p>
            <ol>
                <li>Connect circuit or shock tube system as per design.</li>
                <li>For electric firing, test circuit with approved circuit tester.</li>
                <li>Keep exploder disconnected and key with shot-firer till firing time.</li>
                <li>Withdraw all persons from danger area.</li>
                <li>Guard all entrances and give warning signal.</li>
                <li>Shot-firer takes proper shelter at safe distance.</li>
            </ol>

            <p><u><b>Firing and after firing:</b></u></p>
            <ol>
                <li>After final checking, fire the shot.</li>
                <li>Disconnect exploder from cable.</li>
                <li>Wait for prescribed time.</li>
                <li>Allow smoke, dust and fumes to clear.</li>
                <li>Shot-firer first inspects place for misfire, loose rock and roof condition.</li>
                <li>Make place safe and then give all-clear signal.</li>
                <li>If misfire occurs, fence place, inform authority and deal with misfire only as per regulations.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Check, Charge, Stem, Test,<br>
                Guard, Warn, Shelter, Fire, Inspect
            </div>
        `
    },
    {
        question: `5. Write the safety precautions to be followed during Blasting.`,
        answer: `
            <p><u><b>General precautions:</b></u></p>
            <ol>
                <li>Blasting should be done only by authorised and competent shot-firer.</li>
                <li>Use only approved explosive and detonator.</li>
                <li>In gassy coal mine, use only permitted explosive and permitted detonator.</li>
                <li>No smoking, naked flame or unauthorised person near blasting place.</li>
                <li>Keep detonators separate from explosive during storage, transport and till priming.</li>
                <li>Do not use damaged, wet or deteriorated explosive.</li>
            </ol>

            <p><u><b>Charging precautions:</b></u></p>
            <ol>
                <li>Test gas and check ventilation in underground coal mine.</li>
                <li>Check burden, spacing, hole depth, cracks and free face.</li>
                <li>Do not drill near charged hole or misfired hole.</li>
                <li>Use correct primer or booster where required.</li>
                <li>Stem hole properly. Coal dust should never be used as stemming.</li>
                <li>Remove surplus explosive before firing.</li>
            </ol>

            <p><u><b>Firing precautions:</b></u></p>
            <ol>
                <li>Test electric circuit with approved tester only.</li>
                <li>Keep exploder key with shot-firer.</li>
                <li>Guard all entrances and withdraw persons to safe distance.</li>
                <li>Give proper warning signal before firing.</li>
                <li>Take proper shelter before firing.</li>
                <li>Avoid electric blasting during lightning and control stray current risk.</li>
            </ol>

            <p><u><b>After blasting:</b></u></p>
            <ol>
                <li>Wait for prescribed time before re-entry.</li>
                <li>Allow blasting fumes to clear by ventilation.</li>
                <li>Inspect for misfire, loose rock and roof condition.</li>
                <li>Give all-clear signal only after inspection.</li>
                <li>Never pull detonator leads, remove stemming or bore out charged or misfired hole.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Authorised man, Gas test,<br>
                Guarding, Warning, Shelter, Inspection
            </div>
        `
    },
    {
        question: `6. Calculate the Explosive Quantity and Powder Factor with examples.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Explosive quantity is calculated from rock volume and powder factor, or from charge length and linear charge in hole.</p>

            <p><u><b>Important formulas:</b></u></p>
            <ol>
                <li>Rock volume per hole, V = B x S x H</li>
                <li>Rock tonnes per hole = V x density of rock</li>
                <li>Powder factor in kg/m³ = Explosive per hole Q / V</li>
                <li>Powder factor in tonne/kg = Rock tonnes per hole / Q</li>
                <li>If powder factor is given in kg/m³, Q = Powder factor x V</li>
                <li>Total explosive = Q x number of holes</li>
            </ol>

            <p>Here B = burden, S = spacing, H = bench height and Q = explosive per hole.</p>

            <p><u><b>Example 1, powder factor calculation:</b></u></p>
            <p>Given B = 3 m, S = 4 m, H = 10 m, rock density = 2.5 tonne/m³, explosive per hole = 60 kg and number of holes = 20.</p>
            <ol>
                <li>V = 3 x 4 x 10 = 120 m³ per hole</li>
                <li>Rock per hole = 120 x 2.5 = 300 tonne</li>
                <li>Powder factor = 60 / 120 = 0.5 kg/m³</li>
                <li>Powder factor in tonne/kg = 300 / 60 = 5 tonne/kg</li>
                <li>Total explosive = 60 x 20 = 1200 kg</li>
                <li>Total rock broken = 120 x 20 = 2400 m³</li>
            </ol>

            <p><u><b>Example 2, explosive quantity from hole loading:</b></u></p>
            <p>Given hole diameter d = 100 mm = 0.10 m, explosive density = 800 kg/m³, bench height = 10 m, subdrill = 1 m and stemming length = 3 m.</p>
            <ol>
                <li>Hole depth L = 10 + 1 = 11 m</li>
                <li>Charge length Lc = 11 - 3 = 8 m</li>
                <li>Linear charge q = π/4 x d² x explosive density</li>
                <li>q = 3.14/4 x 0.10² x 800 = 6.28 kg/m</li>
                <li>Explosive per hole Q = q x Lc = 6.28 x 8 = 50.24 kg</li>
            </ol>

            <p>If B = 3 m, S = 4 m and H = 10 m, then V = 120 m³.</p>
            <p>Powder factor = 50.24 / 120 = 0.42 kg/m³ approximately.</p>

            <p>These are only calculation examples. Final explosive quantity is fixed by approved blast design and authorised shot-firer.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                V = B x S x H<br>
                Powder Factor = Q / V
            </div>
        `
    },
    {
        question: `**7. Explain the Electric Shot Firing Circuit with a diagram.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Electric shot firing circuit is arrangement of exploder, firing cable, connecting wires and electric detonators through which firing current reaches detonators.</p>

            <p><u><b>Main parts:</b></u></p>
            <ol>
                <li><b>Exploder:</b> Supplies firing current.</li>
                <li><b>Firing cable:</b> Connects exploder to detonator circuit.</li>
                <li><b>Connecting wires and leg wires:</b> Connect detonators in circuit.</li>
                <li><b>Electric detonators:</b> Receive current and initiate charge after instant or delay time.</li>
                <li><b>Circuit tester:</b> Checks continuity and resistance before exploder is connected.</li>
            </ol>

            <p><u><b>Types of circuit:</b></u></p>
            <ol>
                <li><b>Series circuit:</b> All detonators are connected one after another in single line. Same current passes through all detonators. Total resistance = cable resistance + n x resistance of one detonator. Testing is simple, but one open circuit can cause misfire.</li>
                <li><b>Parallel circuit:</b> All detonators are connected across two main wires. Voltage is same across detonators and current divides between them. Total resistance is low, but exploder must supply higher total current.</li>
                <li><b>Series-parallel circuit:</b> Detonators are made in series groups and groups are connected in parallel. Each series group should have equal resistance so current divides equally.</li>
            </ol>

            <p><u><b>Working:</b></u></p>
            <ol>
                <li>Circuit continuity and resistance are checked with approved circuit tester.</li>
                <li>Exploder is connected only at firing time after guarding, warning and shelter.</li>
                <li>Exploder sends current through cable and detonator circuit.</li>
                <li>Bridge wire in each detonator becomes hot.</li>
                <li>Instantaneous detonator fires immediately. Delay detonator fires after its delay time.</li>
            </ol>

            <p><u><b>Safety points:</b></u></p>
            <ol>
                <li>Use detonators of same make and type in one circuit.</li>
                <li>Check total resistance before firing.</li>
                <li>Protect cable and joints from damage and water leakage.</li>
                <li>Keep exploder disconnected and key with shot-firer till firing time.</li>
                <li>Control stray current, static electricity and lightning risk.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Exploder, Cable, Detonators<br>
                Series, Parallel, Series-Parallel
            </div>
        `
    },
    {
        question: `8. Write the advantages and uses of Non-Electric Detonators.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Non-electric detonator is initiated by shock wave travelling through shock tube, not by electric current through leg wires. It is commonly called NONEL type system.</p>

            <p><u><b>Advantages:</b></u></p>
            <ol>
                <li>Safe from stray current, static electricity, radio frequency and electromagnetic interference.</li>
                <li>Lightning risk is much less than electric detonator system.</li>
                <li>Large number of holes can be fired in one blast.</li>
                <li>Many delay combinations can be made by downhole detonators and surface connectors.</li>
                <li>Sequence of firing can be designed easily for better fragmentation.</li>
                <li>Ground vibration, air blast and flyrock can be controlled by proper delay timing.</li>
                <li>Shock tube is light, flexible and easy to handle.</li>
                <li>Water resistance is generally better than electric leg wire connection.</li>
                <li>Noise is less than detonating cord system.</li>
                <li>Point initiation reduces chance of explosive desensitisation.</li>
            </ol>

            <p><u><b>Uses:</b></u></p>
            <ol>
                <li>Opencast bench blasting in coal and metal mines.</li>
                <li>Quarrying and stone blasting.</li>
                <li>Underground development and tunnelling where permitted.</li>
                <li>Construction excavation and road cutting.</li>
                <li>Large blasts where many holes and many delays are required.</li>
                <li>Wet holes and areas near power lines or radio frequency source.</li>
                <li>Controlled blasting where vibration and flyrock control is important.</li>
            </ol>

            <p>Limitation is that continuity cannot be tested like electric circuit, so shock tube should be protected from cut, kink and damage.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Shock tube, no current tension<br>
                बड़े blast के लिए best
            </div>
        `
    },
    {
      question: `<P style="color: brown;"> <b>4 to 7</b> Unit: Breaking Ground in Development</p>`,
      answer: ``,
    },
    
    {
        question: `1. What is Breaking Ground in Development?`,
        answer: `
            <p>Breaking ground in development means breaking solid rock or coal at the face of heading, drift, level or other development opening to advance the drivage.</p>
            <p>Development face has only one free face, so rock is highly confined. First cut holes are fired to make an opening or void. This gives additional free face or relief to easer and perimeter holes.</p>
            <p>Wedge cut, burn cut, drag cut, fan cut, pyramid cut and Coromant cut are used for breaking ground in development.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Solid face तोड़ना<br>
                Cut से relief बनाना
            </div>
        `
    },
    {
        question: `2. What are the conditions affecting the results of Blasting?`,
        answer: `
            <ol>
                <li><b>Rock condition:</b> Hardness, joints, bedding, cracks, faults and water affect breakage.</li>
                <li><b>Free face and cut:</b> Proper free face gives relief and better fragmentation.</li>
                <li><b>Burden and spacing:</b> Too large burden gives poor breakage and vibration. Too small burden gives flyrock.</li>
                <li><b>Hole pattern:</b> Hole diameter, depth, direction, spacing and drilling accuracy affect result.</li>
                <li><b>Explosive:</b> Type, quantity, strength, velocity of detonation and water resistance of explosive are important.</li>
                <li><b>Charge and stemming:</b> Correct charge distribution and proper stemming improve energy utilisation.</li>
                <li><b>Initiation and delay:</b> Correct primer position and delay sequence give proper firing order.</li>
                <li><b>Face size and shape:</b> Large and confined face needs more holes and proper cut.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Rock, Free face, Burden,<br>
                Explosive, Stemming, Delay
            </div>
        `
    },
    {
        question: `***3. What is Direct Initiation?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br>

            <p>Direct initiation is the method in which primer cartridge is placed at the collar end of explosive charge, nearest to entrance of shot hole.</p>
            <p>Active end of detonator points inward, towards bottom of hole and main charge. Detonation travels from collar side towards bottom of hole.</p>
            <p>It is simple in charging because primer is placed last, above main charge and below stemming.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Primer ऊपर, detonator नीचे की तरफ<br>
                Direct initiation
            </div>
        `
    },
    {
        question: `***4. What is Indirect Initiation?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br>

            <p>Indirect initiation is the method in which primer cartridge is placed at bottom end of explosive charge, farthest from entrance of shot hole.</p>
            <p>Active end of detonator points towards collar or open head of hole. Detonation travels from bottom towards collar.</p>
            <p>It is also called bottom initiation. It gives good breakage at toe because initiation starts from most confined part of hole.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Primer नीचे, detonator ऊपर की तरफ<br>
                Indirect initiation
            </div>
        `
    },
    {
        question: `5. Differentiate between Direct Initiation and Indirect Initiation.`,
        answer: `
            <ol>
                <li><b>Primer position:</b> Direct initiation me primer collar side hota hai. Indirect initiation me primer bottom side hota hai.</li>
                <li><b>Detonator direction:</b> Direct me active end hole ke bottom ki taraf hota hai. Indirect me active end collar ki taraf hota hai.</li>
                <li><b>Detonation direction:</b> Direct me detonation collar se bottom ki taraf jata hai. Indirect me bottom se collar ki taraf jata hai.</li>
                <li><b>Charging:</b> Direct initiation charging me simple hai. Indirect initiation me primer pehle dalna padta hai aur leads charge ke saath rehte hain.</li>
                <li><b>Toe breakage:</b> Indirect initiation me toe breakage generally better hota hai.</li>
                <li><b>Lead damage:</b> Indirect initiation me detonator leads damage hone ka chance comparatively zyada rehta hai.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Direct = ऊपर से नीचे<br>
                Indirect = नीचे से ऊपर
            </div>
        `
    },
    {
        question: `6. What is the importance of Cut in Development Drivage?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li>Cut creates initial void or opening in solid face.</li>
                <li>It provides additional free face to other holes.</li>
                <li>It reduces confinement of rock.</li>
                <li>Easer and perimeter holes break easily towards cut.</li>
                <li>Advance or pull per round improves.</li>
                <li>Fragmentation becomes better and boulders reduce.</li>
                <li>Explosive energy is utilised properly.</li>
                <li>Without proper cut, face may remain unbroken and sockets may be left.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Cut = दूसरा free face<br>
                Cut अच्छा, pull अच्छा
            </div>
        `
    },
    {
        question: `7. What is a Drilling Pattern?`,
        answer: `
            <p>Drilling pattern is planned arrangement of blast holes on face with fixed number, position, spacing, depth and direction of holes.</p>
            <p>It is designed according to size and shape of opening, rock condition, explosive used and required advance.</p>
            <p>A drilling pattern generally contains cut holes, easer or stoping holes and perimeter holes. In heading, roof holes, side holes and lifter holes are also included.</p>
            <p>Good drilling pattern gives proper fragmentation, required profile, less overbreak and good advance per round.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Hole कहाँ, कितने,<br>
                कितने गहरे, किस direction में
            </div>
        `
    },
    {
        question: `****8. Describe the Rectangular Shaft Drilling Pattern.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>In rectangular shaft, holes are arranged in rows parallel to sides of shaft, following rectangular shape of section.</p>
            <ol>
                <li><b>Cut holes:</b> Wedge cut or V-cut is commonly used near centre, generally along longer axis of shaft. Step cut may be used in special condition.</li>
                <li><b>Easer holes:</b> Holes around cut enlarge the opening made by cut.</li>
                <li><b>Perimeter holes:</b> Holes near sides and corners maintain rectangular profile of shaft.</li>
                <li><b>Firing sequence:</b> Cut holes fire first, then easer holes and perimeter holes fire last.</li>
                <li>Corner holes need special care to avoid underbreak at corners.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Rectangular shaft<br>
                Centre me wedge cut, side me rows
            </div>
        `
    },
    {
        question: `***9. Describe the Circular Shaft Drilling Pattern.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>In circular shaft, holes are arranged in concentric rings around centre of shaft.</p>
            <ol>
                <li><b>Cut holes:</b> Pyramid cut or cone cut is commonly used at centre.</li>
                <li><b>Easer rings:</b> One or more rings around cut enlarge central opening.</li>
                <li><b>Perimeter or cropper ring:</b> Outer ring near shaft wall maintains circular profile.</li>
                <li>Number of holes increases from inner ring to outer ring, approximately in ratio 1:2:3 or 1:2:3:4.</li>
                <li><b>Firing sequence:</b> Centre cut fires first and firing proceeds ring by ring towards outside.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Circular shaft<br>
                Centre pyramid cut, चारों तरफ rings
            </div>
        `
    },
    {
        question: `10. Compare Rectangular and Circular Shaft Drilling Patterns.`,
        answer: `
            <ol>
                <li><b>Section:</b> Rectangular pattern is used for rectangular shaft. Circular pattern is used for circular shaft.</li>
                <li><b>Hole arrangement:</b> Rectangular pattern me holes sides ke parallel rows me hote hain. Circular pattern me holes concentric rings me hote hain.</li>
                <li><b>Cut:</b> Rectangular shaft me wedge cut common hai. Circular shaft me pyramid cut ya cone cut common hai.</li>
                <li><b>Perimeter:</b> Rectangular pattern me side aur corner holes important hote hain. Circular pattern me outer ring profile maintain karta hai.</li>
                <li><b>Burden:</b> Circular pattern me burden aur spacing zyada uniform rehta hai. Rectangular pattern me corners par burden control mushkil hota hai.</li>
                <li><b>Profile:</b> Circular pattern se smooth circular profile milta hai. Rectangular pattern se rectangular profile maintain karna padta hai.</li>
                <li><b>Firing:</b> Dono me cut pehle, easer beech me aur perimeter holes last me fire hote hain.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Rectangular = rows + wedge cut<br>
                Circular = rings + pyramid cut
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Unit: Wedge Cut, Burn Cut, Coromant Cut</p>`,
      answer: ``,
    },
    ,
    {
        question: `***11. What is a Wedge Cut? Explain with a diagram.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Wedge cut is a cut in which pairs of holes are drilled at an angle from opposite sides of the face towards the centre.</p>
            <p>Collars of holes are separated at face, but their toes come close to each other near centre line at back of cut. These holes form a V shape or wedge shape.</p>
            <p>Cut holes are fired first. Wedge-shaped rock is thrown out and a cavity is formed. Then easer and perimeter holes break towards this cavity.</p>
            <p>It is commonly used in uniform, hard and thickly bedded rock.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                दोनों side से inclined holes<br>
                Centre में V shape
            </div>
        `
    },
    {
        question: `12. Write the advantages and disadvantages of Wedge Cut.`,
        answer: `
            <p><b>Advantages:</b></p>
            <ol>
                <li>Less number of cut holes are required.</li>
                <li>Explosive consumption is comparatively less.</li>
                <li>Large cavity is formed after firing.</li>
                <li>Rock is thrown out easily.</li>
                <li>Very high drilling accuracy is not required.</li>
                <li>It gives good result in hard and uniform rock.</li>
            </ol>

            <p><b>Disadvantages:</b></p>
            <ol>
                <li>It needs sufficient width of face for inclined drilling.</li>
                <li>Advance or pull per round is limited by width of heading.</li>
                <li>It is not suitable for very narrow heading.</li>
                <li>Angled drilling is difficult with mechanised jumbo.</li>
                <li>Hole length is more than actual advance obtained.</li>
                <li>Wrong angle or toe position gives poor cut and sockets.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Wedge = कम hole, बड़ा cavity<br>
                लेकिन width ज्यादा चाहिए
            </div>
        `
    },
    {
        question: `***13. What is a Burn Cut?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Burn cut is a parallel hole cut in which a group of closely spaced holes is drilled straight and parallel to each other at centre of face.</p>
            <p>Some holes are charged heavily and some holes are left empty. Empty holes are called relief holes.</p>
            <p>Charged holes fire in sequence and break rock towards empty holes. Cavity gradually becomes larger and gives free face to easer holes.</p>
            <p>It is also called parallel hole cut.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Parallel holes<br>
                कुछ charged, कुछ empty
            </div>
        `
    },
    {
        question: `14. Write the advantages and disadvantages of Burn Cut.`,
        answer: `
            <p><b>Advantages:</b></p>
            <ol>
                <li>All holes are parallel, so drilling setting is simple.</li>
                <li>Deep pull can be obtained, nearly equal to hole depth.</li>
                <li>It is suitable for narrow heading and small section.</li>
                <li>Advance is not limited by width of face.</li>
                <li>Throw of rock is comparatively less.</li>
                <li>It is suitable for mechanised drilling by jumbo.</li>
            </ol>

            <p><b>Disadvantages:</b></p>
            <ol>
                <li>More number of holes are required.</li>
                <li>Explosive consumption is high.</li>
                <li>Very high drilling accuracy is required.</li>
                <li>Small deviation of holes can cause failure of cut.</li>
                <li>Empty relief holes increase drilling work.</li>
                <li>Wrong delay sequence may cause poor breakage and sockets.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Burn = deep pull<br>
                लेकिन accuracy बहुत चाहिए
            </div>
        `
    },
    {
        question: `***15. What is a Coromant Cut?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Coromant cut is a special type of parallel hole cut.</p>
            <p>In this cut, two large diameter holes, about 57 mm each, are drilled overlapping each other at centre of face and left uncharged. They form a slot like figure of 8.</p>
            <p>Six outer cut holes are placed at carefully calculated positions around this slot. All holes are parallel to each other.</p>
            <p>Outer cut holes and easer holes break towards central slot. It is in principle a double spiral cut.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                दो overlapping empty holes<br>
                बीच में 8 जैसा slot
            </div>
        `
    },
    {
        question: `16. Write the uses of Coromant Cut.`,
        answer: `
            <ol>
                <li>It is used in small tunnels, drifts and development headings.</li>
                <li>It is used where greater advance per round is required.</li>
                <li>It is used in hard and strong rock.</li>
                <li>It is used where face width is small and wedge cut is difficult.</li>
                <li>Central slot gives more relief to cut and easer holes.</li>
                <li>It is useful where parallel drilling is done with guide or template for accuracy.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                छोटा face, hard rock<br>
                ज्यादा advance के लिए Coromant
            </div>
        `
    },
    {
        question: `17. Differentiate between Wedge Cut and Burn Cut.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <ol>
                <li><b>Hole direction:</b> Wedge cut holes are inclined towards centre. Burn cut holes are parallel to each other.</li>
                <li><b>Empty holes:</b> Wedge cut has no empty relief hole. Burn cut has empty relief holes.</li>
                <li><b>Number of holes:</b> Wedge cut needs less holes. Burn cut needs more holes.</li>
                <li><b>Explosive:</b> Wedge cut consumes less explosive. Burn cut consumes more explosive.</li>
                <li><b>Pull:</b> Wedge cut pull is limited by face width. Burn cut can give deep pull.</li>
                <li><b>Face width:</b> Wedge cut needs wider face. Burn cut is suitable for narrow face.</li>
                <li><b>Drilling accuracy:</b> Wedge cut needs less accuracy. Burn cut needs very high accuracy.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Wedge = inclined, V shape<br>
                Burn = parallel, empty hole
            </div>
        `
    },
    {
        question: `18. Compare Burn Cut and Coromant Cut.`,
        answer: `
            <ol>
                <li><b>Type:</b> Both are parallel hole cuts.</li>
                <li><b>Relief:</b> Burn cut me kuch empty relief holes hote hain. Coromant cut me do overlapping large holes se central slot banta hai.</li>
                <li><b>Arrangement:</b> Burn cut me charged aur empty holes close group me hote hain. Coromant cut me six outer cut holes slot ke around calculated position par hote hain.</li>
                <li><b>Relief volume:</b> Coromant cut me central slot ke karan zyada relief milta hai.</li>
                <li><b>Advance:</b> Coromant cut se small section me comparatively greater advance mil sakta hai.</li>
                <li><b>Drilling:</b> Burn cut normal parallel drilling se ho sakta hai. Coromant cut me large overlapping holes aur template ya guide ki zarurat padti hai.</li>
                <li><b>Accuracy:</b> Dono me high drilling accuracy chahiye, lekin Coromant cut me hole position aur zyada carefully rakhna padta hai.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Burn = empty holes<br>
                Coromant = central slot
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Unit: Drag Cut, Fan Cut, Pyramid Cut</p>`,
      answer: ``,
    },
    ,
    {
        question: `19. What is a Drag Cut?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Drag cut is a half wedge cut in which holes are drilled in vertical plane at an angle to the cleavage planes.</p>
            <p>Holes are inclined towards roof or floor side and spread gradually like a vertical fan. On firing, rock breaks along cleavage planes and slot or cavity is formed.</p>
            <p>It is used in small sectional drifts, generally 1.8 to 2.4 m wide, where pull up to about 1 m is sufficient.</p>
            <p>It is suitable for soft, laminated rock and coal.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Drag = vertical half wedge<br>
                Cleavage के angle पर holes
            </div>
        `
    },
    {
        question: `20. Write the advantages and limitations of Drag Cut.`,
        answer: `
            <p><b>Advantages:</b></p>
            <ol>
                <li>It is suitable for small sectional drifts.</li>
                <li>It gives good result in soft and laminated rock.</li>
                <li>Rock breaks easily along cleavage planes.</li>
                <li>It is useful in coal drivage.</li>
                <li>Less number of delay rows are required.</li>
                <li>It is useful where space for centre cut is less.</li>
            </ol>

            <p><b>Limitations:</b></p>
            <ol>
                <li>Pull is small, generally up to about 1 m.</li>
                <li>More shot holes are required for same cross-sectional area.</li>
                <li>It is not suitable for hard rock.</li>
                <li>It is not suitable for large section and deep advance.</li>
                <li>Pattern has to be changed according to cleavage direction.</li>
                <li>Its performance is generally less than fan cut.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Drag = छोटा drift, soft rock<br>
                Pull सिर्फ लगभग 1 m
            </div>
        `
    },
    {
        question: `21. What is a Fan Cut?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Fan cut is a half wedge cut in which holes are drilled in horizontal plane in fan-like pattern across the face.</p>
            <p>Holes are of equal or increasing length and make increasing angle with the face. They are fired in succession according to their angle.</p>
            <p>First holes create relief and later holes break towards this relief. In this way, considerable part of face is broken before rest of round is fired.</p>
            <p>Each hole has to act mostly by itself, so charge in each hole is heavy.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Fan = horizontal half wedge<br>
                Holes पंखे की तरह फैले
            </div>
        `
    },
    {
        question: `22. Where is Fan Cut used?`,
        answer: `
            <ol>
                <li>It is used in laminated strata.</li>
                <li>It is mainly used in soft rock formation.</li>
                <li>It is used in narrow drive where only one drilling machine is employed.</li>
                <li>It is used where small advance per round is required.</li>
                <li>Depth of pull is generally limited to about 1.5 m.</li>
                <li>It is useful where rock breaks easily along bedding or lamination planes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Fan cut = laminated soft rock<br>
                Narrow drive, pull 1.5 m
            </div>
        `
    },
    {
        question: `23. Explain the principle of Pyramid Cut.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Pyramid cut is a double wedge cut. Wedge is formed in both horizontal and vertical planes.</p>
            <p>Four holes are drilled at corners of a square, generally 0.7 to 1 m side, near centre of face. Holes are inclined inwards and almost meet at a point at back of cut.</p>
            <p>These holes outline a pyramid-shaped volume of rock. On firing, pyramid-shaped rock is thrown out and cavity is formed.</p>
            <p>Easer and perimeter holes then break towards this cavity. It is also called diamond cut. Cone cut is its modified form.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Square के चार corners से holes<br>
                पीछे एक point पर मिलते हैं
            </div>
        `
    },
    {
        question: `24. What are the advantages and disadvantages of Pyramid Cut?`,
        answer: `
            <p><b>Advantages:</b></p>
            <ol>
                <li>It gives good result in uniform, hard and thickly bedded rock.</li>
                <li>Charge is concentrated near centre of cut.</li>
                <li>Large cavity is formed after firing.</li>
                <li>Less holes are required than burn cut.</li>
                <li>It is suitable for shaft sinking and raise driving.</li>
                <li>Breakage is symmetrical around centre.</li>
            </ol>

            <p><b>Disadvantages:</b></p>
            <ol>
                <li>Pull is limited to about half width of drift.</li>
                <li>Exact direction and angle of four holes are difficult to maintain.</li>
                <li>It is not suitable for deep advance.</li>
                <li>Hole length is more than actual advance obtained.</li>
                <li>Wrong toe position gives poor cut and sockets.</li>
                <li>Machine setting for definite direction of holes is difficult in horizontal heading.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Pyramid = hard rock, shaft<br>
                Pull width का लगभग आधा
            </div>
        `
    },
    {
        question: `25. Differentiate between Fan Cut and Pyramid Cut.`,
        answer: `
            <ol>
                <li><b>Pattern:</b> Fan cut is half wedge cut. Pyramid cut is double wedge cut.</li>
                <li><b>Hole arrangement:</b> Fan cut holes spread like fan in horizontal plane. Pyramid cut holes are drilled at corners of square and converge to a point.</li>
                <li><b>Rock condition:</b> Fan cut is used in laminated and mostly soft rock. Pyramid cut is used in uniform, hard and thickly bedded rock.</li>
                <li><b>Pull:</b> Fan cut pull is generally up to 1.5 m. Pyramid cut pull is about half width of drift.</li>
                <li><b>Charge:</b> Fan cut me each hole me heavy charge lagta hai. Pyramid cut me charge centre ke paas concentrated hota hai.</li>
                <li><b>Use:</b> Fan cut narrow drive me use hota hai. Pyramid cut shaft sinking aur raise driving me zyada use hota hai.</li>
                <li><b>Drilling:</b> Pyramid cut me four holes ki exact direction maintain karna zyada mushkil hai.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Fan = half wedge, soft laminated<br>
                Pyramid = double wedge, hard rock
            </div>
        `
    },
    {
        question: `26. Make a comparative study of different Drilling Patterns.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <table border="1" cellpadding="5" cellspacing="0" style="width:100%; border-collapse:collapse;">
                <tr>
                    <th>Pattern</th>
                    <th>Hole Arrangement</th>
                    <th>Suitable Condition</th>
                    <th>Main Remark</th>
                </tr>
                <tr>
                    <td><b>Wedge Cut</b></td>
                    <td>Inclined hole pairs converge towards centre line</td>
                    <td>Hard and uniform rock</td>
                    <td>Less holes, pull limited by face width</td>
                </tr>
                <tr>
                    <td><b>Burn Cut</b></td>
                    <td>Parallel charged and empty holes</td>
                    <td>Hard rock, narrow heading</td>
                    <td>Deep pull, high drilling accuracy needed</td>
                </tr>
                <tr>
                    <td><b>Coromant Cut</b></td>
                    <td>Parallel holes with central slot of two overlapping empty holes</td>
                    <td>Small heading, hard rock</td>
                    <td>Greater advance, design is complex</td>
                </tr>
                <tr>
                    <td><b>Drag Cut</b></td>
                    <td>Half wedge in vertical plane</td>
                    <td>Small drift, soft laminated rock</td>
                    <td>Pull up to about 1 m</td>
                </tr>
                <tr>
                    <td><b>Fan Cut</b></td>
                    <td>Half wedge in horizontal plane, fan-like holes</td>
                    <td>Laminated soft strata, narrow drive</td>
                    <td>Pull up to about 1.5 m, heavy charge</td>
                </tr>
                <tr>
                    <td><b>Pyramid Cut</b></td>
                    <td>Double wedge, square corner holes converge to point</td>
                    <td>Hard uniform rock, shaft and raise</td>
                    <td>Pull about half width of drift</td>
                </tr>
            </table>

            <p>Selection of drilling pattern depends on rock condition, size of section, required pull and drilling equipment available.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Wedge, Pyramid = inclined<br>
                Burn, Coromant = parallel<br>
                Drag, Fan = half wedge
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Unit: Jack Hammer, Air Leg, Drifter</p>`,
      answer: ``,
    }, 
    {
        question: `***27. Explain the construction and working of a Jack Hammer.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Jack hammer is a light, hand-held, compressed air operated percussive rock drill. It is also called sinker. It is mainly used for downward and inclined holes up to about 3 m depth.</p>

            <p><b>Construction:</b></p>
            <ol>
                <li><b>Back head and handle:</b> Operator holds drill from handle. Throttle valve controls compressed air.</li>
                <li><b>Cylinder:</b> Hammer piston moves forward and backward inside cylinder.</li>
                <li><b>Valve chest and distributing valve:</b> It sends compressed air alternately to back and front side of piston.</li>
                <li><b>Rotation mechanism:</b> Rifle bar, rifle nut, ratchet ring and pawls rotate drill steel by small angle.</li>
                <li><b>Front head and chuck:</b> Chuck holds shank of drill steel.</li>
                <li><b>Drill steel and bit:</b> Bit strikes rock and makes hole.</li>
            </ol>

            <p><b>Working:</b></p>
            <ol>
                <li>Compressed air enters through throttle valve.</li>
                <li>Distributing valve sends air behind piston, so piston moves forward fast and strikes shank of drill steel.</li>
                <li>Blow passes through drill steel to bit and bit crushes rock.</li>
                <li>Valve then sends air to front side of piston and piston returns back.</li>
                <li>During return stroke, rifle bar and pawl mechanism rotates drill steel by small angle, so bit strikes fresh rock surface.</li>
                <li>Air or water flushing removes rock cuttings from hole.</li>
                <li>Feed is given by weight of drill, operator pressure or air leg.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Jack hammer = हवा से piston<br>
                आगे blow, पीछे rotation
            </div>
        `
    },
    {
        question: `28. Differentiate between a Jack Hammer and a Drifter.`,
        answer: `
            <ol>
                <li><b>Size and weight:</b> Jack hammer is light, about 20 to 25 kg. Drifter is heavy, about 34 to 140 kg.</li>
                <li><b>Mounting:</b> Jack hammer is hand-held or used with air leg. Drifter is mounted on column and arm, feed shell or jumbo.</li>
                <li><b>Direction:</b> Jack hammer is mainly used for downward and inclined holes. Drifter is used for horizontal, inclined, upward and downward holes.</li>
                <li><b>Hole size:</b> Jack hammer drills small diameter holes, about 35 to 50 mm. Drifter can drill larger diameter holes, up to about 113 mm.</li>
                <li><b>Depth:</b> Jack hammer is used for short holes up to about 3 m. Drifter is used for deeper holes.</li>
                <li><b>Feed:</b> Jack hammer feed is by operator or air leg. Drifter feed is mechanical and more uniform.</li>
                <li><b>Use:</b> Jack hammer is used in small drifts and stoping. Drifter is used in tunnels, drifts and development headings.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Jack hammer = हल्का, हाथ में<br>
                Drifter = भारी, mounted
            </div>
        `
    },
    {
        question: `****29. What is an Air Leg? Write its uses.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Air leg is a compressed air operated telescopic leg attached with rock drill. It is also called pusher leg or jack leg.</p>
            <p>It consists of cylinder, piston rod, control valve and foot piece. When compressed air is admitted, piston rod extends and pushes drill towards face.</p>

            <p><b>Uses:</b></p>
            <ol>
                <li>It supports weight of rock drill.</li>
                <li>It gives feed force to drill steel and bit.</li>
                <li>It helps in drilling horizontal and inclined holes.</li>
                <li>It keeps bit in contact with rock face.</li>
                <li>It reduces physical labour and fatigue of operator.</li>
                <li>It helps in maintaining direction and alignment of hole.</li>
                <li>By retracting leg, drill can be pulled back for changing drill steel.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Air leg = drill का सहारा<br>
                आगे धक्का भी देता है
            </div>
        `
    },
    {
        question: `30. What is the function of an Air-line Lubricator?`,
        answer: `
            <p>Air-line lubricator is fitted in compressed air hose near rock drill. It is also called line oiler.</p>
            <ol>
                <li>It mixes controlled quantity of oil with compressed air.</li>
                <li>Oil goes to drill in form of fine mist with air stream.</li>
                <li>It lubricates piston, cylinder, valve and rotation mechanism.</li>
                <li>It reduces friction and wear of moving parts.</li>
                <li>It prevents rusting and seizure of piston.</li>
                <li>It increases life and efficiency of rock drill.</li>
                <li>Oil level and oil feed rate should be checked regularly.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Lubricator = हवा के साथ तेल<br>
                Drill के अंदर oil mist
            </div>
        `
    },
    {
        question: `****31. What is a Drifter? Explain its working principle.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Drifter is a heavy percussive rock drill mounted on column and arm, feed shell or drilling jumbo. It is mainly used for drilling horizontal holes in tunnels and drifts, but inclined and vertical holes can also be drilled.</p>

            <p><b>Working principle:</b></p>
            <ol>
                <li>Drifter works on rotary-percussive principle.</li>
                <li>Compressed air or hydraulic power moves piston forward and backward at high speed.</li>
                <li>Piston strikes shank adapter or drill steel and sends shock wave to bit.</li>
                <li>Bit crushes and chips rock at bottom of hole.</li>
                <li>Rotation mechanism turns drill steel by small angle between blows, so bit strikes fresh rock surface.</li>
                <li>Feed mechanism pushes drifter forward and keeps bit pressed against rock.</li>
                <li>Water or air flushing removes cuttings from hole.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Drifter = mounted heavy drill<br>
                Blow + rotation + feed
            </div>
        `
    },
    {
        question: `***32. Write the names of the main parts of a Pneumatic Rock Drill.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <ol>
                <li><b>Handle</b> - for holding drill</li>
                <li><b>Throttle valve</b> - for controlling compressed air</li>
                <li><b>Back head</b> - rear part of drill</li>
                <li><b>Valve chest</b> - houses distributing valve</li>
                <li><b>Distributing valve</b> - sends air to both sides of piston</li>
                <li><b>Cylinder</b> - piston moves inside it</li>
                <li><b>Hammer piston</b> - gives blow to drill steel</li>
                <li><b>Rifle bar</b> - helps in rotation</li>
                <li><b>Rifle nut</b> - works with rifle bar</li>
                <li><b>Ratchet ring and pawls</b> - give step-by-step rotation</li>
                <li><b>Front head</b> - front part of drill</li>
                <li><b>Chuck</b> - holds drill steel shank</li>
                <li><b>Drill steel</b> - transmits blow to bit</li>
                <li><b>Bit</b> - breaks rock</li>
                <li><b>Air and water flushing arrangement</b> - removes cuttings</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पीछे handle-valve<br>
                बीच में piston-cylinder<br>
                आगे chuck-steel-bit
            </div>
        `
    },
    {
      question: `<P style="color: brown;">Unit: Shaft Sinking Methods</p>`,
      answer: ``,
    },
    {
        question: `33. What is Shaft Sinking?`,
        answer: `
            <p>Shaft sinking is the work of excavating a vertical or inclined opening from surface to underground mineral deposit.</p>
            <p>Shaft is used for conveyance of men and materials, hoisting ore and waste, ventilation and pumping of water.</p>
            <p>In ordinary method, cycle of drilling, blasting, mucking and lining is repeated. Water is pumped out and temporary support is given to shaft sides.</p>
            <p>When ground is loose, unstable or excessively watery, special methods of shaft sinking are adopted.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Shaft sinking = surface से नीचे shaft खोदना<br>
                Drilling, blasting, mucking, lining
            </div>
        `
    },
    {
        question: `***34. Describe the Piling Method.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Piling method is also called sheet piling. It is used for sinking through loose deposits of sand, mud or alluvium near surface up to about 20 m depth.</p>
            <ol>
                <li>Interlocking steel piles, 6 to 10 m long, are set up at surface to form a ring.</li>
                <li>Piles are hammered down in rotation, each pile being driven few metres at a time.</li>
                <li>Additional length is obtained by welding or riveting two or three piles.</li>
                <li>Ground enclosed by piles is excavated and removed.</li>
                <li>Bottom ends of piles are kept sufficiently ahead of excavation to prevent inrush of water or loose sand.</li>
                <li>When strong rock is reached, permanent lining is constructed and normal sinking is continued.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Piling = steel piles की ring<br>
                Loose ground, depth 20 m तक
            </div>
        `
    },
    {
        question: `***35. What is the Caisson Method?`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>In caisson method, a cylindrical drum or lining is built at surface and it sinks gradually as ground inside it is excavated.</p>
            <p>It is of three types:</p>
            <ol>
                <li><b>Sinking drum or open caisson:</b> Cylindrical brickwork, 0.3 to 0.4 m thick, is built over mild steel ring having steel cutting shoe. Drum sinks by its own weight and brickwork is added at top.</li>
                <li><b>Forced drop shaft:</b> Hydraulic rams force cast iron drum downwards. It is used in alternate tough and loose ground up to about 60 m depth.</li>
                <li><b>Pneumatic caisson:</b> Compressed air is used in working chamber to keep back water and sand.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Caisson = drum नीचे धंसता है<br>
                अंदर की मिट्टी निकालते हैं
            </div>
        `
    },
    {
        question: `***36. Explain the working procedure of the Pneumatic Caisson Method.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>This method is adopted where ground may fill up shaft or there is considerable inrush of water under small head.</p>
            <ol>
                <li>Lower portion of drum is converted into working chamber by partition, 1.8 to 2 m above cutting shoe.</li>
                <li>Air lock is mounted on partition for passage of men and material.</li>
                <li>Compressed air is led into working chamber at pressure slightly more than surrounding water pressure.</li>
                <li>Compressed air keeps back water and sand, so excavation is done in dry condition.</li>
                <li>Men enter and excavated material is removed through air lock.</li>
                <li>As material below cutting shoe is removed, caisson sinks by its own weight. Lining is added at top.</li>
                <li>Air pressure is increased with depth according to water head.</li>
                <li>Air pressure limit is about 4 kgf/cm², so this method cannot be used for depth more than about 30 m.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Pneumatic caisson = हवा का दबाव<br>
                पानी बाहर, अंदर dry excavation
            </div>
        `
    },
    {
        question: `***37. Explain the principle of the Freezing Method.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Freezing method is used in unstable or friable strata with heavy inrush of water or running sand with water.</p>
            <p>Principle is to form a large block or wall of frozen ground around shaft. Frozen wall is strong and impervious, so it prevents influx of water into shaft.</p>
            <ol>
                <li>Holes, usually 150 mm diameter, are drilled at 2.2 to 3 m intervals around shaft.</li>
                <li>Special tubes are inserted in holes and holes are kept vertical.</li>
                <li>Cold brine, solution of calcium chloride, is circulated through tubes.</li>
                <li>Brine extracts heat from surrounding strata and ice wall of sufficient thickness is formed.</li>
                <li>Sinking and lining are carried out in normal way inside frozen wall.</li>
                <li>After lining, thawing is done by sending hot brine through same holes.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Freezing = चारों तरफ ice wall<br>
                Cold brine घुमाते हैं
            </div>
        `
    },
    {
        question: `38. Write the advantages and disadvantages of the Freezing Method.`,
        answer: `
            <p><b>Advantages:</b></p>
            <ol>
                <li>It is suitable for unstable, watery strata and running sand.</li>
                <li>Ice wall supports ground and stops water inflow.</li>
                <li>Sinking can be done in comparatively dry and safe condition.</li>
                <li>It can be used where ordinary method and cementation fail.</li>
                <li>Normal sinking and lining can be done inside frozen wall.</li>
            </ol>

            <p><b>Disadvantages:</b></p>
            <ol>
                <li>It is very costly method.</li>
                <li>Refrigeration plant and large power are required.</li>
                <li>Long time is required for formation of ice wall.</li>
                <li>Skilled supervision and accurate vertical drilling are necessary.</li>
                <li>Excavation in frozen ground is hard and slow.</li>
                <li>Fast flowing groundwater may delay or prevent freezing.</li>
                <li>Thawing may cause settlement and extra pressure on lining.</li>
                <li>It is rarely used in India.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Freezing = safe लेकिन महंगा<br>
                Time और power ज्यादा
            </div>
        `
    },
    {
        question: `39. What is the Cementation Process?`,
        answer: `
            <p>Cementation process is method of treating ground around shaft by injecting cement slurry under pressure through boreholes.</p>
            <p>Cement slurry enters fissures, cracks and cavities and seals them after setting. Ground becomes strong and less pervious to water.</p>
            <p>It is particularly used in fissured water-bearing strata, except running sand or loose ground. It can be used even when inrush of water is heavy.</p>
            <p>Its objectives are to stabilise collapsing ground, reduce groundwater inflow, avoid flooding and prevent sand boiling.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Cementation = fissures में cement<br>
                पानी का रास्ता बंद
            </div>
        `
    },
    {
        question: `****40. Explain the method of Shaft Sinking by the Cementation Process.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <ol>
                <li>Holes are drilled around proposed shaft according to ground condition.</li>
                <li>Slurry of cement and water is injected under pressure through holes.</li>
                <li>Injection is continued till fissures and cavities are completely sealed.</li>
                <li>Water-cement ratio is changed according to requirement.</li>
                <li>High injection pressure, up to about 300 kgf/cm², may be used in suitable strata.</li>
                <li>Treatment is generally done in two phases, one before sinking and other after shaft lining.</li>
                <li>In some rocks, pre-silicatisation is done first with silicate of soda and aluminium sulphate to help passage of cement.</li>
                <li>After cementation, shaft sinking proceeds in usual manner with less water inflow.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले borehole, फिर cement injection<br>
                उसके बाद normal sinking
            </div>
        `
    },
    {
        question: `41. Compare the Pneumatic Caisson Method and the Freezing Method.`,
        answer: `
            <ol>
                <li><b>Principle:</b> Pneumatic caisson me compressed air water ko peeche rakhti hai. Freezing method me ice wall water ko rokti hai.</li>
                <li><b>Ground condition:</b> Pneumatic caisson small head ke water inrush ke liye hai. Freezing heavy water inrush aur running sand ke liye hai.</li>
                <li><b>Depth:</b> Pneumatic caisson about 30 m depth tak limited hai. Freezing comparatively greater depth me use ho sakta hai.</li>
                <li><b>Working condition:</b> Pneumatic caisson me men ko compressed air me kaam karna padta hai. Freezing me normal air pressure me kaam hota hai, lekin ground thanda hota hai.</li>
                <li><b>Equipment:</b> Pneumatic caisson me compressor, chamber aur air lock chahiye. Freezing me refrigeration plant, brine aur freezing tubes chahiye.</li>
                <li><b>Time:</b> Pneumatic caisson me sinking jaldi start ho sakti hai. Freezing me ice wall banne me long time lagta hai.</li>
                <li><b>Cost:</b> Dono costly hain, lekin freezing method generally zyada costly hai.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Caisson = air pressure<br>
                Freezing = ice wall
            </div>
        `
    },
    {
        question: `42. Differentiate between the Caisson Method and the Cementation Process.`,
        answer: `
            <ol>
                <li><b>Principle:</b> Caisson method me cylindrical drum ground ke andar sink karta hai. Cementation me ground ko cement slurry se treat kiya jata hai.</li>
                <li><b>Ground:</b> Caisson loose ground aur alternate tough-loose strata me use hota hai. Cementation fissured water-bearing strata me use hota hai.</li>
                <li><b>Running sand:</b> Pneumatic caisson running sand me use ho sakta hai. Cementation running sand ya loose ground me suitable nahi hai.</li>
                <li><b>Excavation:</b> Caisson me excavation drum ke andar hoti hai. Cementation ke baad shaft normal method se sink kiya jata hai.</li>
                <li><b>Water control:</b> Caisson me drum aur compressed air water ko rokte hain. Cementation me cement fissures ko seal karke water rokta hai.</li>
                <li><b>Lining:</b> Caisson drum itself lining ka kaam karta hai. Cementation ke baad alag permanent lining lagani padti hai.</li>
                <li><b>Depth:</b> Pneumatic caisson depth limited hai. Cementation deep shaft aur heavy water inrush me bhi use ho sakta hai.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Caisson = drum sink<br>
                Cementation = ground seal
            </div>
        `
    },
    {
        question: `43. What are the special methods of Shaft Sinking in difficult ground conditions?<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>Special methods are adopted in loose or unstable ground, excessively watery strata, or combination of both.</p>
            <ol>
                <li><b>Piling system:</b> For loose sand, mud or alluvium near surface up to about 20 m.</li>
                <li><b>Caisson methods:</b> Sinking drum, forced drop shaft and pneumatic caisson methods for loose ground and water inrush.</li>
                <li><b>Freezing method:</b> For unstable strata with heavy inrush of water or running sand.</li>
                <li><b>Cementation process:</b> For fissured water-bearing strata, except running sand or loose ground.</li>
            </ol>
            <p>Selection of method depends on nature of strata, quantity and pressure of water, depth of difficult ground and cost.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Piling, Caisson<br>
                Freezing, Cementation
            </div>
        `
    },
    {
      question: `<P style="color: brown;">बहुत महत्वपूर्ण Long Answer Questions (Exam में आने की सम्भावना अधिक )</p>`,
      answer: ``,
    },
    {
        question: `***1. Describe Wedge Cut, Burn Cut and Coromant Cut with diagrams.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>In development opening, only one free face is available. Therefore cut holes are fired first to create a cavity or second free face. Remaining holes then break towards this cavity.</p>

            <p><b>(a) Wedge Cut</b></p>
            <p><b>Diagram:</b></p>
            <br><br><br><br>
            <ol>
                <li>It consists of 2 to 4 pairs of holes drilled from two sides of centre of drift.</li>
                <li>Holes are inclined towards centre at angle less than 45 degrees and almost meet at back along a line.</li>
                <li>Cut holes are fired first and wedge-shaped cavity is formed.</li>
                <li>Easer and other holes then break towards this cavity.</li>
                <li>It is suitable for uniform and hard rock and comparatively wide face.</li>
                <li>Depth of pull is limited by width of drift, generally about half of width.</li>
                <li>Accurate drilling of angle is necessary, otherwise cut may fail.</li>
            </ol>

            <p><b>(b) Burn Cut</b></p>
            <p><b>Diagram:</b></p>
            <br><br><br><br>
            <ol>
                <li>All cut holes are drilled parallel to each other and at right angle to face.</li>
                <li>Holes are drilled in close cluster. Some holes are charged and some are left uncharged.</li>
                <li>Uncharged holes are called dummy or relief holes. They may be of same or larger diameter.</li>
                <li>Charged holes break rock towards relief holes and create cavity.</li>
                <li>It is suitable for hard and massive rock like granite and basalt.</li>
                <li>Long pull can be obtained even in small drift because holes are parallel.</li>
                <li>Drilling must be very accurate and charge must be properly distributed, otherwise cut may freeze.</li>
            </ol>

            <p><b>(c) Coromant Cut</b></p>
            <p><b>Diagram:</b></p>
            <br><br><br><br>
            <ol>
                <li>It is a special type of parallel hole cut.</li>
                <li>Two overlapping holes of about 57 mm diameter are drilled at centre and left uncharged.</li>
                <li>These holes form a slot of about 101 mm x 51 mm.</li>
                <li>Six outer charged cut holes are drilled around slot at carefully calculated positions.</li>
                <li>Charged holes break towards uncharged slot and easer holes enlarge cavity.</li>
                <li>It is used to obtain greater advance per round in tunnels and drifts of small area.</li>
                <li>Accurate drilling and correct charge are essential for success of cut.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Wedge = तिरछे holes, V shape<br>
                Burn = parallel holes, कुछ खाली<br>
                Coromant = बीच में खाली slot
            </div>
        `
    },
    {
        question: `****2. Compare Drag Cut, Fan Cut and Pyramid Cut.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p><b>Drag Cut:</b></p>
            <ol>
                <li>It is like half wedge cut in vertical plane.</li>
                <li>Holes are drilled at angle to cleavage so that strata break along cleavage planes.</li>
                <li>It is used in small drifts, about 1.8 to 2.4 m wide.</li>
                <li>Pull of about 1 m can be obtained.</li>
                <li>It depends on direction of cleavage, so pattern may require frequent change.</li>
            </ol>

            <p><b>Fan Cut:</b></p>
            <ol>
                <li>Holes are spread across face in fan-like pattern in horizontal plane.</li>
                <li>Holes are drilled at progressively increasing angle and length.</li>
                <li>Shortest hole is fired first and then holes are fired towards longest hole with delay.</li>
                <li>It is favoured for laminated and mostly soft strata.</li>
                <li>Each shot has to act largely for itself, so charge in each hole is heavy.</li>
            </ol>

            <p><b>Pyramid Cut:</b></p>
            <ol>
                <li>It is also called cone or diamond cut and is like double wedge cut.</li>
                <li>Holes are drilled at corners of square, about 0.7 to 1 m side, near centre of drift.</li>
                <li>Holes converge and almost meet at a point at back of round.</li>
                <li>Pyramid-shaped cavity is formed after firing cut holes.</li>
                <li>It is suitable for uniform hard rock, but pull is limited to about half width of drift.</li>
            </ol>

            <p>Thus drag and fan cuts are half wedge cuts suitable mainly for cleaved, laminated or soft strata, whereas pyramid cut is double wedge cut suitable for uniform hard rock.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Drag = vertical half wedge<br>
                Fan = horizontal fan<br>
                Pyramid = double wedge, point पर मिलते हैं
            </div>
        `
    },
    {
        question: `****3. Explain the construction and working of a Jack Hammer.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Jack hammer is a light, hand-held, compressed air operated percussive rock drill. It is also called sinker and is mainly used for downward and inclined holes up to about 3 m depth.</p>

            <p><b>Construction:</b></p>
            <ol>
                <li><b>Handle and throttle valve:</b> Operator holds drill by handle and controls compressed air by throttle valve.</li>
                <li><b>Back head:</b> It is rear part of drill and contains air inlet and valve arrangement.</li>
                <li><b>Valve chest and distributing valve:</b> Valve sends compressed air alternately to back and front side of piston.</li>
                <li><b>Cylinder:</b> Hammer piston moves forward and backward inside cylinder.</li>
                <li><b>Hammer piston:</b> It strikes shank of drill steel during forward stroke.</li>
                <li><b>Rotation mechanism:</b> Rifle bar, rifle nut, ratchet ring and pawls rotate drill steel by small angle.</li>
                <li><b>Front head and chuck:</b> Chuck holds shank of drill steel.</li>
                <li><b>Drill steel and bit:</b> Bit receives blow through drill steel and breaks rock.</li>
                <li><b>Flushing arrangement:</b> Air or water removes rock cuttings from hole.</li>
            </ol>

            <p><b>Working:</b></p>
            <ol>
                <li>Compressed air enters drill through throttle valve.</li>
                <li>Distributing valve sends air behind piston.</li>
                <li>Piston moves forward rapidly and strikes shank of drill steel.</li>
                <li>Blow is transmitted through drill steel to bit and bit crushes rock.</li>
                <li>Valve then sends air to front side of piston and piston returns back.</li>
                <li>During return stroke, rifle bar and pawl mechanism rotates drill steel by small angle.</li>
                <li>Bit therefore strikes fresh rock surface in next blow.</li>
                <li>Flushing air or water removes cuttings and feed is given by operator, weight of drill or air leg.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                आगे piston blow<br>
                पीछे rotation<br>
                Bit fresh rock पर लगता है
            </div>
        `
    },
    {
        question: `*****4. Write the uses and importance of Air Leg and Air-line Lubricator.`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p><b>Air Leg:</b></p>
            <p>Air leg is compressed air operated telescopic leg attached with rock drill. It is also called pusher leg or jack leg. It consists of cylinder, piston rod, control valve and foot piece.</p>
            <ol>
                <li>It supports weight of rock drill.</li>
                <li>It gives feed force and pushes bit against rock face.</li>
                <li>It helps in drilling horizontal and inclined holes.</li>
                <li>It keeps bit in contact with rock and maintains alignment of hole.</li>
                <li>It reduces physical labour and fatigue of operator.</li>
                <li>Feed force can be controlled according to hardness of rock.</li>
                <li>By retracting leg, drill can be pulled back for changing drill steel.</li>
                <li>Without air leg, drilling rate decreases and operator has to apply more manual force.</li>
            </ol>

            <p><b>Air-line Lubricator:</b></p>
            <p>Air-line lubricator or line oiler is fitted in compressed air hose near rock drill. It mixes controlled quantity of oil with compressed air.</p>
            <ol>
                <li>Oil reaches drill in form of fine mist with air stream.</li>
                <li>It lubricates piston, cylinder, valve and rotation mechanism.</li>
                <li>It reduces friction, wear and heating of moving parts.</li>
                <li>It prevents rusting and seizure of piston.</li>
                <li>It increases efficiency and life of rock drill.</li>
                <li>Oil level and rate of oil feed should be checked regularly.</li>
                <li>Without lubricator, drill may run dry, lose power and get damaged quickly.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Air leg = सहारा और feed<br>
                Lubricator = हवा के साथ तेल
            </div>
        `
    },
    {
        question: `*****5. Explain the working principle of a Drifter Machine.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Drifter is a heavy percussive rock drill mounted on column and arm, feed shell or drilling jumbo. It is mainly used for horizontal holes in tunnels and drifts, but inclined and vertical holes can also be drilled.</p>
            <p>It works on rotary-percussive principle. Percussion, rotation, feed and flushing act together.</p>
            <ol>
                <li>Compressed air or hydraulic power drives piston forward and backward at high speed.</li>
                <li>Piston strikes shank adapter or drill steel.</li>
                <li>Shock wave travels through drill steel to bit.</li>
                <li>Bit crushes and chips rock at bottom of hole.</li>
                <li>Rotation mechanism turns drill steel by small angle between blows.</li>
                <li>Bit strikes fresh rock surface in next blow, so drilling becomes efficient.</li>
                <li>Feed mechanism pushes drifter forward and keeps bit pressed against rock.</li>
                <li>Water or air flushing removes rock cuttings from hole.</li>
                <li>Due to mechanical mounting and feed, drifter can drill deeper and larger diameter holes than jack hammer with better alignment.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Drifter = Blow + Rotation<br>
                साथ में Feed + Flushing
            </div>
        `
    },
    {
        question: `*****6. Describe in detail the Shaft Sinking by the Freezing Method.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Freezing method is special method of shaft sinking used in unstable or friable strata with heavy inrush of water, or running sand connected with inflow of water.</p>
            <p>Principle of method is to form a large block or wall of frozen ground around shaft. Ice wall is strong and impervious and prevents influx of water into shaft.</p>

            <p><b>Procedure:</b></p>
            <ol>
                <li><b>Drilling of freezing holes:</b> Holes, usually 150 mm diameter, are drilled at 2.2 to 3 m intervals around shaft from surface or fore shaft.</li>
                <li>Holes are lined with special tubes and care is taken to keep all holes vertical.</li>
                <li><b>Circulation of cold brine:</b> Small inner tubes are inserted inside freezing tubes.</li>
                <li>Cold brine, solution of calcium chloride, is circulated through tubes by refrigeration plant.</li>
                <li>Brine extracts heat from surrounding strata.</li>
                <li>Frozen cylinders around each hole gradually increase and join together to form continuous ice wall.</li>
                <li>Circulation is continued till ice wall of sufficient thickness and strength is formed.</li>
                <li><b>Sinking and lining:</b> Shaft is then sunk inside frozen wall by normal method.</li>
                <li>Permanent lining is constructed to resist ground and water pressure.</li>
                <li><b>Thawing:</b> After lining, hot brine is sent through same holes to remove ice wall gradually.</li>
            </ol>

            <p>Method is reliable in difficult watery ground, but it is costly, requires refrigeration plant and long time for freezing. It is rarely used in India.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                चारों तरफ holes<br>
                Cold brine, ice wall<br>
                अंदर sinking, बाद में thawing
            </div>
        `
    },
    {
        question: `*****7. Describe the Cementation Process of Shaft Sinking with a diagram.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Cementation process is method of treating ground around shaft by injecting cement slurry under pressure through boreholes.</p>
            <p>It is particularly used in fissured water-bearing strata, except running sand or loose ground. It can be successfully applied even when inrush of water is heavy.</p>

            <p><b>Objectives:</b></p>
            <ol>
                <li>To stabilise collapsing ground.</li>
                <li>To reduce inflow of groundwater.</li>
                <li>To avoid flooding of shaft.</li>
                <li>To prevent sand boiling.</li>
            </ol>

            <p><b>Procedure:</b></p>
            <ol>
                <li>Holes are drilled around proposed shaft according to ground condition.</li>
                <li>Slurry of cement and water is prepared with suitable water-cement ratio.</li>
                <li>Slurry is injected under pressure through boreholes.</li>
                <li>Cement slurry enters fissures, cracks and cavities in strata.</li>
                <li>Injection is continued till holes and fissures are completely sealed.</li>
                <li>High pressure, up to about 300 kgf/cm², may be used in suitable strata.</li>
                <li>Treatment is generally carried out in two phases, one before sinking and other after shaft lining.</li>
                <li>In certain rocks, pre-silicatisation is done with silicate of soda and aluminium sulphate before cement injection.</li>
                <li>After cement sets, ground becomes strong and less pervious.</li>
                <li>Shaft sinking then proceeds in usual manner with reduced water inflow.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Borehole से cement slurry<br>
                Fissure seal, पानी बंद<br>
                फिर normal sinking
            </div>
        `
    },
    {
        question: `8. Write the advantages, disadvantages and uses of the Pneumatic Caisson Method.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p>In pneumatic caisson method, lower portion of drum is converted into working chamber by partition 1.8 to 2 m above cutting shoe. Compressed air keeps back water and sand. Air lock is provided for passage of men and material.</p>

            <p><b>Advantages:</b></p>
            <ol>
                <li>Excavation is done in dry condition.</li>
                <li>Water and running sand are kept back by compressed air.</li>
                <li>Better control and supervision of sinking is possible.</li>
                <li>Verticality of caisson can be controlled more easily.</li>
                <li>Obstructions like boulders and logs can be removed easily.</li>
                <li>Lining or concrete placed in dry condition is of better quality.</li>
            </ol>

            <p><b>Disadvantages:</b></p>
            <ol>
                <li>Construction cost is high.</li>
                <li>Men have to work under compressed air, which is harmful if proper precautions are not taken.</li>
                <li>Air pressure is limited to about 4 kgf/cm².</li>
                <li>Method cannot be used for depth more than about 30 m.</li>
                <li>Passage of men and material through air lock takes time.</li>
                <li>Compressor, air lock and skilled supervision are necessary.</li>
            </ol>

            <p><b>Uses:</b></p>
            <ol>
                <li>For shaft sinking where ground may fill up shaft.</li>
                <li>Where there is considerable inrush of water under small head.</li>
                <li>For sinking through waterlogged sand, mud and loose ground of limited depth.</li>
                <li>For foundations of bridges and tall buildings.</li>
            </ol>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                फायदा = dry काम<br>
                नुकसान = depth 30 m तक<br>
                हवा का दबाव आदमी पर
            </div>
        `
    },
    {
        question: `*****9. Describe the different Drilling Patterns used in Development Openings.<span class="corner-blink">V.V.I</span>`,
        answer: `
            <p><b>Diagram:</b></p>
            <br><br><br><br>

            <p>Drilling pattern is arrangement of shot holes in face of development opening. In development face, only one free face is available, so cut holes are fired first to create second free face or cavity.</p>

            <p><b>(a) Angled Hole Patterns:</b></p>
            <ol>
                <li><b>Wedge cut:</b> Pairs of inclined holes converge towards centre and form wedge-shaped cavity.</li>
                <li><b>Pyramid cut:</b> Holes at corners of square converge at a point and form pyramid-shaped cavity.</li>
                <li><b>Drag cut:</b> Half wedge cut in vertical plane, suitable for small drift and cleaved strata.</li>
                <li><b>Fan cut:</b> Holes spread in fan-like pattern, suitable for laminated and soft strata.</li>
            </ol>

            <p><b>(b) Parallel Hole Patterns:</b></p>
            <ol>
                <li><b>Burn cut:</b> Parallel charged and uncharged relief holes are drilled in close cluster.</li>
                <li><b>Coromant cut:</b> Two overlapping uncharged holes form central slot and charged holes break towards slot.</li>
                <li>Parallel hole patterns give longer pull and are suitable for small face and hard rock, but drilling must be accurate.</li>
            </ol>

            <p><b>Holes in complete round:</b></p>
            <ol>
                <li><b>Cut holes:</b> Fired first to create cavity.</li>
                <li><b>Easer holes:</b> Enlarge cavity made by cut.</li>
                <li><b>Stoping or reliever holes:</b> Break main portion of face towards cavity.</li>
                <li><b>Perimeter or trimmer holes:</b> Give final shape and size to opening.</li>
                <li><b>Lifter holes:</b> Break bottom portion and lift broken rock.</li>
            </ol>

            <p>Selection of pattern depends on size of opening, hardness and structure of rock, depth of pull required, drilling equipment and explosive used.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                पहले Cut, फिर Easer<br>
                Stoping, Perimeter, Lifter
            </div>
        `
    },
    {
        question: `10. Explain the factors affecting Blasting Results.`,
        answer: `
            <p>Blasting result means pull obtained, fragmentation, shape of opening, overbreak, throw of rock and safety. It depends on following factors:</p>
            <ol>
                <li><b>Rock properties:</b> Hardness, strength, density, joints, cleavage, bedding and fissures affect breakage. Hard massive rock requires more explosive.</li>
                <li><b>Free face:</b> More free face gives better breakage. In development opening, proper cut is necessary to create second free face.</li>
                <li><b>Burden:</b> Excess burden causes poor breakage and boulders. Less burden causes flyrock and wastage of explosive.</li>
                <li><b>Spacing:</b> Proper spacing gives uniform fragmentation. Excess spacing leaves unbroken rock between holes.</li>
                <li><b>Hole diameter and depth:</b> These decide quantity of explosive and depth of pull.</li>
                <li><b>Hole direction and accuracy:</b> Wrong angle or deviation of hole changes burden and may cause failure of cut.</li>
                <li><b>Explosive type:</b> Strength, velocity of detonation, density and water resistance of explosive affect result.</li>
                <li><b>Quantity and distribution of charge:</b> Less charge gives poor pull, excess charge gives overbreak, vibration and flyrock.</li>
                <li><b>Stemming:</b> Proper stemming confines explosive gases in hole. Poor stemming causes gases to escape and reduces breakage.</li>
                <li><b>Initiation and delay sequence:</b> Cut holes should fire first, then easer, stoping, perimeter and lifter holes in proper sequence.</li>
                <li><b>Water in hole:</b> Water may damage explosive if suitable water-resistant explosive and detonator are not used.</li>
                <li><b>Charging and priming:</b> Proper primer position and continuity of charge are necessary to avoid misfire and socket.</li>
                <li><b>Size of face:</b> Small face is more confined and requires more explosive per cubic metre of rock.</li>
            </ol>
            <p>Good blasting result is obtained when pattern, burden, spacing, charge, stemming and firing sequence are selected according to rock condition.</p>

            <div class="note-box">
                <b>Note- याद करने की ट्रिक:</b><br>
                Rock, Burden, Spacing<br>
                Charge, Stemming, Delay
            </div>
        `
    },
    {
      question: `<P style="color: brown;"><b><u>8to10</u></b> Unit-1: Opening Up a Deposit & Raising Methods</p>`,
      answer: `Short Questions`,
    },
    {
    question: `1. What is meant by Opening up a Deposit?`,
    answer: `
      <p>Opening up a deposit means making the first openings from the surface to reach the ore deposit and preparing it for mining.</p>
      <ol>
        <li>A shaft, adit or incline is made as the main opening.</li>
        <li>Levels, crosscuts and drives are made from the main opening.</li>
        <li>Raises and winzes divide the deposit into blocks.</li>
        <li>These openings provide access, transport, ventilation, drainage and other services.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Opening up = deposit तक पहुँचना + mining के लिए block बनाना
      </div>
    `
  },
  {
    question: `2. What are the principles considered for opening an Ore Deposit?`,
    answer: `
      <p>The following principles are considered for opening an ore deposit:</p>
      <ol>
        <li><b>Geology:</b> Shape, size, dip, depth, thickness, grade, faults, rock strength and water condition should be studied.</li>
        <li><b>Location of main opening:</b> It should generally be in stable ground, preferably in the footwall and outside the disturbed zone.</li>
        <li><b>Minimum loss of ore:</b> The opening should not lock up a large quantity of valuable ore in pillars.</li>
        <li><b>Type of access:</b> Shaft, adit or incline is selected according to depth, dip and surface topography.</li>
        <li><b>Level interval:</b> Levels should divide the deposit into suitable blocks for the selected mining method.</li>
        <li><b>Transport:</b> Haulage distance should be short and gravity flow of ore should be used where possible.</li>
        <li><b>Ventilation and safety:</b> Proper intake, return airway and second outlet should be provided.</li>
        <li><b>Drainage:</b> Water should flow towards the shaft sump for pumping.</li>
        <li><b>Future extension:</b> Provision should be kept for deepening and future expansion.</li>
        <li><b>Economy:</b> Development cost should be minimum and ore recovery should be maximum.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Geology, Location, Access, Level, Transport<br>
        Ventilation, Drainage, Safety, Economy
      </div>
    `
  },
  {
    question: `3. What is Raising?`,
    answer: `
      <p>Raising is the process of driving a vertical or steeply inclined opening upward from a lower level to an upper level, stope or surface.</p>
      <p>The opening so made is called a <b>raise</b> or <b>rise</b>.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Raising = नीचे से ऊपर की ओर opening बनाना
      </div>
    `
  },
  {
    question: `4. What is the purpose of an Underground Raise?`,
    answer: `
      <p>An underground raise is made for the following purposes:</p>
      <ol>
        <li>To connect two levels.</li>
        <li>For travelling of men through a manway or ladderway.</li>
        <li>For ventilation of underground workings.</li>
        <li>As an ore pass or waste pass.</li>
        <li>For stope development and creating a free face.</li>
        <li>For carrying air pipes, water pipes and cables.</li>
        <li>For exploration of the ore body.</li>
        <li>As an emergency escape route.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Raise = Connection, Manway, Ventilation, Ore pass
      </div>
    `
  },
  {
    question: `***5. What is a Drop Raise?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Drop raise is a method of making a raise between two levels when both upper and lower levels are available.</p>
      <ol>
        <li>Large diameter long holes are drilled from the upper level to the lower level.</li>
        <li>Generally, one central hole and four corner holes are drilled.</li>
        <li>Charging of explosives is done from the upper level.</li>
        <li>The bottom portion is blasted first.</li>
        <li>After removing the broken rock, the next upper portion is blasted.</li>
        <li>In this way, blasting is done in stages from bottom to top.</li>
        <li>Broken rock falls to the lower level and is removed by an LHD.</li>
      </ol>
      <p>This method is based on the <b>Vertical Crater Retreat (VCR)</b> blasting principle.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Drilling ऊपर से, blasting नीचे से stage by stage
      </div>
    `
  },
  {
    question: `****6. What is an Alimak Raise Climber?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Alimak raise climber is a mechanised machine used for driving long and steep raises.</p>
      <ol>
        <li>It works on the rack and pinion principle.</li>
        <li>A guide rail is bolted to the hanging wall by expansion bolts.</li>
        <li>A cage and working platform move up and down on the guide rail.</li>
        <li>Drilling and charging are done from the working platform.</li>
        <li>Before blasting, the cage is lowered to a safe place.</li>
        <li>The guide rail is extended as the raise advances.</li>
        <li>Air, water and ventilation pipes are generally provided with the guide rail.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Alimak = Guide rail + Rack and pinion + Cage platform
      </div>
    `
  },
  {
    question: `****7. What is the Centre Stack Method?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Centre stack method is a conventional method of raising in which timber sleepers are stacked crosswise in the centre of the raise.</p>
      <ol>
        <li>The stack of sleepers forms a strong central support.</li>
        <li>A working platform is placed on the top of the stack.</li>
        <li>Miners drill and charge the face from this platform.</li>
        <li>Before blasting, miners come down to a safe place.</li>
        <li>Broken rock falls around the stack towards the lower level.</li>
        <li>More sleepers are added to raise the stack and platform as the face advances.</li>
        <li>Ladder and service pipes are kept along the side of the raise.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Centre में timber stack, उसके ऊपर platform
      </div>
    `
  },
  {
    question: `****8. What is the Compartment Method?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>In the compartment method, the raise is divided into two compartments by a timber partition.</p>
      <ol>
        <li>One compartment is used as a manway for ladder and service pipes.</li>
        <li>The other compartment is used for collecting blasted muck.</li>
        <li>The partition is made by fixing sleepers skin to skin.</li>
        <li>Broken rock remains in the muck compartment and forms a working platform.</li>
        <li>Excess muck is drawn from the bottom to maintain proper working height.</li>
        <li>The manway is protected from falling rock by an inclined bulkhead.</li>
        <li>The partition is extended upward as the raise advances.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        एक side Manway, दूसरी side Muck compartment
      </div>
    `
  },
  {
    question: `9. Differentiate between a Raise and a Winze.`,
    answer: `
        <div class="table-container">

            <table>
                <tr>
                    <th>Raise</th>
                    <th>Winze</th>
                </tr>
                <tr>
                <td>It is driven upward from a lower level.</td>
                <td>It is sunk downward from an upper level.</td>
                </tr>
                <tr>
                <td>Broken rock falls down by gravity.</td>
                <td>Broken rock has to be hoisted up.</td>
                </tr>
                <tr>
                    <td>Mucking is easier and cheaper.</td>
                    <td>Mucking is difficult and costly.</td>
                </tr>
                <tr>
                    <td>Water drains down easily.</td>
                    <td>Water collects at the bottom, so pumping is required.</td>
                </tr>
                <tr>
                    <td>It is commonly used as ore pass, manway and ventilation raise.</td>
                    <td>It is used to open or explore a lower block from an upper level.</td>
                </tr>
            </table>
        </div>
    <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Raise = Upward<br>
        Winze = Downward
      </div>
    `
  },
  {
    question: `10. Write the advantages and disadvantages of the Drop Raise Method.`,
    answer: `
      <p><b>Advantages:</b></p>
      <ol>
        <li>No worker has to enter the raise during blasting, so it is safer.</li>
        <li>Rate of advance is fast.</li>
        <li>No timber platform or ladder is required inside the raise.</li>
        <li>Side dressing and roof dressing are generally not required.</li>
        <li>Broken rock falls by gravity and is easily removed from the lower level.</li>
        <li>Productivity is high and cost per metre is reduced.</li>
      </ol>
      <p><b>Disadvantages:</b></p>
      <ol>
        <li>Both upper and lower levels must be available.</li>
        <li>It cannot be used for a blind raise.</li>
        <li>Costly large diameter long-hole drilling equipment is required.</li>
        <li>Drill holes must be accurate and parallel.</li>
        <li>Hole deviation may cause poor breakage and oversize rock.</li>
        <li>It is not suitable in weak, faulted or badly broken ground.</li>
        <li>Skilled supervision and careful blast design are necessary.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Advantage = Safe + Fast<br>
        Disadvantage = दोनों level + costly drilling
      </div>
    `
},
{
    question: `<P style="color: brown;"><b><u>Long Questions</u></b></p>`,
    answer: ``,
  },
    {
    question: `11. Explain the principles of Opening up a Deposit.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>Opening up a deposit means making suitable openings from the surface to reach the ore body and dividing it into blocks for systematic mining. The following principles should be considered:</p>
      <ol>
        <li><b>Study of geology:</b> Shape, size, dip, strike, depth, thickness and grade of the deposit should be known. Faults, rock strength and water condition should also be studied.</li>
        <li><b>Selection of main opening:</b> Shaft, adit or incline is selected according to depth of deposit, dip of ore body and surface topography.</li>
        <li><b>Location of shaft:</b> The shaft should generally be located in stable ground, preferably in the footwall and outside the zone disturbed by mining.</li>
        <li><b>Minimum locking of ore:</b> The main opening should be placed so that minimum ore is locked in the shaft pillar.</li>
        <li><b>Central position:</b> As far as possible, the main opening should be near the centre of the deposit to reduce underground haulage distance.</li>
        <li><b>Level interval:</b> Levels should be made at a suitable vertical interval so that the deposit is divided into proper mining blocks.</li>
        <li><b>Development openings:</b> Crosscuts, drives, raises and winzes should be planned for access to stopes and for ore extraction.</li>
        <li><b>Transport:</b> Ore transport should be easy, short and economical. Gravity flow through ore passes should be used where possible.</li>
        <li><b>Ventilation:</b> Proper intake and return airways should be provided for fresh air supply and removal of foul gases.</li>
        <li><b>Drainage:</b> Levels should have a slight gradient towards the shaft so that water flows to the sump for pumping.</li>
        <li><b>Safety and second outlet:</b> A second outlet should be provided for emergency escape of workers.</li>
        <li><b>Future extension:</b> The layout should allow future deepening and expansion of the mine.</li>
        <li><b>Economy:</b> Development work should be minimum, cost should be low and recovery of ore should be maximum.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Geology देखो, सही जगह shaft बनाओ<br>
        Level, Transport, Ventilation, Drainage का ध्यान रखो
      </div>
    `
  },
  {
    question: `****12. Describe the different Raising Methods.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>The main methods of raising are as follows:</p>
      <ol>
        <li><b>Drop Raise Method:</b> This method is used when both upper and lower levels are available. Large diameter long holes are drilled from the upper level to the lower level. Charging is done from the upper level and blasting is done in stages from bottom to top. Broken rock falls to the lower level and is removed by LHD.</li>
        <li><b>Alimak Raise Climber Method:</b> In this method, a cage and working platform move on a guide rail fixed to the hanging wall. The machine works on rack and pinion principle. Drilling and charging are done from the platform and the cage is lowered before blasting.</li>
        <li><b>Centre Stack Method:</b> In this conventional method, timber sleepers are stacked crosswise in the centre of the raise. A working platform is placed on the stack. Miners drill and charge the face from this platform. More sleepers are added as the raise advances.</li>
        <li><b>Compartment Method:</b> In this method, the raise is divided into two compartments by a timber partition. One compartment is used as manway and the other is used for blasted muck. Broken muck forms the working platform and excess muck is drawn from the bottom.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Drop = ऊपर से drilling<br>
        Alimak = Guide rail machine<br>
        Centre Stack = बीच में timber stack<br>
        Compartment = Manway + Muck compartment
      </div>
    `
  },
  {
    question: `****13. Describe the Alimak Raise Climber Method with a diagram.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Alimak raise climber is a mechanised method used for driving long, vertical or steeply inclined raises.</p>
      <p><b>Construction:</b></p>
      <ol>
        <li>It works on the <b>rack and pinion</b> principle.</li>
        <li>A guide rail is fixed to the hanging wall by expansion bolts.</li>
        <li>A cage for workers and a working platform are attached to the climber.</li>
        <li>Air pipe, water pipe and ventilation pipe are generally provided with the guide rail.</li>
      </ol>
      <p><b>Working:</b></p>
      <ol>
        <li>The cage moves up on the guide rail and takes workers to the face.</li>
        <li>Scaling, drilling and charging of blast holes are done from the working platform.</li>
        <li>Before blasting, the cage is lowered to a safe position.</li>
        <li>After blasting, foul gases are removed by ventilation through the pipe system.</li>
        <li>Broken rock falls down by gravity to the lower level.</li>
        <li>Guide rail sections are added as the raise advances.</li>
        <li>The cycle of drilling, charging, blasting and mucking is repeated.</li>
      </ol>
      <p>This method is suitable for long raises. Straight, inclined and even curved raises can be driven by this method.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Guide rail पर cage चढ़ता है<br>
        Platform से drilling, blast से पहले cage नीचे
      </div>
    `
  },
  {
    question: `14. Compare the Centre Stack Method and Compartment Method.`,
    answer: `
        <div class="table-container">
            <table>
                <tr>
                <th>Basis</th>
                <th>Centre Stack Method</th>
                <th>Compartment Method</th>
                </tr>
                <tr>
                <td>Arrangement</td>
                <td>Timber sleepers are stacked in the centre of the raise.</td>
                <td>Raise is divided into manway and muck compartments by a timber partition.</td>
                </tr>
                <tr>
                <td>Working platform</td>
                <td>Platform is placed on the top of the timber stack.</td>
                <td>Broken muck itself forms the working platform.</td>
                </tr>
                <tr>
                <td>Manway</td>
                <td>Ladder is kept along the side and is less protected.</td>
                <td>Separate manway is provided and protected by partition and bulkhead.</td>
                </tr>
                <tr>
                <td>Muck handling</td>
                <td>Broken rock falls around the stack. Stack may obstruct muck flow.</td>
                <td>Muck is collected in a separate compartment and drawn from the bottom in a controlled way.</td>
                </tr>
                <tr>
                <td>Safety</td>
                <td>Less safe because workers and ladder are exposed to falling rock.</td>
                <td>Safer because manway is separated from muck compartment.</td>
                </tr>
                <tr>
                <td>Timber use</td>
                <td>Large quantity of timber is used in making the central stack.</td>
                <td>Timber is mainly used for partition, so arrangement is more systematic.</td>
                </tr>
                <tr>
                <td>Advance</td>
                <td>Slow because sleepers have to be added again and again.</td>
                <td>Also slow, but working is more organised than centre stack method.</td>
                </tr>
                <tr>
                <td>Suitability</td>
                <td>Suitable for short raises in competent ground.</td>
                <td>Suitable for comparatively longer raises where separate manway is required.</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Centre Stack = बीच में stack<br>
        Compartment = अलग Manway, अलग Muck
      </div>
    `
  },
  {
    question: `15. Write the relative merits and demerits of different Raising Methods.`,
    answer: `
    <div class="table-container">

        <table>
        <tr>
            <th>Method</th>
            <th>Merits</th>
            <th>Demerits</th>
        </tr>
        <tr>
            <td><b>Drop Raise Method</b></td>
            <td>
                - Very safe because workers do not enter the raise during blasting.<br>
                - Fast rate of advance.<br>
                - No timber platform or ladder is required.<br>
                - Broken rock falls by gravity.
            </td>
            <td>
                - Both upper and lower levels are necessary.<br>
                - Costly long-hole drilling equipment is required.<br>
                - Holes must be accurate and parallel.<br>
                - Not suitable in weak or faulted ground.
            </td>
        </tr>
        <tr>
            <td><b>Alimak Raise Climber Method</b></td>
            <td>
                - Suitable for very long raises.<br>
                - Vertical, inclined and curved raises can be driven.<br>
                - Workers travel in a cage and work from a safe platform.<br>
                - Ventilation and services are easily provided.
            </td>
            <td>
                - Initial cost of machine is high.<br>
                - Skilled operator and maintenance are required.<br>
                - Guide rail fixing is difficult in weak hanging wall.<br>
                - Drilling and blasting are still required.
            </td>
        </tr>
        <tr>
            <td><b>Centre Stack Method</b></td>
            <td>
                - Simple method.<br>
                - No costly machine is required.<br>
                - Locally available timber can be used.<br>
                - Suitable for short raises.
            </td>
            <td>
                - Slow rate of advance.<br>
                - Large quantity of timber and labour is required.<br>
                - Workers are exposed to falling rock.<br>
                - Not suitable for long raises.
            </td>
        </tr>
        <tr>
            <td><b>Compartment Method</b></td>
            <td>
                - Separate and protected manway is provided.<br>
                - Muck compartment acts as storage and working platform.<br>
                - Muck can be drawn from bottom in a controlled way.<br>
                - No costly machine is required.
            </td>
            <td>
                - Slow and labour intensive method.<br>
                - Timber partition requires much labour.<br>
                - Muck may hang up in the compartment.<br>
                - Workers still have to work near the face.
            </td>
            </tr>
        </table>
    </div>
    <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Drop = Safe + Fast, पर दोनों level चाहिए<br>
        Alimak = Long raise, पर costly machine<br>
        Centre Stack = Simple, पर slow और less safe<br>
        Compartment = Protected manway, पर slow
      </div>
    `
  },
{
    question: `<P style="color: brown;">Unit-2: Underground Haulage & Truck Loading<br> <u>Short Questions</u></p>`,
    answer: ``,
  },
    {
    question: `16. What is Underground Haulage?`,
    answer: `
      <p>Underground haulage is the movement of ore, waste rock, materials and men along underground roadways from the working face or stope to the shaft, ore pass or other loading point.</p>
      <p>Haulage from the face to the main haulage road is called <b>gathering haulage</b>, and haulage on the main road to the shaft is called <b>main haulage</b>.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Haulage = Face से shaft तक material ले जाना
      </div>
    `
  },
  {
    question: `17. Write the different types of Underground Haulage Systems.`,
    answer: `
      <p>The different types of underground haulage systems are:</p>
      <ol>
        <li><b>Rope haulage:</b> Mine cars or tubs are pulled by a rope. Examples are direct rope haulage, main and tail rope haulage, endless rope haulage and gravity haulage.</li>
        <li><b>Locomotive haulage:</b> A locomotive pulls a train of mine cars on rails. Diesel, battery, trolley wire and compressed air locomotives are used.</li>
        <li><b>Conveyor haulage:</b> Material is carried continuously on a belt conveyor or chain conveyor.</li>
        <li><b>Trackless haulage:</b> Rubber-tyred machines like LHD, low profile dump truck and shuttle car are used without rails.</li>
        <li><b>Scraper or slusher haulage:</b> Broken ore is dragged by a scraper bucket pulled by ropes and a slusher hoist.</li>
        <li><b>Manual and gravity haulage:</b> In small mines, tubs may be pushed manually. On a suitable gradient, loaded tubs may move by gravity.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rope, Locomotive, Conveyor<br>
        Trackless, Scraper, Manual
      </div>
    `
  },
  {
    question: `***18. How are trucks loaded in a Development Heading?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>In a development heading, trucks are generally loaded by a loader after blasting.</p>
      <ol>
        <li>After blasting, the heading is ventilated and loose rock is scaled down.</li>
        <li>Water is sprayed on the muck pile to control dust.</li>
        <li>The empty truck is placed behind or near the loader at the loading point.</li>
        <li>The LHD or shovel loader scoops broken rock from the muck pile.</li>
        <li>The loader lifts its bucket and dumps the muck into the truck body.</li>
        <li>This process is repeated until the truck is properly loaded.</li>
        <li>The truck is moved slightly, if required, so that loading is uniform and spillage is minimum.</li>
        <li>The loaded truck then hauls the muck to the ore pass, crusher or shaft loading point.</li>
      </ol>
      <p>In a narrow heading, a rocker shovel or overshot loader throws the muck over itself into the mine car or truck standing behind it. Trucks may also be loaded by gravity through a chute gate.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Blast के बाद Loader bucket से Truck भरता है
      </div>
    `
  },
  {
    question: `***19. What is a Shovel Type Loader?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A shovel type loader is a mechanical loading machine having a bucket or shovel at its front end. It is used for loading broken rock or ore in underground headings.</p>
      <ol>
        <li>The machine moves towards the muck pile.</li>
        <li>The bucket is forced into the broken rock and gets filled.</li>
        <li>The bucket is lifted and rocked or thrown backward over the machine.</li>
        <li>The muck is discharged into a mine car or truck standing behind the loader.</li>
        <li>The bucket returns to the front position and the cycle is repeated.</li>
      </ol>
      <p>The common example is the <b>rocker shovel loader</b>. It is generally rail mounted and worked by compressed air. It is suitable for narrow development headings.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        आगे से bucket भरो, पीछे truck में फेंको
      </div>
    `
  },
  {
    question: `***20. What is a Tippler?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A tippler is a machine used for emptying a loaded mine tub or mine car by turning it over.</p>
      <ol>
        <li>The loaded tub is placed in the cradle of the tippler.</li>
        <li>The cradle is rotated by manual or electric power.</li>
        <li>Ore or coal falls into a hopper, bunker or onto a belt conveyor.</li>
        <li>The empty tub is brought back to its normal position.</li>
      </ol>
      <p>Tipplers may be side tippler or end tippler, and single or double tippler.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Tippler = Tub को उलटकर खाली करने वाली machine
      </div>
    `
  },
  {
    question: `***21. What is a Side Dump Truck?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A side dump truck is a truck whose body tilts towards one side for discharging the load.</p>
      <ol>
        <li>Hydraulic rams lift one side of the truck body.</li>
        <li>The body tilts to the left or right side.</li>
        <li>Ore or waste rock slides out from the side.</li>
        <li>After unloading, the body returns to its normal position.</li>
      </ol>
      <p>It requires sufficient side clearance and fairly level ground for safe dumping.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Side Dump = Load side से गिरता है
      </div>
    `
  },
  {
    question: `****22. What is a Rear Dump Truck?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A rear dump truck is a truck whose body is lifted from the front side so that the load is discharged from the rear end.</p>
      <ol>
        <li>The truck body is hinged at the rear side.</li>
        <li>A hydraulic cylinder lifts the front portion of the body.</li>
        <li>Ore or waste rock slides out through the rear side.</li>
        <li>After unloading, the body is lowered to its normal position.</li>
      </ol>
      <p>It is the most common type of dump truck. It requires clear space behind the truck for dumping.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rear Dump = Load पीछे से गिरता है
      </div>
    `
  },
  {
    question: `23. What is the importance of a Loader in Mine Transportation?`,
    answer: `
      <p>A loader is very important in mine transportation because it connects the working face with the haulage system.</p>
      <ol>
        <li>It quickly removes broken ore and waste rock from the face.</li>
        <li>It loads trucks, mine cars and conveyors in less time.</li>
        <li>It reduces manual loading, labour cost and physical effort.</li>
        <li>It reduces waiting time of trucks and improves haulage cycle.</li>
        <li>Fast muck clearance helps in early drilling of the next round.</li>
        <li>It increases development advance and mine production.</li>
        <li>It cleans the floor of the heading and improves working condition.</li>
        <li>Proper and uniform loading reduces spillage during transport.</li>
        <li>It reduces the chance of accidents during manual handling of heavy rock.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Loader = Face और Haulage के बीच की कड़ी<br>
        Fast loading = Fast advance + More production
      </div>
    `
  },
  {
    question: `<P style="color: brown;"><b><u>Long Questions</u></b></p>`,
    answer: ``,
  },
    {
    question: `24. Classify the different Underground Haulage Systems.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>Underground haulage systems can be classified as follows:</p>
      <ol>
        <li><b>Track-mounted haulage:</b> Mine cars or tubs run on rails.
          <ol>
            <li><b>Rope haulage:</b> Direct rope, main and tail rope, endless rope and gravity rope haulage.</li>
            <li><b>Locomotive haulage:</b> Diesel, battery, trolley wire, cable reel and compressed air locomotive haulage.</li>
          </ol>
        </li>
        <li><b>Conveyor haulage:</b> Material is transported continuously by belt conveyor, scraper chain conveyor or armoured face conveyor.</li>
        <li><b>Trackless haulage:</b> Rubber-tyred machines are used without rails. Examples are LHD, low profile dump truck and shuttle car.</li>
        <li><b>Scraper or slusher haulage:</b> Broken ore is dragged by a scraper bucket pulled by ropes and a slusher hoist.</li>
        <li><b>Manual and gravity haulage:</b> Tubs are pushed manually or move by gravity on a suitable gradient. This is used only in small and old mines.</li>
      </ol>
      <p>According to function, haulage is also divided into <b>gathering haulage</b> from face to main road and <b>main haulage</b> from main road to shaft.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Track पर Rope और Locomotive<br>
        बिना track LHD और Truck<br>
        Continuous काम Conveyor से
      </div>
    `
  },
  {
    question: `***25. Explain the truck loading procedure in Development Workings.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Truck loading in development workings is generally done by an LHD or shovel type loader.</p>
      <p><b>Procedure:</b></p>
      <ol>
        <li>After blasting, the heading is ventilated to remove foul gases.</li>
        <li>Loose rock is scaled down and water is sprayed on the muck pile to control dust.</li>
        <li>The empty truck is brought to the loading point or pass bay near the heading.</li>
        <li>The truck is stopped in correct position and its brake is applied.</li>
        <li>The loader moves to the muck pile and fills its bucket by crowding into the broken rock.</li>
        <li>The bucket is curled back so that muck does not fall during tramming.</li>
        <li>The loader reverses, trams to the truck and raises the bucket above the truck body.</li>
        <li>The bucket is tilted and muck is dumped near the centre of the truck body.</li>
        <li>The loader returns to the face and repeats the cycle.</li>
        <li>The truck is moved slightly, if required, for uniform loading from front to rear.</li>
        <li>Loading is stopped at the rated capacity. Overloading and spillage are avoided.</li>
        <li>The loaded truck hauls the muck to the ore pass, crusher or shaft loading point.</li>
        <li>Another empty truck comes to the loading point and the cycle continues.</li>
      </ol>
      <p>In a narrow rail heading, a rocker shovel loader throws muck over itself into the mine car standing behind it. Loading may also be done by gravity through a chute gate.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Ventilation, Scaling, Truck position<br>
        Loader bucket भरो, Truck में डालो, Repeat करो
      </div>
    `
  },
  {
    question: `***26. Describe the construction and working of a Shovel Type Loader.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A shovel type loader, commonly called a rocker shovel loader, is used for loading broken rock in narrow underground development headings.</p>
      <p><b>Construction:</b></p>
      <ol>
        <li><b>Frame:</b> All parts are mounted on a strong steel frame.</li>
        <li><b>Wheels:</b> It generally runs on steel wheels on narrow gauge rails. Some models have rubber-tyred wheels.</li>
        <li><b>Bucket:</b> A steel bucket with a cutting edge is provided at the front for digging muck.</li>
        <li><b>Rocker arms:</b> Two rocker arms connect the bucket with the machine frame.</li>
        <li><b>Drive motor:</b> A compressed air motor or electric motor drives the machine and bucket mechanism.</li>
        <li><b>Chain or cable:</b> A pull chain or cable moves the rocker arms and bucket.</li>
        <li><b>Controls:</b> Separate control levers are provided for travelling of the machine and movement of the bucket.</li>
        <li><b>Operator platform:</b> The operator stands on a platform at the side of the machine.</li>
      </ol>
      <p><b>Working:</b></p>
      <ol>
        <li>The loader is moved forward towards the muck pile.</li>
        <li>The bucket is lowered and forced into the broken rock.</li>
        <li>When the bucket is filled, the bucket drive is operated.</li>
        <li>The rocker arms lift the bucket and swing it backward over the machine.</li>
        <li>The muck is discharged into the mine car or truck standing behind the loader.</li>
        <li>The empty bucket returns to the front position.</li>
        <li>The machine advances again and the loading cycle is repeated.</li>
      </ol>
      <p>It is suitable for narrow headings because the haulage unit does not need to stand beside the loader. Its main limitations are small bucket capacity, need for rail track and requirement of sufficient height for bucket movement.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        आगे bucket भरो<br>
        Rocker arm से ऊपर उठाओ<br>
        पीछे mine car में फेंको
      </div>
    `
  },
  {
    question: `****27. Describe the different types of Tipping Trucks.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Tipping trucks are classified according to the direction of discharge of material.</p>
      <ol>
        <li><b>Rear or end tipping truck:</b> The body is hinged at the rear. A hydraulic cylinder lifts the front portion and material slides out from the rear end. It is the most common type and is suitable for large loads. Clear space is required behind the truck.</li>
        <li><b>Side tipping truck:</b> Hydraulic rams tilt the body towards the left or right side. Material is discharged from the side. It is useful where rear dumping space is not available, but side clearance and level ground are required.</li>
        <li><b>Three-way tipping truck:</b> The body can tip towards the rear side as well as towards both left and right sides. It gives flexibility in unloading but its mechanism is more complicated.</li>
        <li><b>Bottom dump or belly dump truck:</b> The body does not tip. Gates in the floor open and material falls below the truck. It is suitable for free-flowing material and spreading material in a line.</li>
        <li><b>Low profile dump truck:</b> It is specially designed for underground mines. It has low height, articulated steering and generally rear dumping arrangement. It can work in low and narrow underground roadways.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rear = पीछे से, Side = side से<br>
        Bottom = नीचे से, Three-way = तीन तरफ से
      </div>
    `
  },
  {
    question: `****28. Explain the working principle of a Tippler with a diagram.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>A tippler works on the principle of rotating a loaded mine tub in a cradle so that the material falls out by gravity.</p>
      <p><b>Working:</b></p>
      <ol>
        <li>The loaded tub or mine car is brought on rails into the rotating cradle of the tippler.</li>
        <li>The tub is stopped in correct position by stops and locking arrangements.</li>
        <li>The cradle is rotated by an electric motor, gear arrangement, rope or hydraulic ram.</li>
        <li>As the angle of rotation increases, ore or coal starts sliding out of the tub.</li>
        <li>The material falls into a hopper, bunker, screen or onto a belt conveyor.</li>
        <li>After complete discharge, the cradle is rotated back to its normal position.</li>
        <li>Locks are released and the empty tub is removed.</li>
        <li>The next loaded tub is brought into the tippler and the cycle is repeated.</li>
      </ol>
      <p>Tipplers may be <b>side tippler</b> or <b>end tippler</b>. They may handle one tub or two tubs at a time and may be manually or power operated.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Tub को cradle में lock करो<br>
        Cradle घुमाओ, material gravity से गिरेगा
      </div>
    `
  },
  {
      question: `<P style="color: brown;">Unit-3: Stopping Methods<br> <b>Short Questions</b></p>`,
      answer: ``,
    },
      {
    question: `29. What is Stoping?`,
    answer: `
      <p>Stoping is the process of extracting ore from an underground mineral deposit in a systematic manner from blocks prepared by development work.</p>
      <p>The open space formed after removal of ore is called a <b>stope</b>. Development work prepares the block, while stoping is the actual production of ore from that block.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Development = Block तैयार करना<br>
        Stoping = Block से ore निकालना
      </div>
    `
  },
  {
    question: `***30. What is Underhand Stoping?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Underhand stoping is a method in which ore is worked <b>downward from the upper level to the lower level</b>.</p>
      <ol>
        <li>The stope is worked in benches or steps.</li>
        <li>The miner stands on solid ore or on a bench.</li>
        <li>The working face remains below the miner.</li>
        <li>Shot holes are drilled downward.</li>
        <li>Broken ore is removed through chutes or by shovelling to the lower level.</li>
      </ol>
      <p>It is generally used for thin and steeply dipping veins having strong wall rocks. Downward drilling is easy, but water may collect in the working place.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Underhand = ऊपर से नीचे<br>
        Face पैरों के नीचे, drilling downward
      </div>
    `
  },
  {
    question: `***31. What is Overhand Stoping?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Overhand stoping is a method in which ore is worked <b>upward from the lower level to the upper level</b>.</p>
      <ol>
        <li>Lower and upper levels are connected by raises.</li>
        <li>Stoping starts from the lower level or from a raise.</li>
        <li>The stope advances upward in benches or slices.</li>
        <li>The working face or back remains above the miner.</li>
        <li>Shot holes are drilled upward into the back.</li>
        <li>Broken ore falls down by gravity to chutes or draw points.</li>
      </ol>
      <p>It is also called <b>back stoping</b> because the stepped face looks like an inverted stair. It is more commonly used than underhand stoping.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Overhand = नीचे से ऊपर<br>
        Face सिर के ऊपर, drilling upward
      </div>
    `
  },
  {
    question: `****32. What is Shrinkage Stoping?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Shrinkage stoping is an overhand stoping method in which most of the broken ore is temporarily left in the stope.</p>
      <ol>
        <li>Ore is mined in horizontal slices from bottom to top.</li>
        <li>Broken ore remains in the stope and forms the working platform.</li>
        <li>It also gives temporary support to the hanging wall and footwall.</li>
        <li>Broken ore occupies more volume than solid ore due to swell.</li>
        <li>About 35 to 40 percent of broken ore is drawn from below to maintain working height.</li>
        <li>The remaining broken ore is drawn after the stope is completed.</li>
      </ol>
      <p>It is suitable for steeply dipping, regular ore bodies with strong walls. The ore should not cake, oxidise or catch fire while stored in the stope.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Shrinkage = Broken ore stope में रखो<br>
        वही platform, वही wall support
      </div>
    `
  },
  {
    question: `****33. What is Cut and Fill Stoping?`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Cut and fill stoping is an overhand stoping method in which ore is mined in horizontal slices and the empty space is filled after removal of each slice.</p>
      <ol>
        <li>Ore is drilled and blasted in a horizontal slice or cut.</li>
        <li>All broken ore is removed from the stope.</li>
        <li>The empty space is filled with waste rock, sand, tailings or paste fill.</li>
        <li>Fill is brought up to a suitable height below the back.</li>
        <li>The fill supports the stope walls.</li>
        <li>The fill also forms the working platform for mining the next slice.</li>
        <li>The cycle of cutting and filling is repeated upward.</li>
      </ol>
      <p>It is suitable for weak wall rocks, irregular ore bodies and high-grade ore. It gives high recovery and low dilution, but it is costly and slow.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Cut = Ore slice निकालो<br>
        Fill = खाली जगह waste से भरो
      </div>
    `
  },
  {
    question: `34. What are the factors affecting the selection of a Stoping Method?<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>The selection of a stoping method depends on the following factors:</p>
      <ol>
        <li><b>Shape and size of ore body:</b> Regular or irregular shape affects the method.</li>
        <li><b>Dip of ore body:</b> Steep dip helps gravity flow of broken ore.</li>
        <li><b>Thickness or width:</b> Narrow and wide ore bodies require different methods.</li>
        <li><b>Strength of ore:</b> Strong ore can stand without much support.</li>
        <li><b>Strength of wall rocks:</b> Weak hanging wall and footwall need support or filling.</li>
        <li><b>Grade and value of ore:</b> High-grade ore can bear a costly and selective method.</li>
        <li><b>Distribution of values:</b> Uniform or irregular grade distribution affects selectivity.</li>
        <li><b>Depth of deposit:</b> Greater depth increases rock pressure and support requirement.</li>
        <li><b>Faults and joints:</b> Disturbed ground requires a safer and more supported method.</li>
        <li><b>Water condition:</b> Wet ground affects drilling, mucking and stability.</li>
        <li><b>Required production:</b> High production needs a mechanised and fast method.</li>
        <li><b>Recovery and dilution:</b> Method should give maximum recovery with minimum dilution.</li>
        <li><b>Cost of mining:</b> Development, support, filling and labour cost should be economical.</li>
        <li><b>Safety and surface protection:</b> Method should be safe for workers and should prevent harmful subsidence.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Dip, Thickness, Strength, Grade<br>
        Depth, Production, Recovery, Cost
      </div>
    `
  },
  {
    question: `****35. Differentiate between Underhand Stoping and Overhand Stoping.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
    <div class="table-container">

        <table>
            <tr>
                <th>Basis</th>
                <th>Underhand Stoping</th>
                <th>Overhand Stoping</th>
                </tr>
                <tr>
                    <td>Direction of working</td>
                    <td>Ore is worked downward.</td>
                    <td>Ore is worked upward.</td>
                </tr>
                <tr>
                    <td>Starting level</td>
                    <td>Starts from the upper level.</td>
                    <td>Starts from the lower level.</td>
            </tr>
            <tr>
                <td>Position of face</td>
                <td>Face remains below the miner.</td>
                <td>Face or back remains above the miner.</td>
            </tr>
            <tr>
                <td>Drilling</td>
                <td>Holes are drilled downward. Drilling is easier.</td>
            <td>Holes are drilled upward. Drilling is comparatively difficult.</td>
            </tr>
            <tr>
            <td>Working platform</td>
            <td>Miner stands on solid ore or bench.</td>
            <td>Miner stands on broken ore, fill, stulls or platform.</td>
            </tr>
            <tr>
                <td>Removal of broken ore</td>
            <td>Ore may require shovelling to chutes unless dip is steep.</td>
            <td>Broken ore falls easily by gravity to chutes.</td>
            </tr>
            <tr>
                <td>Water</td>
                <td>Water may collect in the working place.</td>
            <td>Water drains away towards the lower level.</td>
            </tr>
            <tr>
                <td>Back condition</td>
            <td>Working face is below, so direct fall from face is less.</td>
            <td>Back is overhead and needs regular scaling and support.</td>
            </tr>
            <tr>
                <td>Suitability</td>
                <td>Suitable where walls are strong and little waste is broken.</td>
                <td>Suitable for steep ore bodies where gravity helps muck removal.</td>
            </tr>
            <tr>
                <td>Use</td>
                <td>Less commonly used.</td>
                <td>More commonly used.</td>
            </tr>
        </table>
        </div>
        <div class="note-box">
            <b>Note- याद करने की ट्रिक:</b><br>
            Underhand = ऊपर से नीचे, downward drilling<br>
            Overhand = नीचे से ऊपर, gravity से muck नीचे
        </div>
    `
    },
    {
      question: `<P style="color: brown;">Long Questions (बहत महत्वपूर्ण)</p>`,
      answer: ``,
    },
    {
    question: `***36. Describe the Underhand Stoping Method.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Underhand stoping is a method in which ore is extracted downward from the upper level towards the lower level.</p>
      <p><b>Method of working:</b></p>
      <ol>
        <li>The ore block is prepared between upper and lower levels.</li>
        <li>A winze or raise is made to connect the levels and provide access.</li>
        <li>Stoping starts from the top of the ore block near the upper level.</li>
        <li>A horizontal slice of ore is drilled and blasted.</li>
        <li>The stope is then worked downward in benches or steps.</li>
        <li>The miner stands on solid ore or on a bench and drills holes downward.</li>
        <li>Broken ore rolls or is shovelled to chutes or winze and taken to the lower level.</li>
        <li>Scaling and support are done where required.</li>
        <li>The cycle of drilling, blasting and muck removal is repeated until the lower level is reached.</li>
      </ol>
      <p>This method is suitable for thin, steeply dipping veins with strong wall rocks. Downward drilling is easy and the miner gets firm footing, but water may collect in the stope and muck removal may require extra labour.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Upper level से शुरू, benches बनाते हुए नीचे<br>
        Miner solid ore पर, drilling downward
      </div>
    `
  },
  {
    question: `****37. Describe the Overhand Stoping Method.`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Overhand stoping is a method in which ore is extracted upward from the lower level towards the upper level. It is also called back stoping.</p>
      <p><b>Method of working:</b></p>
      <ol>
        <li>The ore block is prepared between lower and upper levels.</li>
        <li>Raises are driven at suitable intervals to connect the two levels.</li>
        <li>Chutes or draw points are made on the lower level for removal of broken ore.</li>
        <li>Stoping starts from the lower level or from the bottom of a raise.</li>
        <li>The stope advances upward in stepped benches or slices.</li>
        <li>The miner drills holes upward into the back of the stope.</li>
        <li>After blasting, broken ore falls down by gravity to the chutes.</li>
        <li>The back and walls are scaled and supported by stulls or other support where required.</li>
        <li>The cycle is repeated until the upper level is reached.</li>
      </ol>
      <p>The stepped face looks like an inverted stair. This method is suitable for steeply dipping veins with strong ore and stable walls. Gravity helps in muck removal, but the overhead back must be carefully inspected and supported.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Lower level से शुरू, benches बनाते हुए ऊपर<br>
        Drilling upward, muck gravity से नीचे
      </div>
    `
  },
  {
    question: `****38. Describe the Shrinkage Stoping Method with a diagram.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Shrinkage stoping is an overhand stoping method in which most of the broken ore is left in the stope during mining.</p>
      <p><b>Method of working:</b></p>
      <ol>
        <li>Haulage level, draw points and chutes are prepared below the stope.</li>
        <li>Raises are provided for manway, ventilation and access.</li>
        <li>An undercut is made at the bottom of the ore block.</li>
        <li>Ore is drilled and blasted in horizontal slices from bottom to top.</li>
        <li>Broken ore is not fully removed. It remains in the stope.</li>
        <li>The broken ore forms the working platform for miners.</li>
        <li>It also supports the hanging wall and footwall.</li>
        <li>Broken ore swells and occupies more volume than solid ore.</li>
        <li>About 35 to 40 percent of broken ore is drawn from chutes to maintain proper working height.</li>
        <li>Drilling and blasting of the next slice are done from the broken ore platform.</li>
        <li>When the stope reaches the upper level, the remaining broken ore is drawn out completely.</li>
      </ol>
      <p>It is suitable for narrow, steeply dipping and regular ore bodies with strong walls. Ore should not be sticky and should not oxidise or cake during storage in the stope.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Broken ore stope में ही रखो<br>
        Platform भी वही, wall support भी वही<br>
        सिर्फ swell वाला हिस्सा नीचे निकालो
      </div>
    `
  },
  {
    question: `****39. Describe the Cut and Fill Stoping Method with a diagram.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Cut and fill stoping is an overhand stoping method in which ore is mined in slices and the empty space is filled with waste material.</p>
      <p><b>Method of working:</b></p>
      <ol>
        <li>Levels, raises, ore pass and fill pass are prepared for the stope.</li>
        <li>Stoping starts from the bottom of the ore block.</li>
        <li>A horizontal slice or cut of ore is drilled and blasted.</li>
        <li>All broken ore is removed from the stope through ore pass or chutes.</li>
        <li>The empty space is filled with waste rock, sand, tailings or paste fill.</li>
        <li>Fill is raised up to a suitable height below the back, leaving working space for the next slice.</li>
        <li>The fill supports the hanging wall and footwall.</li>
        <li>The fill surface forms the working platform for miners and machines.</li>
        <li>The next ore slice is drilled and blasted from the fill platform.</li>
        <li>The cycle of cutting, muck removal and filling is repeated upward.</li>
      </ol>
      <p>It is suitable for irregular and high-grade ore bodies and for weak wall rocks. It gives high recovery and low dilution, but filling makes the method costly and slow.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        एक slice ore निकालो<br>
        खाली जगह fill से भरो<br>
        Fill पर खड़े होकर अगला slice काटो
      </div>
    `
  },
  {
    question: `40. Compare Shrinkage Stoping and Cut and Fill Stoping.<span class="corner-blink">V.V.I</span>`,
    answer: `
        <div class="table-container">

            <table>
            <tr>
            <th>Basis</th>
            <th>Shrinkage Stoping</th>
            <th>Cut and Fill Stoping</th>
            </tr>
            <tr>
            <td>Direction of working</td>
            <td>Overhand, from bottom to top.</td>
            <td>Overhand, from bottom to top.</td>
            </tr>
            <tr>
            <td>Broken ore</td>
            <td>Most broken ore remains in the stope till completion.</td>
            <td>All broken ore is removed after each slice.</td>
            </tr>
            <tr>
            <td>Working platform</td>
            <td>Broken ore forms the platform.</td>
            <td>Backfill forms the platform.</td>
            </tr>
            <tr>
                <td>Wall support</td>
                <td>Broken ore supports the walls.</td>
                <td>Waste fill supports the walls.</td>
            </tr>
            <tr>
                <td>Wall condition</td>
                <td>Strong hanging wall and footwall are required.</td>
            <td>Weak or unstable walls can be worked.</td>
            </tr>
            <tr>
                <td>Shape of ore body</td>
                <td>Suitable for regular and steeply dipping ore bodies.</td>
            <td>Suitable for irregular and steeply dipping ore bodies.</td>
            </tr>
            <tr>
                <td>Ore condition</td>
            <td>Ore should not stick, cake or oxidise.</td>
            <td>Ore condition is less restrictive because ore is removed immediately.</td>
            </tr>
            <tr>
                <td>Capital locked up</td>
                <td>Large quantity of ore and capital remain locked in stope.</td>
                <td>Very little ore remains locked up.</td>
            </tr>
            <tr>
                <td>Fill requirement</td>
            <td>No separate fill material is required.</td>
            <td>Regular supply and transport of fill material are required.</td>
            </tr>
            <tr>
                <td>Selectivity</td>
                <td>Moderate selectivity.</td>
                <td>High selectivity and low dilution.</td>
            </tr>
            <tr>
                <td>Cost and production</td>
            <td>Low capital cost but low to moderate productivity.</td>
            <td>Higher cost and slow cyclic production.</td>
            </tr>
            <tr>
            <td>Suitability</td>
            <td>Narrow steep veins in strong rock.</td>
            <td>High-grade irregular ore in weak rock.</td>
            </tr>
        </table>
        </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Shrinkage = Ore ही platform<br>
        Cut and Fill = Waste fill ही platform
      </div>
    `
  },
  {
    question: `41. Write the suitability, advantages and limitations of different Stoping Methods.<span class="corner-blink">V.V.I</span>`,
    answer: `
        <div class="table-container">
            <table >
                <tr>
                <th>Method</th>
                <th>Suitability</th>
                <th>Advantages</th>
                <th>Limitations</th>
                </tr>
                <tr>
                <td><b>Underhand Stoping</b></td>
                <td>Thin, steeply dipping veins with strong walls and little waste.</td>
                <td>
                    - Downward drilling is easy.<br>
                    - Miner stands on solid ore.<br>
                    - Less timber is required.<br>
                    - Ore sorting is easier.
                </td>
                <td>
                    - Water may collect in stope.<br>
                    - Muck may require shovelling.<br>
                    - Weak walls are difficult to support.<br>
                    - Limited mechanisation.
                </td>
                </tr>
                <tr>
                <td><b>Overhand Stoping</b></td>
                <td>Narrow to medium width, steeply dipping veins with strong ore and stable walls.</td>
                <td>
                    - Broken ore falls by gravity.<br>
                    - Face can be inspected closely.<br>
                    - Selective mining is possible.<br>
                    - Less development is required.
                </td>
                <td>
                    - Overhead back may fall.<br>
                    - Upward drilling is difficult.<br>
                    - Support may be required.<br>
                    - Fine ore may be lost in waste.
                </td>
                </tr>
                <tr>
                <td><b>Shrinkage Stoping</b></td>
                <td>Narrow, steep and regular ore bodies with strong walls. Ore should not cake or oxidise.</td>
                <td>
                    - Simple method.<br>
                    - Low capital cost.<br>
                    - Broken ore gives platform and wall support.<br>
                    - Good recovery.
                </td>
                <td>
                    - Large quantity of ore remains locked up.<br>
                    - Low productivity.<br>
                    - Labour intensive and difficult working condition.<br>
                    - Ore may hang up, cake or oxidise.
                </td>
                </tr>
                <tr>
                <td><b>Cut and Fill Stoping</b></td>
                <td>Steep, irregular and high-grade ore bodies with weak walls. Suitable where surface subsidence must be prevented.</td>
                <td>
                    - High recovery.<br>
                    - Low dilution.<br>
                    - Highly selective and flexible.<br>
                    - Fill supports walls and reduces subsidence.
                </td>
                <td>
                    - High mining cost.<br>
                    - Slow and cyclic production.<br>
                    - Fill material and transport are required.<br>
                    - Labour intensive.
                </td>
                </tr>
            </table>
        </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Underhand = Downward drilling<br>
        Overhand = Gravity mucking<br>
        Shrinkage = Ore platform<br>
        Cut and Fill = Fill platform
      </div>
    `
  },
  {
      question: `<P style="color: brown;"><b>11 to 13</b> Unit-11: Sub-level Stoping, Long Hole Stoping & Rock Burst</p>`,
      answer: ``,
    },
    {
    question: `****1. What is Sub-level Stoping? Explain with a diagram.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p>Sub-level stoping is an open stoping method in which the ore block between two main levels is divided by intermediate levels called <b>sub-levels</b>.</p>
      <ol>
        <li>Sub-level drifts are driven inside or near the ore body at suitable vertical intervals.</li>
        <li>Long holes are drilled from these sub-levels in ring or fan pattern.</li>
        <li>A slot is first made to provide free face for blasting.</li>
        <li>Ore is blasted in slices into the open stope.</li>
        <li>Broken ore falls by gravity to draw points at the bottom.</li>
        <li>Ore is loaded from draw points by LHD or other loaders.</li>
        <li>Workers do not normally enter the open stope.</li>
      </ol>
      <p>It is suitable for steep, thick and regular ore bodies having strong ore and strong wall rocks.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Main levels के बीच छोटे levels = Sub-levels<br>
        वहीं से ring drilling, ore नीचे draw point पर
      </div>
    `
  },
  {
    question: `2. Explain the preparation and working of Sub-level Stoping.`,
    answer: `
      <p><b>Preparation:</b></p>
      <ol>
        <li>Main haulage level and extraction level are prepared below the stope.</li>
        <li>Cross-cuts and draw points are made for loading broken ore.</li>
        <li>Ore pass is provided for transfer of ore to haulage level.</li>
        <li>Raises are driven for manway, ventilation and access.</li>
        <li>Sub-level drifts are driven at suitable vertical intervals between main levels.</li>
        <li>Slot raise is made at one end of the stope.</li>
        <li>Slot is enlarged to create free face for the first blast.</li>
        <li>Undercut or trough is prepared at the bottom of the stope.</li>
        <li>Crown pillar, rib pillar or sill pillar is left where required.</li>
      </ol>
      <p><b>Working:</b></p>
      <ol>
        <li>Ring or fan holes are drilled from sub-level drifts.</li>
        <li>Holes are charged with explosive and blasted in proper sequence.</li>
        <li>Ore slice breaks into the slot or open stope.</li>
        <li>Broken ore falls by gravity to the bottom of the stope.</li>
        <li>Ore is drawn through draw points and loaded by LHD.</li>
        <li>Big boulders are broken by secondary blasting if required.</li>
        <li>Blasting retreats slice by slice from slot towards the other end.</li>
        <li>After completion, empty stope may be backfilled.</li>
        <li>Pillars may be recovered later after filling adjacent stopes.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Preparation = Sub-level + Slot + Draw point<br>
        Working = Ring drilling + Blasting + Gravity mucking
      </div>
    `
  },
  {
    question: `3. Write the advantages and disadvantages of Sub-level Stoping.`,
    answer: `
      <p><b>Advantages:</b></p>
      <ol>
        <li>High production rate is obtained.</li>
        <li>Mechanised drilling and loading are possible.</li>
        <li>Workers do not enter the open stope, so safety is better.</li>
        <li>Broken ore moves by gravity to draw points.</li>
        <li>Cost per tonne is moderate to low in suitable ore bodies.</li>
        <li>Drilling and mucking can be done at different places.</li>
        <li>Large quantity of ore can be blasted in one round.</li>
        <li>Little support is required inside the stope.</li>
      </ol>
      <p><b>Disadvantages:</b></p>
      <ol>
        <li>Development work is costly, slow and complicated.</li>
        <li>It requires steep, regular ore body with strong walls.</li>
        <li>Method is non-selective.</li>
        <li>Dilution may be high due to wall overbreak.</li>
        <li>Some ore is lost in pillars.</li>
        <li>Long holes require accurate drilling. Deviation causes poor fragmentation and boulders.</li>
        <li>Large blast may cause vibration and air blast.</li>
        <li>High capital investment is required for machines and development.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        फायदा = High production + Safety + Gravity<br>
        नुकसान = Costly development + Dilution + Pillar loss
      </div>
    `
  },
  {
    question: `4. What is Long Hole Stoping? Describe it.`,
    answer: `
      <p>Long hole stoping is an open stoping method in which ore is broken by drilling long production holes in a planned pattern and blasting them in slices.</p>
      <ol>
        <li>Production drill is placed on drilling level or sub-level.</li>
        <li>Long holes are drilled generally parallel to each other.</li>
        <li>Down-the-hole or in-the-hole hammer drill may be used for long and large diameter holes.</li>
        <li>A slot is first opened to provide free face.</li>
        <li>Holes are charged and blasted slice by slice into the slot.</li>
        <li>Broken ore falls by gravity to draw points below.</li>
        <li>Ore is loaded by LHD and sent to ore pass.</li>
        <li>Empty stope may be backfilled after extraction.</li>
      </ol>
      <p>Long hole stoping is closely related to sub-level stoping. In many mines both names are used for similar method, but long hole stoping generally uses longer and larger diameter holes and fewer sub-levels.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Long hole = लंबे parallel holes<br>
        Slice blast करो, ore gravity से नीचे
      </div>
    `
  },
  {
    question: `****5. Explain the Long Hole Stoping Method with a diagram.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Diagram:</b></p>
      <br><br><br><br>
      <p><b>Method of working:</b></p>
      <ol>
        <li>Stope limits are marked according to ore body shape and grade.</li>
        <li>Drilling level or sub-level is prepared above or within the stope block.</li>
        <li>Extraction level, draw points and ore pass are prepared below the stope.</li>
        <li>Slot raise is driven and enlarged to form a vertical slot.</li>
        <li>Long parallel holes are drilled in rows according to designed burden and spacing.</li>
        <li>Hole length, diameter and direction are checked for accuracy.</li>
        <li>Holes are charged with suitable explosive.</li>
        <li>First row of holes is blasted into the slot.</li>
        <li>Next rows are blasted in sequence, so stope retreats slice by slice.</li>
        <li>Broken ore falls to draw points and is loaded by LHD.</li>
        <li>Oversize boulders are broken at draw point if required.</li>
        <li>After stope is emptied, it may be backfilled to support walls and recover adjacent pillars.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Slot बनाओ → Long holes drill करो<br>
        Row by row blast → Draw point से ore निकालो
      </div>
    `
  },
  {
    question: `6. Write the applications of Long Hole Stoping.`,
    answer: `
      <p>Long hole stoping is applied under the following conditions:</p>
      <ol>
        <li>Large and thick ore bodies where high production is required.</li>
        <li>Steeply dipping ore bodies where broken ore can flow by gravity.</li>
        <li>Regular ore bodies with well-defined boundaries.</li>
        <li>Strong ore and strong hanging wall and footwall.</li>
        <li>Metalliferous mines such as copper, gold, iron, lead and zinc mines.</li>
        <li>Mechanised mines using production drills and LHD loaders.</li>
        <li>Primary and secondary stopes where empty stope is later backfilled.</li>
        <li>Ore bodies of varying thickness where hole pattern can be designed according to shape.</li>
        <li>Places where workers should not enter the open stope for safety.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Large + Steep + Regular + Strong<br>
        यही चार conditions long hole के लिए best हैं
      </div>
    `
  },
  {
    question: `7. Write the advantages and disadvantages of Long Hole Stoping.`,
    answer: `
      <p><b>Advantages:</b></p>
      <ol>
        <li>Very high productivity is obtained.</li>
        <li>Cost per tonne is low in large suitable ore bodies.</li>
        <li>Mechanised drilling and loading are possible.</li>
        <li>Workers do not enter the open stope.</li>
        <li>Broken ore is removed by gravity through draw points.</li>
        <li>Large slices can be blasted at one time.</li>
        <li>Continuous supply of ore can be maintained.</li>
        <li>Less support is required inside the stope.</li>
        <li>Backfilling can improve recovery of pillars.</li>
      </ol>
      <p><b>Disadvantages:</b></p>
      <ol>
        <li>High capital cost for production drills, LHD and development.</li>
        <li>Accurate drilling is essential. Hole deviation causes dilution and poor fragmentation.</li>
        <li>It is not suitable for weak walls and irregular ore bodies.</li>
        <li>Dilution and ore loss may occur at stope boundaries.</li>
        <li>Large blast may cause ground vibration and air blast.</li>
        <li>Big boulders and hang-ups may occur at draw points.</li>
        <li>Method is less selective than cut and fill stoping.</li>
        <li>Some ore may remain locked in pillars if backfill is not used.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        फायदा = Fast production + Low cost + Safety<br>
        नुकसान = Drilling accuracy + Dilution + High capital
      </div>
    `
  },
  {
    question: `8. Differentiate between Sub-level Stoping and Long Hole Stoping.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>Both methods are closely related open stoping methods. In some mines the names are used almost synonymously. The general difference is given below:</p>
        <div class="table-container">

      
            <table>
                <tr>
                <th>Basis</th>
                <th>Sub-level Stoping</th>
                <th>Long Hole Stoping</th>
                </tr>
                <tr>
                <td>Basic idea</td>
                <td>Stope is divided by several intermediate sub-levels.</td>
                <td>Ore is broken mainly by long production holes.</td>
                </tr>
                <tr>
                <td>Number of sub-levels</td>
                <td>More sub-levels at shorter vertical intervals.</td>
                <td>Fewer sub-levels or only one drilling level may be used.</td>
                </tr>
                <tr>
                <td>Drilling place</td>
                <td>Drilling is done from different sub-level drifts.</td>
                <td>Drilling is done from drilling level or widely spaced sub-level.</td>
                </tr>
                <tr>
                <td>Hole pattern</td>
                <td>Ring or fan pattern is common.</td>
                <td>Parallel hole pattern is common.</td>
                </tr>
                <tr>
                <td>Hole diameter</td>
                <td>Generally smaller, about 50 to 70 mm.</td>
                <td>Generally larger, about 75 to 150 mm.</td>
                </tr>
                <tr>
                <td>Hole length</td>
                <td>Generally shorter, commonly below 30 m.</td>
                <td>Longer holes, commonly 30 to 60 m or more.</td>
                </tr>
                <tr>
                <td>Drill used</td>
                <td>Top hammer production drill is common.</td>
                <td>DTH or in-the-hole hammer drill is common.</td>
                </tr>
                <tr>
                <td>Development</td>
                <td>More development due to many sub-levels.</td>
                <td>Less sub-level development.</td>
                </tr>
                <tr>
                <td>Stope size</td>
                <td>Medium to large stopes.</td>
                <td>Large stopes with high production.</td>
                </tr>
                <tr>
                <td>Flexibility</td>
                <td>More flexible for changing ore shape.</td>
                <td>Less flexible, needs regular ore body.</td>
                </tr>
                <tr>
                <td>Production</td>
                <td>High production.</td>
                <td>Very high production.</td>
                </tr>
            </table>
        </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sub-level = ज्यादा sub-levels + ring holes<br>
        Long hole = कम sub-levels + लंबे parallel holes
      </div>
    `
  },
    {
    question: `9. Under what conditions is Sub-level Stoping selected?`,
    answer: `
      <p>Sub-level stoping is selected under the following conditions:</p>
      <ol>
        <li><b>Steep dip:</b> Ore body dip should generally be more than 45 to 50 degrees, preferably 60 to 90 degrees.</li>
        <li><b>Footwall slope:</b> Footwall inclination should be more than angle of repose of broken ore, so ore flows by gravity.</li>
        <li><b>Thickness:</b> Ore body should be medium thick to thick, commonly about 6 to 30 m wide.</li>
        <li><b>Shape:</b> Tabular or lenticular ore body with large strike length and vertical extent is suitable.</li>
        <li><b>Regular boundaries:</b> Ore boundaries should be regular and well defined.</li>
        <li><b>Strong ore:</b> Ore should be moderate to strong and competent.</li>
        <li><b>Strong walls:</b> Hanging wall and footwall should stand without excessive caving or slabbing.</li>
        <li><b>Uniform grade:</b> Grade and thickness should be fairly uniform because method is non-selective.</li>
        <li><b>Moderate depth:</b> Depth should not be excessive, otherwise stress and pillar problems increase.</li>
        <li><b>High production:</b> Large reserve and high production requirement justify costly development.</li>
        <li><b>Mechanisation:</b> Production drills, LHD loaders and proper ore handling system should be available.</li>
        <li><b>Backfill facility:</b> Backfill arrangement is useful for pillar recovery and ground control.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Steep + Thick + Regular + Strong walls<br>
        यही sub-level stoping की main conditions हैं
      </div>
    `
  },
  {
    question: `10. Under what conditions is the Long Hole Stoping Method adopted?`,
    answer: `
      <p>Long hole stoping is adopted under the following conditions:</p>
      <ol>
        <li><b>Large ore body:</b> Ore reserve should be large enough for bulk mining.</li>
        <li><b>Steep dip:</b> Dip should generally be more than about 55 degrees for gravity flow of broken ore.</li>
        <li><b>Relatively thick deposit:</b> Ore body should be thick enough for large stopes and long hole pattern.</li>
        <li><b>Regular shape:</b> Ore body shape and boundaries should be regular and clearly defined.</li>
        <li><b>Strong ore and walls:</b> Ore, hanging wall and footwall should be strong and competent.</li>
        <li><b>Uniform grade:</b> Grade distribution should be fairly uniform because selectivity is low.</li>
        <li><b>Accurate drilling:</b> Long holes must be drilled accurately to control dilution and fragmentation.</li>
        <li><b>Mechanised mining:</b> Production drill, LHD, ore pass and draw point system should be available.</li>
        <li><b>High production requirement:</b> Method is adopted where very high output and low cost per tonne are required.</li>
        <li><b>Capital availability:</b> Sufficient capital should be available for machines and development.</li>
        <li><b>Backfill arrangement:</b> Backfill facility is preferred for recovery of pillars and control of ground movement.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Large + Steep + Thick + Regular + Strong<br>
        साथ में accurate long hole drilling जरूरी
      </div>
    `
  },
  {
    question: `11. What is a Rock Burst?`,
    answer: `
      <p>Rock burst is the sudden and violent failure of highly stressed brittle rock in an underground mine.</p>
      <p>Rock around an excavation stores elastic strain energy due to high stress. When stress exceeds rock strength, this energy is released suddenly. Broken rock is thrown violently into the opening with noise and vibration.</p>
      <ol>
        <li>It occurs mainly in deep and high-stress mines.</li>
        <li>Strong and brittle rock is more prone to rock burst.</li>
        <li>It may damage roadways, stopes, support and machinery.</li>
        <li>It is dangerous for workers working near the face or pillar.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rock में stored energy अचानक release<br>
        Rock टूटकर opening में फेंका जाता है = Rock burst
      </div>
    `
  },
  {
    question: `12. Write the main causes of Rock Burst.`,
    answer: `
      <p>The main causes of rock burst are:</p>
      <ol>
        <li><b>Great depth:</b> Overburden pressure and rock stress increase with depth.</li>
        <li><b>High in-situ stress:</b> Vertical stress and horizontal tectonic stress store large strain energy in rock.</li>
        <li><b>Strong brittle rock:</b> Hard brittle rock stores energy and fails suddenly instead of yielding slowly.</li>
        <li><b>Stress concentration:</b> Excavation causes stress to concentrate around face, corners, pillars and remnants.</li>
        <li><b>High-stress pillars:</b> Small pillars and leftover remnants carry excessive load.</li>
        <li><b>Irregular mining layout:</b> Unplanned stopes, multiple faces and converging workings increase stress.</li>
        <li><b>Geological structures:</b> Faults, dykes, folds and hard roof strata may concentrate stress.</li>
        <li><b>Large open span:</b> Large goaf or open stope transfers load to surrounding pillars.</li>
        <li><b>Blasting disturbance:</b> Blast vibration may trigger failure of already highly stressed rock.</li>
        <li><b>Rapid advance:</b> Fast face advance may not allow stress to redistribute gradually.</li>
        <li><b>Delayed backfill:</b> Empty stope left for long time increases load on pillars and walls.</li>
        <li><b>Weak or rigid support:</b> Support unable to yield with rock movement may fail suddenly.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Depth + Brittle rock + Stress concentration<br>
        Pillar, fault और blasting trigger बनते हैं
      </div>
    `
  },
  {
    question: `13. Write the preventive measures for Rock Burst.`,
    answer: `
      <p>The preventive measures for rock burst are:</p>
      <ol>
        <li><b>Proper mine planning:</b> Mining sequence should avoid high-stress pillars and remnants.</li>
        <li><b>Regular layout:</b> Stopes and roadways should be planned in regular pattern.</li>
        <li><b>Proper pillar design:</b> Pillar size should be sufficient for depth and rock stress.</li>
        <li><b>Backfilling:</b> Empty stopes should be filled timely to support walls and share load.</li>
        <li><b>Destress drilling:</b> Large diameter holes are drilled ahead of face to release stress.</li>
        <li><b>Destress blasting:</b> Controlled blasting is done to fracture and soften highly stressed rock.</li>
        <li><b>Preconditioning:</b> Hydraulic fracturing or water infusion may be used in suitable conditions.</li>
        <li><b>Controlled blasting:</b> Charge per delay and blast vibration should be limited.</li>
        <li><b>Yielding support:</b> Yielding rock bolts, mesh and shotcrete should be used to absorb energy.</li>
        <li><b>Proper excavation size:</b> Very large open spans should be avoided in burst-prone ground.</li>
        <li><b>Microseismic monitoring:</b> Rock noise and seismic events should be monitored for warning.</li>
        <li><b>Exclusion and re-entry time:</b> Workers should be kept away after blasting or during high-risk period.</li>
        <li><b>Remote operation:</b> Remote controlled machines should be used in dangerous areas where possible.</li>
        <li><b>Regular inspection:</b> Popping sound, spalling, cracking and support damage should be reported immediately.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sequence सही + Backfill + Destressing<br>
        Yielding support + Microseismic monitoring
      </div>
    `
  },
  {
    question: `14. Why is the problem of Rock Burst more common in Deep Mines?`,
    answer: `
      <p>Rock burst is more common in deep mines due to the following reasons:</p>
      <ol>
        <li><b>Overburden pressure increases:</b> Weight of overlying strata increases with depth.</li>
        <li><b>Rock stress increases:</b> Vertical stress increases approximately with depth of mining.</li>
        <li><b>Tectonic stress:</b> Horizontal stress may also be high in deep geological formations.</li>
        <li><b>More strain energy:</b> Highly stressed rock stores large elastic strain energy.</li>
        <li><b>Stress near rock strength:</b> Rock comes closer to its failure strength before excavation.</li>
        <li><b>Stress concentration:</b> Excavation further concentrates stress around face and pillars.</li>
        <li><b>Heavy pillar load:</b> Pillars in deep mines carry very high load from surrounding goaf.</li>
        <li><b>Brittle failure:</b> Strong rock at depth may fail suddenly and violently.</li>
        <li><b>Dynamic disturbance:</b> Blasting or nearby seismic event can trigger release of stored energy.</li>
      </ol>
      <p>Therefore, as depth increases, stress and stored energy increase, and chance of rock burst becomes higher.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Depth ज्यादा = Stress ज्यादा<br>
        Stress ज्यादा = Stored energy ज्यादा = Rock burst risk ज्यादा
      </div>
    `
  },
  {
    question: `15. Write a short note on Rock Burst.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>Rock burst is a sudden and violent failure of highly stressed brittle rock in underground mines. It occurs when elastic strain energy stored in rock is released suddenly and broken rock is thrown into the excavation.</p>
      <p>It is common in deep mines where overburden pressure and tectonic stress are high. Main causes are great depth, strong brittle rock, stress concentration around pillars and remnants, faults, irregular mining layout, large open spans and blasting disturbance.</p>
      <p>Rock burst may cause injury to workers, damage to support, blockage of roadways and damage to machinery. Popping and cracking sounds, spalling of rock and increased microseismic activity may give warning.</p>
      <p>It can be controlled by proper mining sequence, avoidance of remnants, correct pillar design, timely backfilling, destress drilling and blasting, controlled blasting, yielding support and microseismic monitoring. Workers should be excluded from high-risk areas after blasting and during increased seismic activity.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rock burst = Stored energy का violent release<br>
        Control = Planning + Backfill + Destressing + Monitoring
      </div>
    `
  },
  {
    question: `<P style="color: brown;">Unit-12: Important Metalliferous Underground Mines</p>`,
    answer: ``,
    },
      {
    question: `16. Give an introduction to Kolar Gold Mines.`,
    answer: `
      <p>Kolar Gold Fields, commonly called KGF, is a historic gold mining area in Kolar district of Karnataka, about 100 km east of Bengaluru.</p>
      <ol>
        <li>Gold occurs in auriferous quartz veins in the Kolar schist belt.</li>
        <li>Champion Reef, Mysore and Nundydroog were the main mines.</li>
        <li>Modern mining started in 1880 under John Taylor and Sons.</li>
        <li>Later the mines were worked by Bharat Gold Mines Limited.</li>
        <li>About 800 tonnes of gold was produced between 1880 and 2001.</li>
        <li>Champion Reef workings reached more than 3.2 km below surface.</li>
        <li>It was one of the deepest gold mining areas in the world.</li>
        <li>Mines were closed in 2001 due to great depth, high cost and uneconomic working.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        KGF = Karnataka + Gold quartz reef<br>
        Champion Reef + 3.2 km depth + Closed 2001
      </div>
    `
  },
  {
    question: `17. What are the major problems of Deep Mining in Kolar Gold Mines?<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>The major problems of deep mining in Kolar Gold Mines were:</p>
      <ol>
        <li><b>Rock burst:</b> High rock stress caused sudden violent failure of rock.</li>
        <li><b>High temperature:</b> Virgin rock temperature increased greatly with depth.</li>
        <li><b>Ventilation difficulty:</b> Large quantity of air had to be supplied through long airways.</li>
        <li><b>Cooling cost:</b> Refrigeration and air cooling were required for comfortable working.</li>
        <li><b>Hoisting problem:</b> Men, material and ore had to be hoisted from more than 3 km depth.</li>
        <li><b>Long travelling time:</b> Workers spent much time reaching and returning from working faces.</li>
        <li><b>Ground support:</b> High stress damaged roadways, pillars and support.</li>
        <li><b>Water pumping:</b> Mine water had to be pumped to surface from great depth.</li>
        <li><b>Narrow veins:</b> Gold veins were narrow and irregular at many places, causing dilution.</li>
        <li><b>Low grade and high cost:</b> Cost of deep mining became higher than value of gold recovered.</li>
        <li><b>Development cost:</b> Shaft deepening and level development required heavy capital.</li>
        <li><b>Safety risk:</b> Rock burst, heat stress and long escape distance increased danger.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Kolar deep problem = Rock burst + Heat<br>
        Ventilation + Hoisting + High cost
      </div>
    `
  },
  {
    question: `18. Explain the problems of Temperature and Ventilation in Deep Mining.`,
    answer: `
      <p><b>Temperature problems:</b></p>
      <ol>
        <li>Virgin rock temperature increases with depth due to geothermal gradient.</li>
        <li>Hot rock transfers heat to mine air.</li>
        <li>Air descending in shaft is heated by auto-compression, about 1 degree C per 100 m depth.</li>
        <li>Diesel machines, electric motors, blasting and fissure water add more heat.</li>
        <li>Humidity increases, so sweat does not evaporate easily.</li>
        <li>High wet-bulb temperature causes heat stress, fatigue and low productivity.</li>
        <li>Refrigeration plant and chilled water system may be required.</li>
      </ol>
      <p><b>Ventilation problems:</b></p>
      <ol>
        <li>Air has to travel through long shafts and roadways.</li>
        <li>Ventilation resistance and pressure loss increase.</li>
        <li>Large fan pressure and more power are required.</li>
        <li>Air leakage increases through old workings and stoppings.</li>
        <li>Dust, blasting fumes and diesel exhaust must be diluted and removed.</li>
        <li>Fresh air quantity decreases at distant faces if ventilation network is poor.</li>
        <li>Cooling of large air quantity is costly.</li>
        <li>Ventilation doors, regulators, booster fans and refrigeration increase maintenance cost.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Depth = Hot rock + Auto-compression<br>
        Long airway = Resistance + Leakage + Fan power
      </div>
    `
  },
  {
    question: `19. Write a short note on Balaghat (Bharveli) Manganese Mine.`,
    answer: `
      <p>Balaghat manganese mine is situated at Bharveli in Balaghat district of Madhya Pradesh. It is worked by MOIL Limited.</p>
      <ol>
        <li>Mining at Balaghat started in 1903.</li>
        <li>It is the largest mine of MOIL.</li>
        <li>It is known as the deepest underground manganese mine in Asia.</li>
        <li>Mining depth has exceeded 400 m from surface.</li>
        <li>Ore body thickness is about 5 to 10 m at different places.</li>
        <li>Dip of ore body varies roughly from 40 to 80 degrees.</li>
        <li>Underground mining is done mainly by flat-back or horizontal cut and fill method.</li>
        <li>Worked-out voids are filled with waste rock and sand.</li>
        <li>Ore is hoisted through shafts.</li>
        <li>Balaghat produces good quality manganese ore.</li>
        <li>A ferro-manganese plant of about 12,000 tonnes per annum capacity is located at Balaghat mine.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Balaghat = Bharveli + MOIL + Manganese<br>
        Deepest underground Mn mine + Cut and fill
      </div>
    `
  },
  {
    question: `20. Write the economic importance of Balaghat Manganese Mine.`,
    answer: `
      <p>The economic importance of Balaghat manganese mine is as follows:</p>
      <ol>
        <li>Manganese is essential for steel making.</li>
        <li>High grade ore is used for ferro-manganese production.</li>
        <li>Medium grade ore is used for silico-manganese production.</li>
        <li>Manganese removes oxygen and sulphur from steel.</li>
        <li>It increases strength, hardness and wear resistance of steel.</li>
        <li>Balaghat is a major source of domestic manganese ore.</li>
        <li>It reduces dependence on imported manganese ore.</li>
        <li>Ferro-manganese plant gives value addition at mine site.</li>
        <li>Mine provides direct and indirect employment in Balaghat region.</li>
        <li>It supports transport, workshops, township and local business.</li>
        <li>It earns revenue for MOIL and government through taxes and royalty.</li>
        <li>Expansion of mine will help meet increasing manganese demand of Indian steel industry.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Manganese = Steel की strength<br>
        Balaghat = Domestic supply + Ferro-manganese + Employment
      </div>
    `
  },
  {
    question: `21. Describe the Mosabani Copper Mines.`,
    answer: `
      <p>Mosabani copper mine is situated in East Singhbhum district of Jharkhand, near Ghatshila. It belongs to the Singhbhum copper belt and was worked by Hindustan Copper Limited under Indian Copper Complex.</p>
      <ol>
        <li>Mosabani including Badia mine came into production in 1928.</li>
        <li>It was one of the oldest copper mines of India.</li>
        <li>Main copper mineral is chalcopyrite, with pyrite and pyrrhotite.</li>
        <li>Ore body width varied from about 1.5 m to 30 m.</li>
        <li>Average dip of ore body was about 30 degrees.</li>
        <li>Mine was developed to about 1.2 km depth.</li>
        <li>Room and pillar and post-pillar stoping methods were used according to ore width and depth.</li>
        <li>Ore was treated in Mosabani concentrator plant to produce copper concentrate.</li>
        <li>Mosabani mine was closed in 1997.</li>
        <li>Main reasons were great depth, rising production cost, low copper price and reduced import duty.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Mosabani = Singhbhum + Copper + Chalcopyrite<br>
        1.2 km deep + Closed 1997
      </div>
    `
  },
  {
    question: `22. Describe the Khetri Copper Mines.`,
    answer: `
      <p>Khetri copper mines are situated in Jhunjhunu district of Rajasthan. They are worked by Hindustan Copper Limited as Khetri Copper Complex.</p>
      <ol>
        <li>Main underground mines are Khetri and Kolihan.</li>
        <li>Banwas and Chandmari are other important copper blocks of the area.</li>
        <li>Deposit lies in the Khetri copper belt of Aravalli region.</li>
        <li>Main ore mineral is chalcopyrite, associated with pyrite and pyrrhotite.</li>
        <li>Ore occurs as disseminations, stringers, bands and lenticular bodies in schist and quartzite.</li>
        <li>Khetri and Kolihan are mechanised underground mines.</li>
        <li>Transverse open blasthole stoping is used in suitable blocks of Kolihan mine.</li>
        <li>Ore is treated in Khetri concentrator plant to produce copper concentrate.</li>
        <li>Smelter and refinery at Khetri have remained closed since 2008.</li>
        <li>Expansion of Khetri and Kolihan mines is planned to increase ore production.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Khetri = Rajasthan + HCL + Copper<br>
        Main mines = Khetri + Kolihan
      </div>
    `
  },
  {
    question: `23. Differentiate between Metal Mining and Coal Mining.`,
    answer: `
        <div class="table-container">
            <table >
                <tr>
                <th>Basis</th>
                <th>Metal Mining</th>
                <th>Coal Mining</th>
                </tr>
                <tr>
                <td>Deposit</td>
                <td>Vein, lode, lens or irregular ore body.</td>
                <td>Bedded and layered coal seam.</td>
                </tr>
                <tr>
                <td>Shape</td>
                <td>Irregular in thickness, dip and extent.</td>
                <td>More regular and continuous.</td>
                </tr>
                <tr>
                <td>Hardness</td>
                <td>Ore and rock are generally hard.</td>
                <td>Coal is comparatively soft.</td>
                </tr>
                <tr>
                <td>Method</td>
                <td>Stoping methods like cut and fill, sub-level and long hole stoping.</td>
                <td>Bord and pillar and longwall mining.</td>
                </tr>
                <tr>
                <td>Gas hazard</td>
                <td>Methane is generally absent or less.</td>
                <td>Methane gas hazard is important.</td>
                </tr>
                <tr>
                <td>Support</td>
                <td>Rock bolts, shotcrete, fill and pillars are used.</td>
                <td>Props, bars, roof bolts and powered support are used.</td>
                </tr>
                <tr>
                <td>Processing</td>
                <td>Crushing, grinding, flotation, smelting and refining are required.</td>
                <td>Screening, washing and sizing are mainly required.</td>
                </tr>
                <tr>
                <td>Value</td>
                <td>Small quantity of ore may have high value.</td>
                <td>Large quantity is mined for fuel value.</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Metal = Irregular hard ore body<br>
        Coal = Regular soft seam + Methane
      </div>
    `
  },
  {
    question: `24. Make a comparative study of Coal Mining and Metalliferous Mining.<span class="corner-blink">V.V.I</span>`,
    answer: `
        <div class="table-container">

            
            <table border="1" cellspacing="0" cellpadding="5">
                <tr>
                <th>Point</th>
                <th>Coal Mining</th>
                <th>Metalliferous Mining</th>
                </tr>
                <tr>
                <td>Nature of deposit</td>
                <td>Sedimentary bedded seam between roof and floor strata.</td>
                <td>Vein, lode, lens, disseminated or massive ore body.</td>
                </tr>
                <tr>
                <td>Continuity</td>
                <td>Seam is continuous over large area.</td>
                <td>Ore body may pinch, swell or terminate suddenly.</td>
                </tr>
                <tr>
                <td>Dip and thickness</td>
                <td>Usually gentle to moderate dip and fairly uniform thickness.</td>
                <td>Dip may be flat to vertical and thickness varies widely.</td>
                </tr>
                <tr>
                <td>Geological disturbance</td>
                <td>Fault, fold, washout and dyke disturb seam working.</td>
                <td>Fault and shear may control ore deposition but also disturb mining.</td>
                </tr>
                <tr>
                <td>Rock hardness</td>
                <td>Coal is soft and roof may be weak shale or sandstone.</td>
                <td>Ore and host rock are generally hard and abrasive.</td>
                </tr>
                <tr>
                <td>Mining method</td>
                <td>Bord and pillar, longwall and opencast mining.</td>
                <td>Cut and fill, shrinkage, sub-level, long hole, room and pillar and block caving.</td>
                </tr>
                <tr>
                <td>Development</td>
                <td>Roadways are driven in coal seam.</td>
                <td>Cross-cuts, levels, sub-levels, raises and ore passes are driven in ore and waste.</td>
                </tr>
                <tr>
                <td>Support</td>
                <td>Systematic support is required near face and goaf edge.</td>
                <td>Support depends on stope method; fill, pillars, bolts and shotcrete are used.</td>
                </tr>
                <tr>
                <td>Ventilation</td>
                <td>Mainly for methane dilution, dust and heat control.</td>
                <td>Mainly for dust, blasting fumes, diesel exhaust and heat control.</td>
                </tr>
                <tr>
                <td>Main hazards</td>
                <td>Methane explosion, coal dust explosion, fire, roof fall and inundation.</td>
                <td>Rock burst, fall of ground, dust, heat and blasting accidents.</td>
                </tr>
                <tr>
                <td>Explosive</td>
                <td>Permitted explosive is used in gassy coal mines.</td>
                <td>High strength explosive may be used for hard rock blasting.</td>
                </tr>
                <tr>
                <td>Production</td>
                <td>Bulk production of fuel.</td>
                <td>Production depends on ore grade and metal price.</td>
                </tr>
                <tr>
                <td>Recovery and dilution</td>
                <td>Coal loss in pillars and stone dilution are important.</td>
                <td>Ore loss in pillars and waste dilution directly reduce metal recovery.</td>
                </tr>
                <tr>
                <td>Processing</td>
                <td>Coal preparation plant for washing and sizing.</td>
                <td>Concentrator, smelter and refinery for metal extraction.</td>
                </tr>
                <tr>
                <td>Environmental problem</td>
                <td>Subsidence, mine fire, dust and acid mine drainage.</td>
                <td>Tailings, waste rock, heavy metals and acid mine drainage.</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Coal = Seam + Methane + Longwall/Bord-pillar<br>
        Metal = Ore body + Hard rock + Stoping + Concentrator
      </div>
    `
  },
  {
    question: `25. Write the names of major Metalliferous Underground Mines in India and their minerals.`,
    answer: `
        <div class="table-container">
            <table >
                <tr>
                <th>Mine</th>
                <th>State</th>
                <th>Mineral / Metal</th>
                </tr>
                <tr>
                <td>Hutti</td>
                <td>Karnataka</td>
                <td>Gold</td>
                </tr>
                <tr>
                <td>Rampura Agucha</td>
                <td>Rajasthan</td>
                <td>Zinc, lead and silver</td>
                </tr>
                <tr>
                <td>Sindesar Khurd</td>
                <td>Rajasthan</td>
                <td>Zinc, lead and silver</td>
                </tr>
                <tr>
                <td>Rajpura Dariba</td>
                <td>Rajasthan</td>
                <td>Zinc, lead and silver</td>
                </tr>
                <tr>
                <td>Zawar group</td>
                <td>Rajasthan</td>
                <td>Zinc, lead and silver</td>
                </tr>
                <tr>
                <td>Kayad</td>
                <td>Rajasthan</td>
                <td>Zinc, lead and silver</td>
                </tr>
                <tr>
                <td>Malanjkhand</td>
                <td>Madhya Pradesh</td>
                <td>Copper</td>
                </tr>
                <tr>
                <td>Khetri and Kolihan</td>
                <td>Rajasthan</td>
                <td>Copper</td>
                </tr>
                <tr>
                <td>Surda, Kendadih and Rakha</td>
                <td>Jharkhand</td>
                <td>Copper</td>
                </tr>
                <tr>
                <td>Balaghat (Bharveli)</td>
                <td>Madhya Pradesh</td>
                <td>Manganese</td>
                </tr>
                <tr>
                <td>Gumgaon and Kandri</td>
                <td>Maharashtra</td>
                <td>Manganese</td>
                </tr>
                <tr>
                <td>Jaduguda, Narwapahar and Turamdih</td>
                <td>Jharkhand</td>
                <td>Uranium</td>
                </tr>
                <tr>
                <td>Tummalapalle</td>
                <td>Andhra Pradesh</td>
                <td>Uranium</td>
                </tr>
                <tr>
                <td>Kathpal, Nausahi, Bangur and Baula</td>
                <td>Odisha</td>
                <td>Chromite</td>
                </tr>
                <tr>
                <td>Kolar Gold Fields</td>
                <td>Karnataka</td>
                <td>Gold, presently closed</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Hutti-Kolar = Gold, Rajasthan = Zn-Pb-Ag<br>
        Khetri-Malanjkhand-Singhbhum = Copper<br>
        Balaghat = Mn, Jaduguda = Uranium, Odisha = Chromite
      </div>
    `
  },
  {
      question: `<P style="color: brown;">Unit-13: Sampling, Assaying & Ore Reserve</p>`,
      answer: ``,
    },
      {
    question: `26. What is Sampling? Write its objectives and uses.`,
    answer: `
      <p><b>Sampling</b> is the process of taking a small representative portion from a large mass of ore or rock so that analysis of the small portion gives correct information about the whole mass.</p>
      <p><b>Objectives of sampling:</b></p>
      <ol>
        <li>To obtain a representative sample of ore.</li>
        <li>To know grade and quality of ore.</li>
        <li>To know size, shape and extent of ore body.</li>
        <li>To estimate ore reserves and metal content.</li>
        <li>To decide whether material is ore or waste.</li>
        <li>To check variation of grade in different parts of deposit.</li>
        <li>To provide material for assaying and metallurgical tests.</li>
      </ol>
      <p><b>Uses of sampling:</b></p>
      <ol>
        <li>Exploration and valuation of mineral property.</li>
        <li>Reserve estimation and mine planning.</li>
        <li>Selection of mining method and cut-off grade.</li>
        <li>Grade control during mining.</li>
        <li>Blending of ore for uniform plant feed.</li>
        <li>Checking plant feed, concentrate and tailing grade.</li>
        <li>Sale and purchase of ore or concentrate.</li>
        <li>Calculation of recovery and metal accounting.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sampling = छोटा representative हिस्सा<br>
        Use = Grade + Reserve + Planning + Grade control
      </div>
    `
  },
  {
    question: `27. Describe the different methods of Sampling.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>The important methods of mine sampling are:</p>
      <ol>
        <li><b>Channel sampling:</b> A groove of uniform width and depth is cut across the ore face and all cuttings are collected.</li>
        <li><b>Chip sampling:</b> Small chips are broken from the face along a line, grid or at regular intervals and combined.</li>
        <li><b>Grab sampling:</b> Portions are taken from broken ore pile, chute, truck or mine car.</li>
        <li><b>Muck sampling:</b> Sample is collected from blasted broken ore pile at the face or draw point.</li>
        <li><b>Trench sampling:</b> A long shallow trench is dug across the mineralised zone and its floor or wall is sampled.</li>
        <li><b>Pit sampling:</b> A pit is dug to expose ore below soil or overburden and samples are taken from pit walls at different depths.</li>
        <li><b>Drill sampling:</b> Core, cuttings or chips obtained from drill holes are used as samples.</li>
        <li><b>Core sampling:</b> Diamond drill core is split, generally into two halves; one half is assayed and other half is stored.</li>
        <li><b>Blast-hole sampling:</b> Cuttings from production blast holes are collected for grade control.</li>
        <li><b>Bulk sampling:</b> A large quantity of ore, from hundreds of kilograms to many tonnes, is taken for grade and metallurgical testing.</li>
        <li><b>Soil and stream sediment sampling:</b> Used in early exploration to find geochemical anomaly.</li>
        <li><b>Belt sampling:</b> Sample is collected from moving conveyor belt in plant or mine.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Face = Channel + Chip<br>
        Surface = Trench + Pit, Depth = Drill<br>
        Broken ore = Grab + Muck, Large test = Bulk
      </div>
    `
  },
  {
    question: `28. Differentiate between Trench Sampling, Pit Sampling and Drill Sampling.`,
    answer: `
        <div class="table-container">
            <table>
                <tr>
                <th>Basis</th>
                <th>Trench Sampling</th>
                <th>Pit Sampling</th>
                <th>Drill Sampling</th>
                </tr>
                <tr>
                <td>Meaning</td>
                <td>Long shallow ditch is dug across mineralised zone.</td>
                <td> comparatively deep and wide hole is dug at a selected place.</td>
                <td>Sample is obtained from a drill hole.</td>
                </tr>
                <tr>
                <td>Sample taken from</td>
                <td>Trench floor or lower wall.</td>
                <td>Pit walls at different depths.</td>
                <td>Core, chips or drill cuttings.</td>
                </tr>
                <tr>
                <td>Depth</td>
                <td>Shallow depth.</td>
                <td>More depth than trench, but limited.</td>
                <td>Can reach great depth.</td>
                </tr>
                <tr>
                <td>Main use</td>
                <td>To expose width and strike continuity of ore body.</td>
                <td>To study ore and weathering below surface cover.</td>
                <td>To prove ore body at depth and estimate reserves.</td>
                </tr>
                <tr>
                <td>Geological information</td>
                <td>Continuous exposure across ore zone.</td>
                <td>Vertical change in rock and grade.</td>
                <td>Core gives rock type, structure and grade with depth.</td>
                </tr>
                <tr>
                <td>Cost</td>
                <td>Low to medium.</td>
                <td>Medium.</td>
                <td>High, specially diamond drilling.</td>
                </tr>
                <tr>
                <td>Limitation</td>
                <td>Useful only near surface.</td>
                <td>Difficult below water table and unsafe if deep.</td>
                <td>Small sample volume and high cost.</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Trench = लंबी shallow line<br>
        Pit = गहरा hole, Drill = सबसे गहरा sample
      </div>
    `
  },
  {
    question: `29. What is Channel Sampling? Explain its importance.`,
    answer: `
      <p>In <b>channel sampling</b>, a groove of uniform width and depth is cut across the exposed ore face, generally at right angle to the vein or bedding. All chips, fragments and dust produced from the channel are collected on a canvas sheet and bagged as one sample.</p>
      <p><b>Importance of channel sampling:</b></p>
      <ol>
        <li>It gives a continuous and representative sample across full width of ore.</li>
        <li>It shows grade variation from hanging wall to footwall.</li>
        <li>It helps in fixing ore and waste boundary.</li>
        <li>It is useful for reserve estimation.</li>
        <li>It is used for daily grade control in underground faces and stopes.</li>
        <li>It helps in deciding whether face should be advanced or stopped.</li>
        <li>It gives width and grade together, so metal accumulation can be calculated.</li>
        <li>It is more reliable than grab sampling.</li>
        <li>Results can be plotted on assay map and assay plan.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Channel = Face पर uniform groove<br>
        Importance = Full width + Reliable grade + Grade control
      </div>
    `
  },
  {
    question: `30. What are Chip Sampling and Bulk Sampling?`,
    answer: `
      <p><b>Chip sampling:</b></p>
      <ol>
        <li>Small pieces or chips of rock are broken from the exposed face.</li>
        <li>Chips are taken along a line, grid or at regular intervals.</li>
        <li>All chips are combined to form one sample.</li>
        <li>It is quick and cheaper than channel sampling.</li>
        <li>It is useful when rock is very hard or quick grade indication is required.</li>
        <li>It is less representative than channel sampling if chips are not taken systematically.</li>
      </ol>
      <p><b>Bulk sampling:</b></p>
      <ol>
        <li>A large quantity of ore is taken from trench, pit, drive, stope or open cut.</li>
        <li>Quantity may range from hundreds of kilograms to many tonnes.</li>
        <li>It is used where mineralisation is spotty or erratic, such as coarse gold deposit.</li>
        <li>It gives better average grade of a block.</li>
        <li>It is used for pilot plant and metallurgical tests.</li>
        <li>It helps in checking reserve grade, recovery and processing behaviour.</li>
        <li>It is costly and time consuming.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Chip = छोटे-छोटे टुकड़े, quick sample<br>
        Bulk = बड़ी मात्रा, plant test के लिए
      </div>
    `
  },
  {
    question: `31. What is Assaying? Write its importance.`,
    answer: `
      <p><b>Assaying</b> is the chemical or instrumental analysis of a sample to determine the quantity or percentage of valuable metal or mineral present in it.</p>
      <p>Assaying may be done by fire assay, wet chemical analysis, gravimetric method, volumetric method, atomic absorption, XRF and ICP methods.</p>
      <p><b>Importance of assaying:</b></p>
      <ol>
        <li>It determines grade of ore sample.</li>
        <li>It helps in estimation of ore reserves and contained metal.</li>
        <li>It decides cut-off grade and ore-waste boundary.</li>
        <li>It helps in valuation of mine or mineral property.</li>
        <li>It is required for grade control and ore blending.</li>
        <li>It checks quality of plant feed, concentrate and tailings.</li>
        <li>It helps in calculation of metallurgical recovery.</li>
        <li>It is used for payment in sale and purchase of ore and concentrate.</li>
        <li>It detects harmful elements like arsenic, sulphur and phosphorus.</li>
        <li>It guides exploration towards richer part of deposit.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sampling = Sample लेना<br>
        Assaying = Laboratory में metal % निकालना
      </div>
    `
  },
  {
    question: `32. Differentiate between Assay Value, Grade Value and Tenor.`,
    answer: `
        <div class="table-container">
            <table>
                <tr>
                <th>Point</th>
                <th>Assay Value</th>
                <th>Grade Value</th>
                <th>Tenor</th>
                </tr>
                <tr>
                <td>Meaning</td>
                <td>Metal content found by analysis of one sample.</td>
                <td>Average metal content calculated for a face, block or deposit.</td>
                <td>Richness or concentration of valuable constituent in ore.</td>
                </tr>
                <tr>
                <td>Basis</td>
                <td>Single laboratory result.</td>
                <td>Many assay values combined by weighted average.</td>
                <td>General quality of ore.</td>
                </tr>
                <tr>
                <td>Use</td>
                <td>Shows result of that particular sample.</td>
                <td>Used for reserve, planning and cut-off calculation.</td>
                <td>Used to express whether ore is rich or poor.</td>
                </tr>
                <tr>
                <td>Example</td>
                <td>One sample gives 2.8% Cu.</td>
                <td>Average grade of block is 1.5% Cu.</td>
                <td>Tenor of copper ore is about 1.5% Cu.</td>
                </tr>
            </table>
        </div>
      <p>Grade value and tenor are closely related terms and are often used in similar sense. Assay value belongs to one sample, whereas grade value or tenor expresses average richness of ore.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Assay value = एक sample का result<br>
        Grade value / Tenor = पूरे block की average richness
      </div>
    `
  },
  {
    question: `33. What is an Assay Map? Explain it.`,
    answer: `
      <p>An <b>assay map</b> is a plan or section of a mine or mineral property showing location of samples and their assay values.</p>
      <p><b>Information shown on assay map:</b></p>
      <ol>
        <li>Sample number and sample location.</li>
        <li>Assay value of each sample.</li>
        <li>Width or length of sample.</li>
        <li>Ore body boundary and geological features.</li>
        <li>Drives, cross-cuts, raises, stopes and drill holes.</li>
        <li>Faults, dykes, hanging wall and footwall.</li>
        <li>Blocks prepared for reserve estimation.</li>
        <li>Grade contours or rich and poor zones, if prepared.</li>
      </ol>
      <p><b>Uses of assay map:</b></p>
      <ol>
        <li>It shows distribution of grade in ore body.</li>
        <li>It helps in calculating average grade of block.</li>
        <li>It is used for ore reserve estimation.</li>
        <li>It helps in mine planning and selection of stoping blocks.</li>
        <li>It guides future exploration and development.</li>
        <li>It helps in grade control and comparison of predicted and actual grade.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Assay map = Sample location + Assay value<br>
        Use = Grade distribution + Reserve + Planning
      </div>
    `
  },
  {
    question: `34. What is an Assay Plan Factor?`,
    answer: `
      <p><b>Assay Plan Factor</b> is a correction factor which compares actual mill head grade with average grade predicted from mine sampling or assay plan.</p>
      <p><b>Formula:</b></p>
      <p>Assay Plan Factor = Actual mill head grade / Average mine sample grade x 100</p>
      <p><b>Example:</b> If average mine sample grade is 5.0 g/t gold and actual mill head grade is 4.5 g/t, then:</p>
      <p>Assay Plan Factor = 4.5 / 5.0 x 100 = 90%</p>
      <p>This means actual production grade is 90% of grade shown by mine sampling.</p>
      <ol>
        <li>If factor is less than 100%, mine sampling overestimates grade.</li>
        <li>If factor is more than 100%, mine sampling underestimates grade.</li>
        <li>If factor is 100%, sampling prediction and actual head grade agree.</li>
        <li>It is used to correct future reserve grade and production forecast.</li>
        <li>It helps in detecting dilution, ore loss and sampling bias.</li>
        <li>It is useful for mine valuation and reconciliation between mine and mill.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        APF = Mill head grade / Mine sample grade x 100<br>
        APF = Sampling prediction की correction
      </div>
    `
  },
    {
    question: `35. Explain the method of calculating Average Assay Value.`,
    answer: `
      <p>Average assay value is calculated to find mean grade of a face, drill hole intersection, block or ore body from a number of sample assay values.</p>
      <p><b>1. Simple arithmetic average:</b></p>
      <p>It is used when all samples have equal width, length and weight.</p>
      <p>Average assay value = Sum of assay values / Number of samples</p>
      <p><b>2. Weighted average:</b></p>
      <p>It is used when sample widths or lengths are different.</p>
      <p>Average assay value = Sum of (Assay value x Sample width) / Sum of sample widths</p>
      <p><b>Example:</b></p>
        <div class="table-container">
            <table >
                <tr>
                <th>Sample</th>
                <th>Width (m)</th>
                <th>Assay value (% Cu)</th>
                <th>Width x Assay</th>
                </tr>
                <tr>
                <td>1</td>
                <td>0.5</td>
                <td>2.0</td>
                <td>1.0</td>
                </tr>
                <tr>
                <td>2</td>
                <td>1.0</td>
                <td>4.0</td>
                <td>4.0</td>
                </tr>
                <tr>
                <td>3</td>
                <td>1.5</td>
                <td>3.0</td>
                <td>4.5</td>
                </tr>
                <tr>
                <td><b>Total</b></td>
                <td><b>3.0</b></td>
                <td></td>
                <td><b>9.5</b></td>
                </tr>
            </table>
        </div>
      <p>Average assay value = 9.5 / 3.0 = <b>3.17% Cu</b></p>
      <p>If density of samples is different, weight is taken as width x density. If influence length of samples is different, weight is taken as width x influence length.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Equal width = Simple average<br>
        Different width = Assay x Width वाला weighted average
      </div>
    `
  },
  {
    question: `36. What is Ore Reserve? How is it estimated?<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Ore reserve</b> is that part of mineral deposit which is proved by exploration and can be mined economically at present price and cost, after allowing for mining loss and dilution.</p>
      <p>Ore reserve is generally expressed as tonnage and average grade, for example 5 million tonnes at 1.8% Cu.</p>
      <p><b>Method of estimation:</b></p>
      <ol>
        <li>Collect geological, survey, drilling, sampling and assay data.</li>
        <li>Prepare plans, sections and geological model of ore body.</li>
        <li>Fix ore boundary by using cut-off grade.</li>
        <li>Divide deposit into blocks or sections.</li>
        <li>Calculate volume of each block.</li>
        <li>Calculate tonnage by multiplying volume with bulk density.</li>
        <li>Calculate average grade of each block by weighted average method.</li>
        <li>Add tonnage and contained metal of all blocks.</li>
        <li>Apply mining recovery, dilution and other modifying factors.</li>
        <li>Classify reserve according to confidence of data.</li>
      </ol>
      <p><b>Important formulae:</b></p>
      <ol>
        <li>Volume = Area x True thickness</li>
        <li>Tonnage = Volume x Bulk density</li>
        <li>Tonnage = Volume / Tonnage factor</li>
        <li>Contained metal = Tonnage x Grade / 100, when grade is in percent</li>
      </ol>
      <p><b>Methods of reserve estimation:</b></p>
      <ol>
        <li>Block method</li>
        <li>Cross-section method</li>
        <li>Longitudinal section method</li>
        <li>Polygonal or area of influence method</li>
        <li>Triangular method</li>
        <li>Isopach and isograde method</li>
        <li>Geostatistical and computer block model method</li>
      </ol>
      <p>Modern reserve is classified as <b>proved reserve</b> and <b>probable reserve</b>. In old books, possible reserve is also mentioned, but it has low confidence.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Reserve = Economically mineable ore<br>
        Volume x Density = Tonnage<br>
        Tonnage x Grade = Contained metal
      </div>
    `
  },
  {
    question: `37. What are the data required for Ore Reserve Estimation?`,
    answer: `
      <p>The following data are required for ore reserve estimation:</p>
      <ol>
        <li><b>Survey data:[STRIPPED] Location, coordinates and elevation of drill holes, trenches, pits and workings.</li>
        <li><b>Geological data:[STRIPPED] Rock type, ore body shape, strike, dip, thickness, fault, fold and structure.</li>
        <li><b>Drilling data:[STRIPPED] Drill hole depth, direction, deviation, core recovery and geological log.</li>
        <li><b>Sampling data:[STRIPPED] Sample location, sample width or length and method of sampling.</li>
        <li><b>Assay data:[STRIPPED] Grade of valuable metal and harmful elements.</li>
        <li><b>Density data:[STRIPPED] Bulk density or tonnage factor of ore and waste.</li>
        <li><b>Dimension data:[STRIPPED] Length, width, true thickness and depth extension of ore body.</li>
        <li><b>Cut-off grade:</b> Minimum grade which can be mined at profit.</li>
        <li><b>Mining data:[STRIPPED] Minimum mining width, mining recovery, dilution and pillar loss.</li>
        <li><b>Processing data:[STRIPPED] Metallurgical recovery and concentrate grade.</li>
        <li><b>Economic data:[STRIPPED] Metal price, mining cost, processing cost and transport cost.</li>
        <li><b>Lease data:[STRIPPED] Lease boundary, surface restriction, old workings and mined-out voids.</li>
        <li><b>Quality control data:[STRIPPED] Duplicate, blank and standard sample results for checking assay accuracy.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Reserve data = Geology + Drilling + Assay<br>
        Density + Cut-off + Recovery + Dilution
      </div>
    `
  },
  {
    question: `38. Explain the method of calculating the Average Grade of an Ore Deposit.`,
    answer: `
      <p>Average grade of an ore deposit is calculated by weighted average method. Weight is generally tonnage of each block.</p>
      <p><b>Formula:</b></p>
      <p>Average grade = Sum of (Tonnage of block x Grade of block) / Total tonnage</p>
      <p><b>Example:</b></p>
        <div class="table-container">
            <table>
                <tr>
                <th>Block</th>
                <th>Tonnage (t)</th>
                <th>Grade (% Cu)</th>
                <th>Tonnage x Grade</th>
                </tr>
                <tr>
                <td>A</td>
                <td>100000</td>
                <td>1.2</td>
                <td>120000</td>
                </tr>
                <tr>
                <td>B</td>
                <td>200000</td>
                <td>1.8</td>
                <td>360000</td>
                </tr>
                <tr>
                <td>C</td>
                <td>300000</td>
                <td>2.4</td>
                <td>720000</td>
                </tr>
                <tr>
                <td><b>Total</b></td>
                <td><b>600000</b></td>
                <td></td>
                <td><b>1200000</b></td>
                </tr>
            </table>
        </div>
      <p>Average grade = 1200000 / 600000 = <b>2.0% Cu</b></p>
      <p>Contained copper = 600000 x 2.0 / 100 = <b>12000 tonnes</b></p>
      <p>Simple arithmetic average is used only when tonnage of all blocks is equal.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Deposit grade = Tonnage से weighted average<br>
        बड़ा block = Grade पर ज्यादा effect
      </div>
    `
  },
  {
    question: `39. What is Weighted Average Grade? Explain with an example.`,
    answer: `
      <p><b>Weighted average grade</b> is the average grade in which each assay value is given importance according to its sample width, length, area, volume or tonnage.</p>
      <p>It is used because a wide or large sample represents more ore than a narrow or small sample.</p>
      <p><b>Formula:</b></p>
      <p>Weighted average grade = Sum of (Grade x Weight) / Sum of weights</p>
      <p><b>Example:</b> Three channel samples are taken across a vein.</p>
        <div class="table-container">
            <table>
                <tr>
                <th>Sample</th>
                <th>Width (m)</th>
                <th>Grade (g/t Au)</th>
                <th>Width x Grade</th>
                </tr>
                <tr>
                <td>1</td>
                <td>2</td>
                <td>1</td>
                <td>2</td>
                </tr>
                <tr>
                <td>2</td>
                <td>3</td>
                <td>2</td>
                <td>6</td>
                </tr>
                <tr>
                <td>3</td>
                <td>5</td>
                <td>4</td>
                <td>20</td>
                </tr>
                <tr>
                <td><b>Total</b></td>
                <td><b>10</b></td>
                <td></td>
                <td><b>28</b></td>
                </tr>
            </table>
        </div>
      <p>Weighted average grade = 28 / 10 = <b>2.8 g/t Au</b></p>
      <p>Simple average = (1 + 2 + 4) / 3 = 2.33 g/t Au, which is not correct because sample widths are different.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Weighted average = Grade x Weight<br>
        Weight = Width, Length, Area या Tonnage
      </div>
    `
  },
  {
    question: `40. Solve numerical problems on Ore Reserve Estimation (Frequently asked in examinations).<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Problem 1: Average grade of drill hole</b></p>
      <p>A drill hole gives 1.2 m at 2.5% Cu, 0.8 m at 4.0% Cu and 2.0 m at 1.5% Cu. Calculate average grade.</p>
      <p>Average grade = [(1.2 x 2.5) + (0.8 x 4.0) + (2.0 x 1.5)] / (1.2 + 0.8 + 2.0)</p>
      <p>= (3.0 + 3.2 + 3.0) / 4.0 = 9.2 / 4.0 = <b>2.3% Cu</b></p>

      <p><b>Problem 2: Rectangular ore body</b></p>
      <p>Length of ore body is 250 m, depth extension is 150 m, true thickness is 3 m, density is 2.8 t/m3 and grade is 1.6% Cu. Calculate reserve and contained copper.</p>
      <p>Volume = 250 x 150 x 3 = 112500 m3</p>
      <p>Tonnage = 112500 x 2.8 = <b>315000 tonnes</b></p>
      <p>Contained copper = 315000 x 1.6 / 100 = <b>5040 tonnes</b></p>

      <p><b>Problem 3: Gold reserve from plan area</b></p>
      <p>Plan area of ore body is 40000 m2, thickness is 5 m, density is 3.0 t/m3 and grade is 4 g/t Au. Calculate ore tonnage and gold content.</p>
      <p>Volume = 40000 x 5 = 200000 m3</p>
      <p>Tonnage = 200000 x 3.0 = <b>600000 tonnes</b></p>
      <p>Gold content = 600000 x 4 = 2400000 g = <b>2400 kg gold</b></p>

      <p><b>Problem 4: Cross-section method</b></p>
      <p>Area of ore in two sections is 1200 m2 and 800 m2. Distance between sections is 50 m, density is 3.0 t/m3 and grade is 2% Zn. Calculate reserve.</p>
      <p>Volume = [(1200 + 800) / 2] x 50 = 50000 m3</p>
      <p>Tonnage = 50000 x 3.0 = <b>150000 tonnes</b></p>
      <p>Contained zinc = 150000 x 2 / 100 = <b>3000 tonnes</b></p>

      <p><b>Problem 5: Polygonal method</b></p>
      <p>Polygon area around a drill hole is 5000 m2, ore thickness is 4 m, density is 2.7 t/m3 and grade is 1.8% Cu. Calculate tonnage and metal.</p>
      <p>Volume = 5000 x 4 = 20000 m3</p>
      <p>Tonnage = 20000 x 2.7 = <b>54000 tonnes</b></p>
      <p>Contained copper = 54000 x 1.8 / 100 = <b>972 tonnes</b></p>

      <p><b>Problem 6: Tonnage factor</b></p>
      <p>Volume of ore is 90000 m3 and tonnage factor is 0.36 m3/t. Grade is 3% metal. Calculate tonnage and contained metal.</p>
      <p>Tonnage = Volume / Tonnage factor = 90000 / 0.36 = <b>250000 tonnes</b></p>
      <p>Contained metal = 250000 x 3 / 100 = <b>7500 tonnes</b></p>

      <p><b>Problem 7: Dilution due to minimum mining width</b></p>
      <p>Vein width is 0.8 m and grade is 6 g/t Au. Minimum mining width is 1.2 m and waste grade is zero. Calculate diluted grade.</p>
      <p>Diluted grade = 0.8 x 6 / 1.2 = <b>4.0 g/t Au</b></p>

      <p><b>Problem 8: Mining recovery and dilution</b></p>
      <p>In-situ reserve is 500000 tonnes at 2% Cu. Mining recovery is 90% and waste dilution equal to 10% of recovered ore is added. Calculate mined tonnage and diluted grade.</p>
      <p>Recovered ore = 500000 x 90 / 100 = 450000 tonnes</p>
      <p>Waste dilution = 450000 x 10 / 100 = 45000 tonnes</p>
      <p>Mined tonnage = 450000 + 45000 = <b>495000 tonnes</b></p>
      <p>Contained copper in recovered ore = 450000 x 2 / 100 = 9000 tonnes</p>
      <p>Diluted grade = 9000 / 495000 x 100 = <b>1.82% Cu</b></p>

      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Volume = Area x Thickness<br>
        Tonnage = Volume x Density<br>
        Metal % = Tonnage x Grade / 100<br>
        Gold gram = Tonnage x Grade in g/t
      </div>
    `
  },
  {
      question: `<P style="color: brown;">सबसे जायदा महत्वपूर्ण ( Very Important)⭐</p>`,
      answer: ``,
    },
  {
    question: `1. Sub-level Stoping with neat sketch.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Sub-level stoping</b> is an open stoping method in which ore is drilled and blasted from small horizontal drives, called sub-levels, made between two main levels. Broken ore falls by gravity to drawpoints at the bottom of the stope.</p>
      <p><b>Diagram:</b></p>
      <br><br><br>
      <p><b>Suitable conditions:</b></p>
      <ol>
        <li>Steeply dipping ore body.</li>
        <li>Thick and regular ore body.</li>
        <li>Strong ore and strong hanging wall and footwall.</li>
        <li>Clear ore and waste boundary.</li>
        <li>Ore should flow easily after blasting.</li>
      </ol>
      <p><b>Method of working:</b></p>
      <ol>
        <li>Main haulage level is made below the stope.</li>
        <li>Sub-levels are driven in ore at suitable vertical intervals.</li>
        <li>A slot raise is made at one end to provide free face for blasting.</li>
        <li>Ring holes or fan holes are drilled from sub-levels.</li>
        <li>Holes are charged and blasted in slices towards the slot.</li>
        <li>Broken ore falls to the bottom of stope.</li>
        <li>Ore is drawn through drawpoints by LHD or loader.</li>
        <li>Pillars are left between stopes or stope is later filled with backfill.</li>
      </ol>
      <p><b>Advantages:</b></p>
      <ol>
        <li>High production and good productivity.</li>
        <li>Workers do not enter the open stope.</li>
        <li>Mechanised drilling and loading are possible.</li>
        <li>Ore is drawn by gravity.</li>
        <li>Several faces can be worked at the same time.</li>
      </ol>
      <p><b>Disadvantages:</b></p>
      <ol>
        <li>Development work is more and costly.</li>
        <li>Not suitable for weak ore or weak wall rock.</li>
        <li>Method is not very selective.</li>
        <li>Dilution may occur from hanging wall.</li>
        <li>Large open stope may create ground control problem.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sub-level = बीच में कई छोटे level<br>
        Ring drilling + Blasting + Gravity draw
      </div>
    `
  },
  {
    question: `2. Long Hole Stoping with neat sketch.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Long hole stoping</b> is an open stoping method in which long parallel blast holes are drilled from a top drilling level or bottom level to break a large slice of ore. Broken ore is removed from drawpoints below the stope.</p>
      <p><b>Diagram:</b></p>
      <br><br><br>
      <p><b>Suitable conditions:</b></p>
      <ol>
        <li>Steeply dipping and regular ore body.</li>
        <li>Medium to thick ore body.</li>
        <li>Strong ore and wall rock.</li>
        <li>Regular ore boundary.</li>
        <li>Accurate long hole drilling should be possible.</li>
      </ol>
      <p><b>Method of working:</b></p>
      <ol>
        <li>Stope block is divided by pillars.</li>
        <li>Drilling drive is made at top or bottom of stope.</li>
        <li>Slot raise is developed to create free face.</li>
        <li>Long parallel holes are drilled in rows.</li>
        <li>Holes are charged with explosive and blasted row by row.</li>
        <li>Broken ore falls to drawpoints at stope bottom.</li>
        <li>Ore is loaded by LHD and sent to ore pass or haulage level.</li>
        <li>After extraction, stope may be backfilled for pillar recovery.</li>
      </ol>
      <p><b>Advantages:</b></p>
      <ol>
        <li>Less sub-level development than sub-level stoping.</li>
        <li>Large quantity of ore is blasted at one time.</li>
        <li>High production rate.</li>
        <li>Workers remain outside the open stope.</li>
        <li>Suitable for mechanisation.</li>
      </ol>
      <p><b>Disadvantages:</b></p>
      <ol>
        <li>Long holes may deviate from planned direction.</li>
        <li>Hole deviation causes poor fragmentation and dilution.</li>
        <li>Not suitable for irregular or weak ore body.</li>
        <li>Selectivity is low.</li>
        <li>Large blast may damage hanging wall.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Long hole = लंबे parallel holes<br>
        कम sub-level, लेकिन hole deviation का risk
      </div>
    `
  },
  {
    question: `3. Sub-level Stoping vs Long Hole Stoping.`,
    answer: `
      <p>Both methods are open stoping methods and in some books long hole stoping is treated as a variation of sub-level stoping. Main difference is in number of sub-levels and length and pattern of blast holes.</p>
        <div class="table-container">
            <table>
                <tr>
                <th>Point</th>
                <th>Sub-level Stoping</th>
                <th>Long Hole Stoping</th>
                </tr>
                <tr>
                <td>Development</td>
                <td>Several sub-levels are made between main levels.</td>
                <td>Fewer sub-levels or only top and bottom drilling levels are made.</td>
                </tr>
                <tr>
                <td>Drilling place</td>
                <td>Drilling is done from different sub-levels.</td>
                <td>Drilling is done mainly from one drilling level.</td>
                </tr>
                <tr>
                <td>Hole pattern</td>
                <td>Ring holes or fan holes are common.</td>
                <td>Long parallel holes are common.</td>
                </tr>
                <tr>
                <td>Hole length</td>
                <td>Comparatively shorter holes.</td>
                <td>Longer holes.</td>
                </tr>
                <tr>
                <td>Development cost</td>
                <td>Higher due to more sub-levels.</td>
                <td>Lower due to less development.</td>
                </tr>
                <tr>
                <td>Drilling accuracy</td>
                <td>Better control of hole direction.</td>
                <td>More chance of hole deviation.</td>
                </tr>
                <tr>
                <td>Dilution</td>
                <td>Comparatively less if drilling is accurate.</td>
                <td>May be more due to hole deviation.</td>
                </tr>
                <tr>
                <td>Production</td>
                <td>High production.</td>
                <td>Very high production from large blasts.</td>
                </tr>
                <tr>
                <td>Suitability</td>
                <td>Suitable where closer drilling control is required.</td>
                <td>Suitable for regular ore body where long holes can be drilled accurately.</td>
                </tr>
            </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Sub-level = ज्यादा level, ring holes<br>
        Long hole = कम level, लंबे parallel holes
      </div>
    `
  },
  {
    question: `4. Rock Burst - Causes and Prevention.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Rock burst</b> is sudden and violent failure of highly stressed rock in underground mine. Rock pieces are thrown out with great force and sound, like an explosion.</p>
      <p><b>Causes of rock burst:</b></p>
      <ol>
        <li>Great depth of mining and high rock pressure.</li>
        <li>Hard, strong and brittle rock which stores strain energy.</li>
        <li>High horizontal stress in rock mass.</li>
        <li>Presence of faults, dykes, joints and geological discontinuities.</li>
        <li>Large underground openings and pillars.</li>
        <li>Remnant pillars and irregular extraction sequence.</li>
        <li>Stress concentration near face, corner and pillar.</li>
        <li>Blasting or seismic disturbance acting as trigger.</li>
        <li>Rapid rate of extraction.</li>
      </ol>
      <p><b>Prevention and control:</b></p>
      <ol>
        <li>Proper mine layout and regular extraction sequence.</li>
        <li>Avoid remnant pillars and sharp corners.</li>
        <li>Use suitable stope size and pillar size.</li>
        <li>Destress blasting in highly stressed rock.</li>
        <li>Drill stress relief holes ahead of face.</li>
        <li>Use yielding support, rock bolts, cable bolts, mesh and shotcrete.</li>
        <li>Use backfilling to reduce open span and stress concentration.</li>
        <li>Monitor microseismic activity and rock noise.</li>
        <li>Reduce rate of extraction in burst prone area.</li>
        <li>Keep workers away from face after blasting for suitable time.</li>
        <li>Provide remote loading where danger is high.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Rock burst = Stored energy का sudden release<br>
        Prevention = Destressing + Yielding support + Monitoring
      </div>
    `
  },
  {
    question: `5. Kolar Gold Mines - Problems of Deep Mining.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>Kolar Gold Fields in Karnataka was one of the deepest gold mining areas of India. Workings went to more than 3 km depth. At such depth many technical and economic problems increased.</p>
      <p><b>Problems of deep mining at Kolar:</b></p>
      <ol>
        <li><b>High temperature:[STRIPPED] Rock temperature increased greatly with depth.</li>
        <li><b>High humidity:[STRIPPED] Hot and humid air reduced working efficiency and caused health problems.</li>
        <li><b>Rock burst:[STRIPPED] High rock stress caused sudden violent failure of rock.</li>
        <li><b>Ground pressure:[STRIPPED] Drives, shafts and stopes required heavy support and frequent repair.</li>
        <li><b>Ventilation problem:[STRIPPED] Fresh air had to be sent to great depth and hot air had to be removed.</li>
        <li><b>Refrigeration cost:[STRIPPED] Cooling of mine air became necessary and costly.</li>
        <li><b>Hoisting problem:[STRIPPED] Men, material and ore had to be hoisted from great depth, taking more time and power.</li>
        <li><b>Travel time:[STRIPPED] Workers spent long time in reaching working places.</li>
        <li><b>Water problem:[STRIPPED] Pumping of water from deep levels was costly and inundation was a danger.</li>
        <li><b>Dust hazard:[STRIPPED] Drilling and blasting in hard rock produced harmful dust.</li>
        <li><b>Fire hazard:[STRIPPED] Timber, electrical equipment and other materials created fire risk.</li>
        <li><b>Low grade and high cost:[STRIPPED] With depth, cost of mining increased while payable ore became limited.</li>
      </ol>
      <p>Thus deep mining at Kolar became technically difficult, dangerous and uneconomical.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Kolar deep problem = Heat + Humidity + Rock burst<br>
        Ventilation + Hoisting + Pumping + High cost
      </div>
    `
  },
  {
    question: `6. Comparative study between Coal Mining and Metal Mining.<span class="corner-blink">V.V.I</span>`,
    answer: `
        <div class="table-container">
            <table>
            <tr>
            <th>Point</th>
            <th>Coal Mining</th>
            <th>Metal Mining</th>
            </tr>
            <tr>
            <td>Deposit</td>
            <td>Bedded seam deposit.</td>
            <td>Vein, lode, lens or massive ore body.</td>
            </tr>
            <tr>
            <td>Regularity</td>
            <td>Seam is generally regular and continuous.</td>
            <td>Ore body may be irregular in shape and grade.</td>
            </tr>
            <tr>
            <td>Dip</td>
            <td>Generally flat or moderately inclined.</td>
            <td>May be flat, inclined or steeply dipping.</td>
            </tr>
            <tr>
            <td>Hardness</td>
            <td>Coal is comparatively soft.</td>
            <td>Ore and country rock are generally hard.</td>
            </tr>
            <tr>
            <td>Value</td>
            <td>Low value per tonne, so bulk production is required.</td>
            <td>Higher value per tonne, selective mining may be possible.</td>
            </tr>
            <tr>
            <td>Grade control</td>
            <td>Quality is judged by ash, moisture and calorific value.</td>
            <td>Grade of metal is very important and sampling is frequent.</td>
            </tr>
            <tr>
            <td>Development</td>
            <td>Galleries, headings, dip and rise roads, panels and pillars.</td>
            <td>Levels, cross-cuts, drives, raises, winzes and ore passes.</td>
            </tr>
            <tr>
            <td>Mining method</td>
            <td>Bord and pillar, longwall and opencast mining.</td>
            <td>Stoping methods like shrinkage, cut and fill, sub-level and long hole stoping.</td>
            </tr>
            <tr>
            <td>Support</td>
            <td>Props, bars, roof bolts, chocks and powered supports.</td>
            <td>Rock bolts, cable bolts, shotcrete, timber sets, pillars and backfill.</td>
            </tr>
            <tr>
            <td>Main hazards</td>
            <td>Methane gas, coal dust explosion, spontaneous heating and roof fall.</td>
            <td>Rock burst, fall of ground, dust, heat and dilution.</td>
            </tr>
            <tr>
            <td>Ventilation</td>
            <td>Mainly required to dilute methane and coal dust.</td>
            <td>Required for dust, blasting fumes, heat and diesel exhaust.</td>
            </tr>
            <tr>
            <td>Explosive</td>
            <td>Permitted explosive is used in gassy mines.</td>
            <td>Ordinary mining explosive may be used with safety precautions.</td>
            </tr>
            <tr>
            <td>Processing</td>
            <td>Coal washing and sizing.</td>
            <td>Crushing, grinding, concentration and smelting.</td>
            </tr>
            <tr>
            <td>Subsidence control</td>
            <td>Stowing or leaving pillars may be required.</td>
            <td>Backfilling and pillars are used for ground control.</td>
            </tr>
        </table>
      </div>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Coal = Seam + Gas + Dust + Longwall<br>
        Metal = Vein + Grade + Stoping + Rock burst
      </div>
    `
  },
  {
    question: `7. Sampling Methods.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Sampling</b> is taking a small representative portion from a large mass of ore so that its analysis gives correct information about the whole ore body.</p>
      <p><b>Different methods of sampling are:</b></p>
      <ol>
        <li><b>Channel sampling:[STRIPPED] Uniform groove is cut across ore face and all cuttings are collected.</li>
        <li><b>Chip sampling:[STRIPPED] Small chips are broken from face along a line or grid.</li>
        <li><b>Grab sampling:[STRIPPED] Portions are taken from broken ore pile, chute, truck or mine car.</li>
        <li><b>Muck sampling:[STRIPPED] Sample is collected from blasted ore pile.</li>
        <li><b>Trench sampling:[STRIPPED] Long shallow trench is dug across mineralised zone and sampled.</li>
        <li><b>Pit sampling:[STRIPPED] Pit is dug and samples are taken from its walls at different depths.</li>
        <li><b>Drill sampling:[STRIPPED] Core, chips or cuttings from drill hole are used as sample.</li>
        <li><b>Core sampling:[STRIPPED] Diamond drill core is split and one part is sent for assay.</li>
        <li><b>Blast hole sampling:[STRIPPED] Cuttings from blast holes are collected for grade control.</li>
        <li><b>Bulk sampling:[STRIPPED] Large quantity of ore is taken for grade and metallurgical test.</li>
        <li><b>Soil and stream sediment sampling:[STRIPPED] Used in early exploration to find mineralised area.</li>
        <li><b>Belt sampling:[STRIPPED] Sample is collected from moving conveyor belt.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Face = Channel + Chip<br>
        Surface = Trench + Pit, Depth = Drill<br>
        Broken ore = Grab + Muck, Large test = Bulk
      </div>
    `
  },
  {
    question: `8. Channel, Chip, Bulk Sampling.`,
    answer: `
      <p><b>Channel sampling:</b></p>
      <ol>
        <li>A groove of uniform width and depth is cut across the ore face.</li>
        <li>Channel is generally cut at right angle to vein or bedding.</li>
        <li>All chips, fragments and dust are collected on canvas sheet.</li>
        <li>It gives continuous sample across full width of ore.</li>
        <li>It is reliable and useful for grade control and reserve estimation.</li>
        <li>It is slow and labour consuming.</li>
      </ol>
      <p><b>Chip sampling:</b></p>
      <ol>
        <li>Small chips are broken from exposed ore face.</li>
        <li>Chips are taken along a line, grid or at regular intervals.</li>
        <li>All chips are combined to make one sample.</li>
        <li>It is quick and cheap.</li>
        <li>It is useful in hard rock and for quick grade indication.</li>
        <li>It is less representative than channel sampling.</li>
      </ol>
      <p><b>Bulk sampling:</b></p>
      <ol>
        <li>Large quantity of ore is taken from trench, pit, drive, stope or open cut.</li>
        <li>Quantity may be from hundreds of kilograms to many tonnes.</li>
        <li>It is used for spotty and erratic mineralisation.</li>
        <li>It gives better average grade of block.</li>
        <li>It is used for pilot plant and metallurgical tests.</li>
        <li>It is costly and time consuming.</li>
      </ol>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Channel = Uniform groove, reliable<br>
        Chip = छोटे टुकड़े, quick<br>
        Bulk = बड़ी मात्रा, plant test
      </div>
    `
  },
  {
    question: `9. Assaying, Assay Value, Grade Value and Tenor.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Assaying:</b> Assaying is chemical or instrumental analysis of a sample to find quantity or percentage of valuable metal or mineral present in it.</p>
      <p><b>Assay value:</b> Assay value is metal content found by analysis of one particular sample. Example: one sample gives 2.8% Cu.</p>
      <p><b>Grade value:</b> Grade value is average metal content calculated for a face, block or deposit from many assay values. Example: average grade of block is 1.5% Cu.</p>
      <p><b>Tenor:</b> Tenor is richness or concentration of valuable constituent in ore. It shows whether ore is rich or poor. Example: tenor of copper ore is about 1.5% Cu.</p>
      <div class="table-container">
        <table >
            <tr>
            <th>Term</th>
            <th>Meaning</th>
            </tr>
            <tr>
            <td>Assaying</td>
            <td>Laboratory analysis of sample.</td>
            </tr>
            <tr>
            <td>Assay value</td>
            <td>Result of one sample.</td>
            </tr>
            <tr>
            <td>Grade value</td>
            <td>Average grade of face, block or deposit.</td>
            </tr>
            <tr>
            <td>Tenor</td>
            <td>Richness of ore.</td>
            </tr>
        </table>
      </div>
      <p>Grade value and tenor are closely related and are often used in similar sense.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Assaying = Lab test<br>
        Assay value = एक sample, Grade / Tenor = पूरे block की richness
      </div>
    `
  },
  {
    question: `10. Numerical on Average Assay Value.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p>When sample widths or lengths are different, average assay value is calculated by weighted average method.</p>
      <p><b>Formula:</b></p>
      <p>Average assay value = Sum of (Assay value x Width) / Sum of widths</p>
      <p><b>Numerical 1:</b> Channel samples across a vein give following results. Calculate average assay value.</p>
      <div class="table-container">
      
        <table >
            <tr>
            <th>Sample</th>
            <th>Width (m)</th>
            <th>Assay value (% Cu)</th>
            <th>Width x Assay</th>
            </tr>
            <tr>
            <td>1</td>
            <td>0.6</td>
            <td>2.0</td>
            <td>1.20</td>
            </tr>
            <tr>
            <td>2</td>
            <td>0.9</td>
            <td>3.5</td>
            <td>3.15</td>
            </tr>
            <tr>
            <td>3</td>
            <td>1.5</td>
            <td>1.8</td>
            <td>2.70</td>
            </tr>
            <tr>
            <td><b>Total</b></td>
            <td><b>3.0</b></td>
            <td></td>
            <td><b>7.05</b></td>
            </tr>
        </table>
      </div>
      <p>Average assay value = 7.05 / 3.0 = <b>2.35% Cu</b></p>
      <p><b>Numerical 2:</b> Drill core samples give 1.2 m at 4.5 g/t Au, 0.8 m at 6.0 g/t Au and 2.0 m at 3.0 g/t Au. Calculate average grade.</p>
      <p>Average grade = [(1.2 x 4.5) + (0.8 x 6.0) + (2.0 x 3.0)] / (1.2 + 0.8 + 2.0)</p>
      <p>= (5.4 + 4.8 + 6.0) / 4.0 = 16.2 / 4.0 = <b>4.05 g/t Au</b></p>
      <p>Simple average is used only when width or length of all samples is equal.</p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Average assay = Assay x Width का total / Width का total
      </div>
    `
  },
  {
    question: `11. Estimation of Ore Reserves.<span class="corner-blink">V.V.I</span>`,
    answer: `
      <p><b>Ore reserve</b> is that part of mineral deposit which can be mined economically at present price and cost, after allowing for mining loss and dilution.</p>
      <p><b>Steps in estimation of ore reserves:</b></p>
      <ol>
        <li>Collect geological, survey, drilling, sampling and assay data.</li>
        <li>Prepare plan, section and geological model of ore body.</li>
        <li>Fix ore boundary by using cut-off grade.</li>
        <li>Divide deposit into blocks or sections.</li>
        <li>Calculate volume of each block.</li>
        <li>Calculate tonnage by using bulk density.</li>
        <li>Calculate average grade by weighted average method.</li>
        <li>Add tonnage and contained metal of all blocks.</li>
        <li>Apply mining recovery and dilution.</li>
        <li>Classify reserve as proved or probable according to confidence.</li>
      </ol>
      <p><b>Important formulae:</b></p>
      <ol>
        <li>Volume = Area x True thickness</li>
        <li>Tonnage = Volume x Bulk density</li>
        <li>Tonnage = Volume / Tonnage factor</li>
        <li>Average grade = Sum of (Tonnage x Grade) / Total tonnage</li>
        <li>Contained metal = Tonnage x Grade / 100, when grade is in percent</li>
        <li>Gold in gram = Tonnage x Grade in g/t</li>
      </ol>
      <p><b>Methods of estimation:</b></p>
      <ol>
        <li>Block method</li>
        <li>Cross-section method</li>
        <li>Longitudinal section method</li>
        <li>Polygonal method</li>
        <li>Triangular method</li>
        <li>Isopach and isograde method</li>
        <li>Geostatistical and computer block model method</li>
      </ol>
      <p><b>Example:</b> Length of ore block is 200 m, depth extension is 100 m, thickness is 4 m, density is 3.0 t/m3 and grade is 1.5% Cu.</p>
      <p>Volume = 200 x 100 x 4 = 80000 m3</p>
      <p>Tonnage = 80000 x 3.0 = <b>240000 tonnes</b></p>
      <p>Contained copper = 240000 x 1.5 / 100 = <b>3600 tonnes</b></p>
      <div class="note-box">
        <b>Note- याद करने की ट्रिक:</b><br>
        Volume = Area x Thickness<br>
        Tonnage = Volume x Density<br>
        Metal = Tonnage x Grade
      </div>
    `
  }
];



