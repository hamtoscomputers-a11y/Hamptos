const e=`<p>If you are buying one server and have no server room, buy a tower. If you expect three or more, or already have a rack for your switches, buy rack servers. Most small businesses can stop there.</p>
<p>The rest of this guide is for the cases in between, and for anyone who has to explain the choice to a finance manager.</p>
<h2 id="what-the-names-mean">What the names mean</h2>
<p>A <strong>tower server</strong> stands on the floor or a strong desk and looks like a large PC. Plug it in, connect the network and it runs.</p>
<p>A <strong>rack server</strong> is a flat unit that slides into a 19-inch rack. Its height is measured in rack units, and 1U is 1.75 inches (4.45 cm). Servers, switches and a UPS can share one rack.</p>
<p>The case doesn&#39;t decide the speed. The processor, memory and drives do, and you can get the same ones in either shape.</p>
<h2 id="tower-and-rack-compared">Tower and rack compared</h2>
<div class="table-wrap" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Tower server</th>
<th>Rack server</th>
</tr>
</thead>
<tbody><tr>
<td>Suits</td>
<td>Small offices, branches, shops</td>
<td>Server rooms, growing setups</td>
</tr>
<tr>
<td>Stands in</td>
<td>Floor or desk space</td>
<td>19-inch rack or cabinet</td>
</tr>
<tr>
<td>Noise</td>
<td>Usually lower</td>
<td>Usually higher</td>
</tr>
<tr>
<td>Cooling</td>
<td>Simple for one unit</td>
<td>Needs planning as you add units</td>
</tr>
<tr>
<td>Growing</td>
<td>Fine for one or two</td>
<td>Better for several</td>
</tr>
<tr>
<td>Cabling</td>
<td>Messy once there are three</td>
<td>Easy to keep tidy</td>
</tr>
<tr>
<td>Starting cost</td>
<td>Often lower</td>
<td>Often higher once you add the rack</td>
</tr>
</tbody></table></div>
<h3 id="space">Space</h3>
<p>One tower takes a corner. Four towers take a room. Rack servers stack upwards, but the rack needs clear space in front and behind for air and for the person servicing it.</p>
<h3 id="noise">Noise</h3>
<p>A tower has room for large fans that turn slowly. A 1U server has small fans that turn fast, and you will hear them through a door. If the machine will sit near people on the phone, this point alone settles it.</p>
<h3 id="cooling">Cooling</h3>
<p>A single tower manages in a normal air-conditioned office. Ask what happens when the building&#39;s air conditioning goes off at night and at weekends, because the server doesn&#39;t go home. In Dubai in August, that question matters.</p>
<p>A rack packs more heat into less space, so it needs a ventilated or cooled room.</p>
<h3 id="growth">Growth</h3>
<p>Many towers take extra drives and memory, so one server can grow for years. The trouble starts with the third machine, when power leads, network cables and monitors pile up. A rack puts all of that in one place.</p>
<h3 id="storage-and-hot-swap-drives">Storage and hot-swap drives</h3>
<p>Both shapes can have RAID and hot-swap bays. It depends on the exact model, so check the datasheet.</p>
<p>RAID keeps a server running when a drive fails (except RAID 0, which offers no protection). Hot-swap lets you change that drive without switching off. Neither one is a backup. If files are deleted, encrypted or stolen, RAID copies the damage faithfully.</p>
<p>If all you need is shared files and a place for backups, a NAS may do the job for less than a server.</p>
<h3 id="cost">Cost</h3>
<p>A tower usually costs less to start with because there is no rack to buy. When you compare, add up everything: the rack, rails, power distribution, UPS, cooling, software licences and installation. On a small first project those extras can outweigh the difference between the servers.</p>
<h2 id="1u-or-2u">1U or 2U?</h2>
<div class="table-wrap" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>1U</th>
<th>2U</th>
</tr>
</thead>
<tbody><tr>
<td>Height</td>
<td>1.75 inches</td>
<td>3.5 inches</td>
</tr>
<tr>
<td>Room for drives</td>
<td>Less</td>
<td>More</td>
</tr>
<tr>
<td>Expansion cards</td>
<td>Fewer and smaller</td>
<td>More choice</td>
</tr>
<tr>
<td>Fans</td>
<td>Small, often louder</td>
<td>Larger, easier to cool</td>
</tr>
<tr>
<td>Good for</td>
<td>Tight rack space, light storage</td>
<td>General business use</td>
</tr>
</tbody></table></div>
<p>For a first rack server, 2U is the comfortable choice. Go 1U when rack space is short and you don&#39;t need many drives. Taller 4U servers exist for heavy storage or large cards, and few small offices need one.</p>
<h2 id="when-a-tower-makes-sense">When a tower makes sense</h2>
<ul>
<li>You need one server, two at most.</li>
<li>There is no server room.</li>
<li>The machine will sit close to staff.</li>
<li>You are fitting out a branch, a shop or a small site.</li>
</ul>
<p>A trading office running accounting software and shared files is the typical case. One tower with RAID, a backup and a UPS covers it.</p>
<h2 id="when-a-rack-makes-sense">When a rack makes sense</h2>
<ul>
<li>You expect three or more servers.</li>
<li>You already have a rack for switches and a firewall.</li>
<li>You have a ventilated room where noise bothers nobody.</li>
<li>You want one place to manage everything.</li>
</ul>
<p>Picture two virtualisation hosts, a backup server and a storage unit. In one rack that is tidy. As four towers in a row, it isn&#39;t.</p>
<p>Still unsure? Start with a tower, and remember that most towers don&#39;t fit neatly into a rack later. If you expect to grow within two years, ask for a tower with a rack conversion kit, or go straight to a small rack.</p>
<h2 id="add-a-ups-either-way">Add a UPS either way</h2>
<p>Both types need a UPS so they can shut down properly in a power cut. A quick example:</p>
<p>A server drawing 400 W plus 50 W of network gear is 450 W. Add 25% spare and you need about 563 W. At a power factor of 0.9 that is 625 VA. The UPS has to meet both numbers, so a 625 VA model rated below 563 W would be too small.</p>
<p>Our guide to <a href="/blog/ups-for-servers">choosing a UPS for servers</a> goes through runtime and UPS types.</p>
<h2 id="quick-decision-table">Quick decision table</h2>
<div class="table-wrap" tabindex="0"><table>
<thead>
<tr>
<th>Your situation</th>
<th>Choose</th>
</tr>
</thead>
<tbody><tr>
<td>One server, no server room</td>
<td>Tower</td>
</tr>
<tr>
<td>Server sits near staff</td>
<td>Tower</td>
</tr>
<tr>
<td>Tight budget, first server</td>
<td>Usually tower</td>
</tr>
<tr>
<td>Rack already installed</td>
<td>Rack</td>
</tr>
<tr>
<td>Three or more servers</td>
<td>Rack</td>
</tr>
<tr>
<td>Fast growth expected</td>
<td>Rack</td>
</tr>
</tbody></table></div>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<h3 id="is-a-rack-server-more-powerful-than-a-tower-server">Is a rack server more powerful than a tower server?</h3>
<p>No. Power comes from the processor, memory and drives. The case changes the size, the mounting and the noise.</p>
<h3 id="can-i-use-a-rack-server-without-a-rack">Can I use a rack server without a rack?</h3>
<p>You can, but we don&#39;t recommend it. Vents get blocked, the unit gets knocked, and it is loud. Buy a tower instead.</p>
<h3 id="what-does-hot-swap-mean">What does hot-swap mean?</h3>
<p>You can change a part, usually a drive or a power supply, while the server stays on. Check which parts are hot-swap on your exact model.</p>
<h3 id="how-long-should-a-ups-keep-a-server-running">How long should a UPS keep a server running?</h3>
<p>Long enough to shut down safely, often 5 to 15 minutes. For longer cuts, add battery packs or a generator.</p>
<h2 id="get-a-quote-for-the-whole-setup">Get a quote for the whole setup</h2>
<p>Tell us what the server will run, how many people use it and where it will stand. We can quote the server with the <a href="/category/network-switches">switches</a>, <a href="/category/routers-firewalls/firewalls">firewall</a> and UPS around it. <a href="/get-quote">Ask for a quotation</a> and mention the country, as we ship from Dubai to the UAE and Africa.</p>
`,t=[{id:"what-the-names-mean",text:"What the names mean"},{id:"tower-and-rack-compared",text:"Tower and rack compared"},{id:"1u-or-2u",text:"1U or 2U?"},{id:"when-a-tower-makes-sense",text:"When a tower makes sense"},{id:"when-a-rack-makes-sense",text:"When a rack makes sense"},{id:"add-a-ups-either-way",text:"Add a UPS either way"},{id:"quick-decision-table",text:"Quick decision table"},{id:"frequently-asked-questions",text:"Frequently asked questions"},{id:"get-a-quote-for-the-whole-setup",text:"Get a quote for the whole setup"}],n=1180,a={html:e,toc:t,words:n};export{a as default,e as html,t as toc,n as words};
