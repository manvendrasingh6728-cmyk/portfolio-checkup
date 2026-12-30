// Fund and stock data for the portfolio checkup. Every figure is a percent. Sources are listed at the bottom of the page.
// n name · m yearly fee (MER) · co weight of each company · s industries in S order · g type and country in G order
// r returns [2008, Jan-Mar 2020, 2022] · p 1 where a market index stands in for the fund's own return
// kw extra search words · est companies estimated from the funds inside · hid companies not published
const S=['Technology and communications','Financials','Consumer','Industrials','Energy and materials','Health care','Utilities and real estate','Bonds','Cash and other'];
const G=['US stocks','Canadian stocks','Stocks elsewhere','Bonds','Cash and other'];
const N={AAPL:'Apple',MSFT:'Microsoft',NVDA:'Nvidia',AMZN:'Amazon',GOOG:'Alphabet (Google)',META:'Meta',TSLA:'Tesla',AVGO:'Broadcom',RY:'Royal Bank',TD:'TD Bank',SHOP:'Shopify',BMO:'Bank of Montreal',ENB:'Enbridge',BNS:'Scotiabank',CM:'CIBC',CNQ:'Canadian Natural',AEM:'Agnico Eagle',BN:'Brookfield',CP:'CPKC railway',SU:'Suncor',MFC:'Manulife',CNR:'CN Rail',TRP:'TC Energy',WPM:'Wheaton Precious Metals',ABX:'Barrick',NA:'National Bank',POW:'Power Corp',LLY:'Eli Lilly',BRK:'Berkshire Hathaway',MU:'Micron',AMD:'AMD',V:'Visa',MA:'Mastercard',ASML:'ASML',WMT:'Walmart',COST:'Costco',PLTR:'Palantir',CSCO:'Cisco',TSM:'TSMC',JPM:'JPMorgan',SPCX:'SpaceX',BCE:'Bell (BCE)',FTS:'Fortis',L:'Loblaw',MRU:'Metro',H:'Hydro One',EMP:'Empire (Sobeys)',QBR:'Quebecor',EMA:'Emera',GWO:'Great-West Lifeco',X:'TMX Group',WN:'George Weston',ROG:'Roche',SAN:'Santander',HSBA:'HSBC',NOVN:'Novartis',AZN:'AstraZeneca',SHEL:'Shell',NESN:'Nestlé',SAP:'SAP',MUFG:'Mitsubishi UFJ',TM:'Toyota',SIE:'Siemens',ALV:'Allianz',SSNLF:'Samsung',HXSCL:'SK Hynix',TCEHY:'Tencent',BABA:'Alibaba',MDTK:'MediaTek',CCB:'China Construction Bank',HDB:'HDFC Bank',IBN:'ICICI Bank',RELI:'Reliance Industries',HNHPF:'Foxconn'};
// Market returns used as stand-ins: [2008, Jan-Mar 2020, 2022], in Canadian dollars
const MK={us:[-22.59,-12.11,-12.52],ca:[-33,-20.9,-5.84],in:[-30.04,-16.31,-8.14],em:[-42.48,-16.45,-14.25],bd:[6.41,1.56,-11.69],ca$:[2.39,.59,2.5]};
// US dollar to Canadian dollar move, implied by the S&P 500's return in each currency
const FX=[(1-.2259)/(1-.37),(1-.1211)/(1-.196),(1-.1252)/(1-.1811)];
const ndx=(1-.4157)*FX[0]*100-100, ndxQ=(1-.103)*FX[1]*100-100;
const mixR=(w,i)=>Object.entries(w).reduce((a,[k,v])=>a+v*MK[k][i],0)/Object.values(w).reduce((a,b)=>a+b);
const scale=(o,k)=>Object.fromEntries(Object.entries(o).map(([c,w])=>[c,w*k]));
const sum=(...a)=>a.reduce((t,o)=>{for(const c in o)t[c]=(t[c]||0)+o[c];return t},{});
const us500={AAPL:8.31,MSFT:5.82,NVDA:5.79,GOOG:4.63,AMZN:3.96,AVGO:2.36,META:2.2,TSLA:1.79,LLY:1.77,BRK:1.72,JPM:1.37,MU:1.16,V:1.16,AMD:1.1};
const can={RY:7.39,TD:5.2,SHOP:5.03,BMO:3.16,ENB:3.05,BNS:2.86,CM:2.82,CNQ:2.75,AEM:2.58,BN:2.56,CP:2.35,SU:2.25,MFC:1.98,CNR:1.98,TRP:1.96,WPM:1.78,ABX:1.7,NA:1.6};
const intl={ASML:2.03,ROG:1.36,SAN:1.15,HSBA:1.14,NOVN:1.12,AZN:1.11,SHEL:1.1,NESN:1.07,SAP:.87,MUFG:.85,TM:.8,SIE:.8,ALV:.77};
const emer={TSM:13.31,SSNLF:5.82,HXSCL:3.74,TCEHY:2.25,BABA:1.55,MDTK:1.32,CCB:.89,HDB:.86,IBN:.74,RELI:.7,HNHPF:.67};
const xeqt={AAPL:3.27,NVDA:2.34,MSFT:2.29,GOOG:1.98,RY:1.91,AMZN:1.61,TD:1.39,SHOP:1.21,AVGO:.98,META:.89,BMO:.81,ENB:.77,BNS:.75,TSLA:.74,CNQ:.71,LLY:.71,CM:.69,TSM:.68,BRK:.68,BN:.66,AEM:.63,CP:.6,SU:.56,JPM:.54};
// US total-market weights, backed out of XEQT, whose US part is 45.2%
const ustm=scale(Object.fromEntries(['AAPL','NVDA','MSFT','GOOG','AMZN','AVGO','META','TSLA','LLY','BRK','JPM'].map(c=>[c,xeqt[c]])),1/.452);
const blend=(u,c,i,e)=>sum(scale(ustm,u/100),scale(can,c/100),scale(intl,i/100),scale(emer,e/100));
const S5=[43.8,12.8,15.2,8.3,5.3,10.6,4,0,0],XS=[25.7,20.5,11.8,10.9,13.2,7.3,4.4,0,6.2],VS=[26.5,20.9,13.6,11.8,14.9,6.9,5.5,0,0];
const part=(s,eq,bond,cash=0)=>{const t=s.reduce((a,b)=>a+b);const o=s.map(x=>x/t*eq);o[7]=bond;o[8]+=cash;return o};
const one=i=>S.map((_,j)=>j===i?100:0);
// A single stock: t ticker, i industry, a adjusted prices [Dec 2007, Dec 2008, Dec 2019, Mar 2020, Dec 2021, Dec 2022]
const stock=(t,n,i,a,usd,kw='')=>{const f=j=>usd?FX[j]:1,r=(x,y,j)=>(y/x*f(j)-1)*100;
 return{n,m:0,co:{[t]:100},s:one(i),g:usd?[100,0,0,0,0]:[0,100,0,0,0],r:[a[0]?r(a[0],a[1],0):ndx,r(a[2],a[3],1),r(a[4],a[5],2)],p:[a[0]?0:1,0,0],kw:'stock share company '+kw,st:1}};
