const t=`<p>The power drops for ten seconds. The lights come back, but the servers are still restarting, and someone is already at your desk asking whether the data is safe.</p>
<p>A UPS (uninterruptible power supply) is the battery that stops those ten seconds turning into a lost day. Here is how to size one without paying for capacity you&#39;ll never use.</p>
<h2 id="the-short-version">The short version</h2>
<ul>
<li>Size by watts first, and leave 20 to 25% spare.</li>
<li>Choose an online UPS for important servers, storage, or a site with poor power or a generator.</li>
<li>Choose line-interactive for network cabinets and small closets on fairly stable power.</li>
<li>Plan for 5 to 15 minutes of runtime if all you need is a clean shutdown.</li>
</ul>
<h2 id="list-what-has-to-stay-on">List what has to stay on</h2>
<p>Write down every device that matters: servers, NAS, switches, router, firewall. Leave out printers and spare monitors, because each extra device shortens the runtime.</p>
<p>Then decide what the battery is for. Shutting down safely, bridging the gap until a generator starts, and working through a long cut are three different jobs, and they need three different battery sizes.</p>
<h2 id="va-vs-watts">VA vs watts</h2>
<p>Every UPS carries two ratings. Watts are the real power your equipment uses. Volt-amps (VA) are the apparent power. The power factor links them:</p>
<p><strong>Watts = VA x power factor</strong></p>
<p>A 1500 VA UPS with a power factor of 0.9 supports 1350 W. Another 1500 VA model may support only 900 W. Same number on the box, very different machine.</p>
<p>Your load has to stay under both ratings. Most modern servers have a power factor near 1.0, so you normally hit the watt limit first. Never buy on VA alone.</p>
<h2 id="work-out-the-size-in-five-steps">Work out the size in five steps</h2>
<ol>
<li>List your devices.</li>
<li>Find the real watts for each. A plug-in power meter, a metered PDU or the server&#39;s own management screen is best. The label on a power supply shows its maximum, which is usually far above what it draws.</li>
<li>Add them up.</li>
<li>Divide by 0.8, which keeps the UPS at 80% load or less.</li>
<li>Check the maker&#39;s runtime chart for that exact model at your load.</li>
</ol>
<h3 id="example-a-small-office-rack">Example: a small office rack</h3>
<p>These loads are samples to show the method. Measure your own.</p>
<div class="table-wrap" tabindex="0"><table>
<thead>
<tr>
<th>Device</th>
<th>Load</th>
</tr>
</thead>
<tbody><tr>
<td>2 application servers, 350 W each</td>
<td>700 W</td>
</tr>
<tr>
<td>NAS</td>
<td>100 W</td>
</tr>
<tr>
<td>Network switch</td>
<td>60 W</td>
</tr>
<tr>
<td>Firewall</td>
<td>40 W</td>
</tr>
<tr>
<td>Router</td>
<td>20 W</td>
</tr>
<tr>
<td><strong>Total</strong></td>
<td><strong>920 W</strong></td>
</tr>
</tbody></table></div>
<p>920 ÷ 0.8 = <strong>1150 W</strong></p>
<p>So you need a UPS rated for at least 1150 W. A 1500 VA model rated at 1350 W fits. A 1500 VA model rated at 900 W would be overloaded from the first minute.</p>
<p>Adding a server next year? Put it in the sum now.</p>
<h2 id="how-much-runtime-do-you-need">How much runtime do you need?</h2>
<ul>
<li><strong>5 to 15 minutes</strong> is enough for a clean shutdown in many small setups.</li>
<li><strong>Generator sites</strong> need the start-up time plus a margin. Time your generator, don&#39;t guess.</li>
<li><strong>30 minutes or more</strong> means a UPS that accepts external battery packs.</li>
</ul>
<p>You can make a rough estimate:</p>
<p><strong>Hours = (battery Ah x battery volts x efficiency) ÷ load in watts</strong></p>
<p>Treat the result as optimistic. Batteries deliver less when drained quickly, and they weaken with age.</p>
<h2 id="online-or-line-interactive">Online or line-interactive?</h2>
<div class="table-wrap" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Line-interactive</th>
<th>Online (double conversion)</th>
</tr>
</thead>
<tbody><tr>
<td>How it works</td>
<td>Corrects voltage swings, switches to battery when needed</td>
<td>Runs your devices through its inverter all the time</td>
</tr>
<tr>
<td>Switch to battery</td>
<td>A very short break</td>
<td>No break</td>
</tr>
<tr>
<td>Price</td>
<td>Lower</td>
<td>Higher</td>
</tr>
<tr>
<td>Heat and noise</td>
<td>Less</td>
<td>More</td>
</tr>
<tr>
<td>Good for</td>
<td>Network cabinets, small closets</td>
<td>Servers, storage, unstable power</td>
</tr>
</tbody></table></div>
<p>Whichever type you buy, look for <strong>pure sine wave</strong> output. Some cheap models give a stepped wave that server power supplies don&#39;t like.</p>
<p>Where the voltage dips often, or the site runs on a generator for hours, go online. Ask the supplier to confirm the UPS and the generator work together before you pay.</p>
<h2 id="lead-acid-or-lithium-ion-batteries">Lead-acid or lithium-ion batteries?</h2>
<p>Lead-acid costs less and is still the common choice. Expect to replace the batteries every 3 to 5 years.</p>
<p>Lithium-ion is lighter and lasts longer. Eaton <a href="https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups/lithium-ion-batteries-/lithium-ion-ups-faq.html" target="_blank" rel="noopener">quotes a 10 to 15 year service life</a> for its lithium-ion UPS batteries, against 3 to 5 years for lead-acid. It costs more on day one.</p>
<p>Heat shortens the life of any battery. A UPS in a closet with no air conditioning over a Gulf summer won&#39;t reach those figures.</p>
<h2 id="features-worth-paying-for">Features worth paying for</h2>
<ul>
<li><strong>Automatic shutdown.</strong> Software or a network card tells the server or NAS to shut down properly. Check that it supports your operating system.</li>
<li><strong>A network card.</strong> It emails you when the power fails, even if nobody is in the office. Often sold separately.</li>
<li><strong>Replaceable batteries.</strong> You change the battery and keep the UPS.</li>
<li><strong>The right sockets.</strong> Check the plug type, how many outlets are battery-backed, and the height and weight if it goes in a rack.</li>
</ul>
<h2 id="common-mistakes">Common mistakes</h2>
<ul>
<li>Buying by VA and ignoring watts.</li>
<li>Filling the UPS to 100% on day one.</li>
<li>Protecting the server but forgetting the switch, so nobody can reach it.</li>
<li>Never testing the shutdown.</li>
<li>Finding out the battery is dead during a power cut.</li>
</ul>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<h3 id="what-is-the-difference-between-va-and-watts">What is the difference between VA and watts?</h3>
<p>Watts are the power your devices really use. VA is the total the UPS has to handle. Your load must fit under both.</p>
<h3 id="is-a-line-interactive-ups-good-enough-for-a-server">Is a line-interactive UPS good enough for a server?</h3>
<p>For one small server on stable power, yes, if it has pure sine wave output. For anything the business can&#39;t run without, choose online.</p>
<h3 id="can-a-ups-run-my-server-all-day">Can a UPS run my server all day?</h3>
<p>Not at a sensible price. Use the UPS to bridge the gap and a generator, or a properly designed battery system, for the long cuts.</p>
<h3 id="does-a-nas-need-a-ups">Does a NAS need a UPS?</h3>
<p>Yes. A power cut in the middle of a write can damage files. Connect the NAS to the UPS and turn on automatic shutdown. RAID protects you from a failed drive, not from a power cut, and it is not a backup.</p>
<h3 id="how-often-should-i-test-a-ups">How often should I test a UPS?</h3>
<p>Twice a year is a reasonable habit for a small office. Run the shutdown for real, at a quiet time, and note how long the battery lasted.</p>
<h2 id="ask-us-to-size-it">Ask us to size it</h2>
<p>Send us your device list with watts and the runtime you want, and we will quote a UPS that fits. <a href="/get-quote">Ask for a quotation</a>, call +971 4 252 8481 or email <a href="mailto:info@hamtos.com" target="_blank" rel="noopener">info@hamtos.com</a>. We can price the <a href="/category/network-switches">network switches</a> and <a href="/category/routers-firewalls">routers</a> that sit beside it on the same quote.</p>
`,e=[{id:"the-short-version",text:"The short version"},{id:"list-what-has-to-stay-on",text:"List what has to stay on"},{id:"va-vs-watts",text:"VA vs watts"},{id:"work-out-the-size-in-five-steps",text:"Work out the size in five steps"},{id:"how-much-runtime-do-you-need",text:"How much runtime do you need?"},{id:"online-or-line-interactive",text:"Online or line-interactive?"},{id:"lead-acid-or-lithium-ion-batteries",text:"Lead-acid or lithium-ion batteries?"},{id:"features-worth-paying-for",text:"Features worth paying for"},{id:"common-mistakes",text:"Common mistakes"},{id:"frequently-asked-questions",text:"Frequently asked questions"},{id:"ask-us-to-size-it",text:"Ask us to size it"}],n=1156,o={html:t,toc:e,words:n};export{o as default,t as html,e as toc,n as words};