const F={
VFV:{n:'Vanguard S&P 500',m:.08,co:{AAPL:8.2,NVDA:5.8,MSFT:5.7,GOOG:4.9,AMZN:4,AVGO:2.4,META:2.2,TSLA:1.8,LLY:1.8,BRK:1.7},s:[44.2,12.6,15,8.4,5.4,10.5,4.1,0,0],g:[100,0,0,0,0],r:[MK.us[0],MK.us[1],-12.69],p:[1,1,0],kw:'us american index'},
XUS:{n:'iShares S&P 500',m:.09,co:us500,s:S5,g:[100,0,0,0,0],r:[MK.us[0],MK.us[1],-12.4],p:[1,1,0],kw:'us american index sp'},
ZSP:{n:'BMO S&P 500',m:.09,co:us500,s:S5,g:[100,0,0,0,0],r:[MK.us[0],MK.us[1],-12.63],p:[1,1,0],kw:'us american index bank of montreal'},
XQQ:{n:'iShares Nasdaq 100, currency-hedged',m:.39,co:{AAPL:8.8,NVDA:6.26,MSFT:6.16,GOOG:5.61,AMZN:4.76,TSLA:3.7,MU:3.67,AMD:3.29,META:3.21,WMT:2.97,SPCX:2.8,AVGO:2.63,COST:2.37,PLTR:1.93},s:[67.4,0,19.5,3.6,0,4.1,1.4,0,4],g:[98.5,0,1.5,0,0],r:[-41.57,-10.3,-33.7],p:[1,1,0],kw:'tech technology qqq us'},
TEC:{n:'TD Global Technology Leaders',m:.39,co:{AAPL:13.77,MSFT:9.66,NVDA:9.56,GOOG:8.71,AMZN:6.75,AVGO:4.11,META:3.78,TSLA:3.64,MU:2.11,V:1.98,AMD:1.88,MA:1.4,ASML:1.37,CSCO:1.05,PLTR:.97,SPCX:.67},s:[76.8,4.1,13.2,4,0,.8,.5,0,.6],g:[89.1,.9,10,0,0],r:[ndx,ndxQ,-32.08],p:[1,1,0],kw:'tech'},
XIC:{n:'iShares Canadian stock market',m:.06,co:can,s:[7.4,33,3.2,10.4,35.7,0,3.5,0,6.8],g:[0,100,0,0,0],r:[-33,-20.82,-5.9],p:[1,0,0],kw:'canada canadian tsx canada composite index'},
XIU:{n:'iShares 60 largest Canadian companies',m:.18,co:{RY:8.8,TD:6.3,SHOP:5.2,ENB:4.2,BMO:3.8,CM:3.6,BN:3.5,CNQ:3.5,BNS:3.4,AEM:3.3},s:[8.8,39.3,7,7.9,32.1,0,0,0,4.9],g:[0,100,0,0,0],r:[-33,-18.46,-6.4],p:[1,0,0],kw:'canada canadian tsx 60 canada index'},
VCN:{n:'Vanguard Canadian stock market',m:.05,co:{RY:7.7,TD:5.6,SHOP:4.9,BMO:3.3,ENB:3.1,BNS:3,CNQ:2.8,CM:2.8,BN:2.6,AEM:2.5},s:[9.9,35.5,7.4,8,32.8,.2,6.1,0,0],g:[0,100,0,0,0],r:[-33,-20.9,-5.76],p:[1,1,0],kw:'canada canadian tsx canada index all cap'},
VDY:{n:'Vanguard Canadian high dividend',m:.22,co:{RY:15.3,TD:11.1,BMO:6.6,ENB:6.2,BNS:6.1,CNQ:5.6,CM:5.6,SU:4.6,MFC:4.1,TRP:3.9},s:[3,58.7,3.2,.1,30.4,.1,4.6,0,0],g:[0,100,0,0,0],r:[-33,-20.9,-.19],p:[1,1,0],kw:'canada income dividends'},
ZLB:{n:'BMO low volatility Canadian stocks',m:.39,co:{L:4.7,MRU:4,H:3.9,FTS:3.9,EMP:3.8,QBR:3.7,EMA:3.4,GWO:3.3,X:2.9,WN:2.8},s:[11.8,21.9,24.1,12.2,8.7,0,20.4,0,.9],g:[0,100,0,0,0],r:[-33,-16.2,-.4],p:[1,0,0],kw:'canada steady low vol'},
XEF:{n:'iShares Europe, Japan and Australia',m:.22,co:intl,s:[12.4,26.8,15.5,18.1,9.9,10.5,3.6,0,3.2],g:[0,0,100,0,0],r:[MK.in[0],MK.in[1],-9.27],p:[1,1,0],kw:'international eafe developed foreign'},
XEC:{n:'iShares emerging markets',m:.28,co:emer,s:[41.2,21.5,11.8,7.4,9.7,3.8,2.2,0,2.4],g:[0,0,100,0,0],r:[MK.em[0],-17.37,-14.6],p:[1,0,0],kw:'china india taiwan korea international foreign'},
XEQT:{n:'iShares all-in-one, 100% stocks',m:.2,co:xeqt,s:XS,g:[43.5,25,31.5,0,0],r:[mixR({us:45.8,ca:25.1,in:24.2,em:4.9},0),-16.41,-10.9],p:[1,0,0],kw:'all equity world global portfolio index'},
VEQT:{n:'Vanguard all-in-one, 100% stocks',m:.19,est:1,co:blend(45.5,30.4,17.3,6.9),s:VS,g:[45.5,30.4,24.2,0,0],r:[mixR({us:45.5,ca:30.4,in:17.3,em:6.9},0),-17.46,-10.92],p:[1,0,0],kw:'all equity world global portfolio index'},
XGRO:{n:'iShares all-in-one, 80% stocks and 20% bonds',m:.2,est:1,co:blend(36.8,20.2,19.8,4.2),s:part(XS,81,18.8,.2),g:[36.8,20.2,24,18.8,.2],r:[mixR({us:36.8,ca:20.2,in:19.8,em:4.2,bd:18.8},0),-13.16,-11],p:[1,0,0],kw:'growth portfolio balanced index'},
VGRO:{n:'Vanguard all-in-one, 80% stocks and 20% bonds',m:.19,est:1,co:blend(36.7,24.4,14.3,5.5),s:part(VS,80.9,19.2),g:[36.7,24.4,19.8,19.2,0],r:[0,1].map(i=>mixR({us:36.7,ca:24.4,in:14.3,em:5.5,bd:19.2},i)).concat(-11.21),p:[1,1,0],kw:'growth portfolio balanced index'},
XBAL:{n:'iShares all-in-one, 60% stocks and 40% bonds',m:.19,est:1,co:blend(27.5,15.6,15.6,3.3),s:part(XS,62,37.7,.3),g:[27.5,15.6,18.9,37.7,.3],r:[mixR({us:27.5,ca:15.6,in:15.6,em:3.3,bd:37.7},0),-10.01,-11.1],p:[1,0,0],kw:'balanced portfolio index'},
XBB:{n:'iShares Canadian bonds',m:.1,co:{},s:one(7),g:[0,0,0,100,0],r:[MK.bd[0],MK.bd[1],-11.8],p:[1,1,0],kw:'canada canadian bond fixed income'},
ZAG:{n:'BMO Canadian bonds',m:.09,co:{},s:one(7),g:[0,0,0,100,0],r:[MK.bd[0],MK.bd[1],-11.79],p:[1,1,0],kw:'canada canadian bond fixed income aggregate'},
XSB:{n:'iShares short-term Canadian bonds',m:.1,co:{},s:one(7),g:[0,0,0,100,0],r:[MK.bd[0],MK.bd[1],-4.1],p:[1,1,0],kw:'canada canadian bond fixed income'},
CASH:{n:'Global X high-interest savings',m:.11,co:{},s:one(8),g:[0,0,0,0,100],r:[MK.ca$[0],MK.ca$[1],2.3],p:[1,1,0],kw:'cash gic savings account'},
RBC:{t:'RBC Dividend',n:'RBC Canadian Dividend mutual fund, Series A',m:1.77,co:{RY:9.7,TD:7.8,BMO:4.2,ENB:4.1,BN:3.9,CP:3.4,CM:3.4,POW:3.4,MFC:3.4,BNS:3.2},s:[2.3,46.3,5.9,9.7,22.4,.3,6.6,0,6.5],g:[0,93.9,1.4,0,4.7],r:[-33,-19.3,-2.93],p:[1,0,0],kw:'royal bank'},
RBCB:{t:'RBC Balanced',n:'RBC Select Balanced mutual fund, Series A',m:1.94,hid:1,co:{},s:part([27.9,21.2,12.1,11.1,12.9,7.3,4,0,3.4],59.9,36.3,3.7),g:[25,16.2,18.7,36.3,3.7],r:[mixR({us:25,ca:16.2,in:12,em:6.7,bd:36.3,ca$:3.7},0),-11.3,-12.5],p:[1,0,0],kw:'royal bank portfolio'},
RY:stock('RY','Royal Bank',1,[24.27,18.04,79.27,67.92,112.38,110.67],0,'rbc'),
TD:stock('TD','TD Bank',1,[16.49,10.7,54,44.81,78.49,73.77],0,'toronto dominion'),
BMO:stock('BMO','Bank of Montreal',1,[23.36,13.72,72.67,51.84,109.31,103.41],0),
BNS:stock('BNS','Scotiabank',1,[20.82,14.22,49.89,39.57,68.64,52.97],0,'bank of nova scotia'),
ENB:stock('ENB','Enbridge',4,[8.12,8.29,33.22,26.75,36.58,41.7],0,'pipeline energy'),
CNR:stock('CNR','CN Rail',3,[16.52,16.15,102.45,96.44,140.28,147.96],0,'canadian national railway'),
BCE:stock('BCE','Bell (BCE)',0,[14.07,9.15,38.74,37.79,47.6,45.54],0,'phone telecom'),
FTS:stock('FTS','Fortis',6,[14.3,12.59,41.8,42.45,50.94,46.93],0,'utility electricity gas'),
SHOP:stock('SHOP','Shopify',0,[0,0,51.63,58.96,174.17,47.01],0),
AAPL:stock('AAPL','Apple',0,[5.92,2.55,70.66,61.33,173.45,127.65],1,'iphone'),
MSFT:stock('MSFT','Microsoft',0,[25.36,14.11,148.79,149.2,323.37,232.74],1),
NVDA:stock('NVDA','Nvidia',0,[34.02,8.07,5.84,6.55,29.29,14.56],1,'chips ai'),
GOOG:stock('GOOG','Alphabet (Google)',0,[17.14,7.63,66.34,57.55,143.49,87.4],1,'googl'),
AMZN:stock('AMZN','Amazon',2,[4.63,2.56,92.39,97.49,166.72,84],1),
TSLA:stock('TSLA','Tesla',2,[0,0,27.89,34.93,352.26,123.18],1,'cars')};
// Made-up sample clients. c is the comparison that loads with them.
const CL={
grad:{b:'New grad',t:'23, first job, $20,000',c:'a',who:'Made-up client: 23, first full-time job, will not need this money for decades.',h:[['VFV',6000],['XQQ',5000],['TEC',4000],['RBC',3000],['RY',2000]]},
family:{b:'Family',t:'Two parents and two kids, $180,000',c:'b',who:'Made-up clients: two parents in their early 40s with two kids, saving for school and retirement.',h:[['RBCB',90000],['VFV',30000],['XIU',25000],['TD',20000],['SHOP',15000]]},
// The same new grad after the recommendation in REV. It has no button of its own at the top.
gradnew:{of:'grad',b:'New grad, after the change',ph:'What the new grad would own after the change',c:'a',who:'The $14,000 from selling Royal Bank, the RBC fund, TEC and XQQ goes into XEQT.',h:[['VFV',6000],['XEQT',14000]]},
retiree:{b:'Retiree',t:'68, living off savings, $600,000',c:'c',who:'Made-up client: 68, retired, living partly off this money.',h:[['VDY',180000],['RBC',150000],['XBB',90000],['ENB',60000],['BCE',60000],['BNS',60000]]}};
// Written recommendation shown with an example client
const REV={grad:[
['The problem','This new grad owns five investments, but 42 cents of every dollar is in just eight companies. If those companies fall, a big part of the portfolio falls with them.'],
["What I'd change","I'd sell Royal Bank, the RBC fund, TEC and XQQ, and put the $14,000 into XEQT. That takes the top eight from 42 cents to 21, tech from 46% to 31%, and fees from $93 to $33 a year."],
['The downside',"If big tech or Royal Bank keeps doing really well, this portfolio would grow slower, because it owns less of them. In early 2020 it would also have lost more, about 15% against 11%. I think it's worth it, because no single company or industry can do as much damage."]]};
const CMP={a:{k:'XEQT',l:'XEQT',d:'one fund that owns a little of thousands of companies'},b:{k:'XGRO',l:'XGRO',d:'one fund with 80% in thousands of companies and 20% in bonds'},c:{k:'XBAL',l:'XBAL',d:'one fund with 60% in thousands of companies and 40% in bonds'}};
