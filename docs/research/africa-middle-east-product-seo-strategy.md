# Gliden और Kitcho की SEO strategy: Middle East और Africa

तारीख़: 27 दिसंबर 2026. Skill: `seo-plan`. यह सिर्फ़ योजना है, site में कोई बदलाव नहीं किया गया।

**लक्ष्य:** Middle East (Dubai पर ज़ोर नहीं) और Africa में जो लोग Uber या Uber Eats जैसी app शुरू करना चाहते हैं, वे Google और ChatGPT पर Konsilience को पाएँ और demo call book करें।

**ग्राहक कौन है:** taxi कंपनी का मालिक, नया startup, restaurant group, या delivery कंपनी। सवारी या खाना order करने वाला आम आदमी ग्राहक नहीं है। "food delivery app in Egypt" जैसे शब्द आम लोगों के हैं, इन पर मेहनत न करें।

## 1. आज की स्थिति (live site पर देखा गया)

| क्या देखा | असर |
|---|---|
| `/ride-hailing` का title "Gliden: Ride-Hailing App Platform" है, `/delivery` का "Kitcho: Food Delivery App Platform" | Gliden और Kitcho नाम कोई search नहीं करता। "white label", "Uber-like" और "cost" जैसे ख़रीदार के शब्द title में नहीं हैं |
| दोनों product pages पर price, launch का समय और source code की जानकारी नहीं है | ख़रीदार के पहले तीन सवालों का जवाब नहीं मिलता |
| `/sa`, `/sa/delivery-app-development-saudi-arabia`, `/industries/food-delivery` और `/industries/on-demand` के main content से product pages पर कोई link नहीं है | Google को पता नहीं चलता कि असली page कौन सा है |
| Africa के किसी देश का page नहीं है, Egypt का भी नहीं | उन देशों की search में दिखने के लिए कुछ नहीं है |
| Saudi delivery page पहले से है | उसे मज़बूत करें, दूसरा न बनाएँ |
| Arabic pages सिर्फ़ दो हैं (Dubai और Saudi की mobile app) | Product के लिए Arabic page नहीं है |
| `robots.txt` में `OAI-SearchBot` खुला है और `llms.txt` मौजूद है | ChatGPT के लिए रास्ता खुला है, यह काम हो चुका है |
| MR 18 के नए page `/portfolio/ride-hailing-platform` और `/portfolio/multi-vendor-food-delivery-platform` पर "Status: Planning" लिखा है | ख़रीदार एक page पर तैयार product देखेगा और दूसरे पर "Planning"। नीचे कदम 1 देखें |

## 2. कौन से देश पहले

यह क्रम मेरा सुझाव है। देश के हिसाब से search की असली संख्या मेरे पास नहीं है। पक्का करने के लिए Google Ads का Keyword Planner (मुफ़्त) हर देश पर चलाएँ।

| चरण | देश | भाषा | क्यों |
|---|---|---|---|
| 1 | Saudi Arabia | English + Arabic | हमारे pages पहले से हैं। 2024 में ride-hailing की कमाई लगभग SAR 2.3 अरब थी और 45 licensed platforms थे |
| 1 | Nigeria | English | दूसरे vendors यहाँ के लिए pages बना रहे हैं, यानी ख़रीदार हैं |
| 1 | Kenya | English | M-Pesa की वजह से local page सच में अलग बनता है |
| 1 | Egypt | Arabic + English | Google के Arabic सुझावों में "Egypt में delivery app बनाने का ख़र्च" आता है |
| 2 | Ghana, Qatar, Kuwait | English, फिर Arabic | चरण 1 से leads आने के बाद |
| 3 | Morocco, Ivory Coast, Senegal | French | French में "créer une application vtc" और "créer une application de livraison" खोजा जाता है |

## 3. Keywords

Google के search सुझावों से लिए गए हैं। ये बताते हैं कि लोग यह लिखते हैं, कितने लोग लिखते हैं यह नहीं।

| किस page के लिए | Gliden (ride) | Kitcho (food) |
|---|---|---|
| मुख्य product page | white label ride hailing app, uber clone app, taxi app development | food delivery app development, white label food delivery app |
| Cost page | taxi app development cost, ride hailing app development cost | food delivery app development cost |
| Guide | how to start a ride hailing company | how to start food delivery business |
| Arabic | برمجة تطبيق مثل اوبر وكريم, تصميم تطبيق توصيل ركاب | تصميم تطبيق توصيل طلبات, تكلفة انشاء تطبيق توصيل طلبات |
| French | créer une application vtc | créer une application de livraison |

"Uber clone" ख़रीदार का असली शब्द है, इसे text में लिख सकते हैं। Uber का logo, या अपने product का नाम "Uber" जैसा कुछ, इस्तेमाल न करें। Page पर एक line रखें कि हमारा Uber से कोई संबंध नहीं है।

## 4. URLs

नियम: छोटे अक्षर, शब्दों के बीच hyphen, साल या date नहीं, और एक विषय का एक ही page। बना हुआ URL बाद में न बदलें।

**मुख्य pages: URL वही रहेंगे**

| URL | नया title | H1 |
|---|---|---|
| `/ride-hailing` | White-Label Ride-Hailing App Like Uber \| Gliden | White-label ride-hailing app for your city |
| `/delivery` | White-Label Food Delivery App Platform \| Kitcho | White-label food delivery app for your market |

**देश वाले pages: site का मौजूदा तरीका `/देश/सेवा-देश`**

| देश | Ride | Food |
|---|---|---|
| Saudi | `/sa/ride-hailing-app-development-saudi-arabia` | `/sa/delivery-app-development-saudi-arabia` (पहले से है) |
| Nigeria | `/ng/ride-hailing-app-development-nigeria` | `/ng/food-delivery-app-development-nigeria` |
| Kenya | `/ke/ride-hailing-app-development-kenya` | `/ke/food-delivery-app-development-kenya` |
| Egypt | `/eg/ride-hailing-app-development-egypt` | `/eg/food-delivery-app-development-egypt` |

Arabic version उसी URL के अंत में `/ar` पर बनेगी। यह system site में पहले से है और `hreflang` खुद जोड़ता है। Nigeria, Kenya और Egypt के लिए देश का मुख्य page (`/ng`, `/ke`, `/eg`) भी बनेगा।

**Guides: blog में**

- `/blog/ride-hailing-app-development-cost`
- `/blog/food-delivery-app-development-cost`
- `/blog/how-to-start-a-ride-hailing-company`
- `/blog/how-to-start-a-food-delivery-business`
- `/blog/white-label-vs-custom-ride-hailing-app`

**शहरों के pages अभी न बनाएँ** (Lagos, Nairobi, Riyadh वगैरह)। Google ऐसे pages को "doorway" spam मानता है जिनमें सिर्फ़ जगह का नाम बदला हो।

## 5. हर देश के page पर क्या अलग होना चाहिए

अगर देश का नाम हटाने पर page किसी भी देश का लगे, तो उसे publish न करें।

1. वहाँ के payment तरीके: Saudi में mada और STC Pay, Kenya में M-Pesa, Nigeria में cash और bank transfer।
2. License और नियम: Saudi में Transport General Authority का license चाहिए। हर देश का नियम सरकारी site से जाँचकर, link के साथ लिखें।
3. गाड़ियाँ: जहाँ bike taxi और तीन पहिया चलते हैं, वहाँ उनकी fares।
4. कमज़ोर internet और सस्ते Android phone पर app कैसे चलती है।
5. Local currency में price की शुरुआत।
6. वहाँ के लिए 5 या 6 सवाल-जवाब।
7. WhatsApp button, जिसमें देश का नाम पहले से लिखा हो।

**पहले इन बातों की पुष्टि करें, फिर लिखें।** Site पर इनका कोई ज़िक्र नहीं है: दोनों apps में Arabic और right-to-left screen, French, M-Pesa या mobile money, और offline काम। जो तैयार नहीं है, उसे "आपके launch में जोड़ सकते हैं" लिखें, "मौजूद है" नहीं।

## 6. मुख्य product pages में क्या जोड़ें

- सबसे ऊपर दो वाक्य का सीधा जवाब: यह क्या है, किसके लिए है, क्या मिलता है। ChatGPT ऐसे ही हिस्से उठाता है।
- **Price की शुरुआत।** दूसरे vendors ride app की white-label शुरुआत लगभग $3,000 से $15,000 और delivery app की $8,000 से $12,000 लिखते हैं। ये उनके अपने दावे हैं।
- Launch में कितना समय लगता है, source code मिलता है या नहीं, hosting और support कौन देखता है।
- White-label और custom की तुलना की table।
- App का चलता हुआ demo और YouTube video।
- जिन देशों के pages हैं, उनके links।
- `SoftwareApplication` schema। झूठी rating या review कभी न डालें।

## 7. Links

- `/sa`, `/sa/delivery-app-development-saudi-arabia`, `/industries/food-delivery`, `/industries/on-demand` और नए portfolio pages से सही product page पर link दें।
- देश का page, product page और cost guide तीनों एक-दूसरे से जुड़ें।
- Link के शब्द साफ़ हों: "white-label ride-hailing app", "click here" नहीं।

## 8. ChatGPT और दूसरे AI search

OpenAI कहता है कि कोई भी public website ChatGPT search में आ सकती है, बस `OAI-SearchBot` को रोका न गया हो। Google भी कहता है कि AI नतीजों के लिए अलग तरकीब की ज़रूरत नहीं, सामान्य SEO ही काम करता है। इसलिए फ़र्क़ इन बातों से पड़ेगा:

1. **दूसरी websites पर नाम।** हमारी खोज में "top taxi app companies in Africa" जैसी lists और SoftwareSuggest, Clutch जैसी directories ऊपर आईं। AI ऐसे pages से नाम उठा सकता है। Clutch, GoodFirms, SoftwareSuggest, G2 और Capterra पर दोनों products की profile बनाएँ।
2. **असली reviews।** असली clients से माँगें। ख़रीदे हुए reviews नहीं।
3. **साफ़ facts।** Price, समय, features और देश साधारण text में हों, सिर्फ़ picture या video में नहीं।
4. **एक जैसी जानकारी** हर जगह: नाम, काम, website।
5. **Bing Webmaster Tools** में site जोड़ें। Microsoft Copilot के लिए ज़रूरी है। `scripts/indexnow.mjs` repo में पहले से है।

## 9. Site के बाहर का काम

सिर्फ़ pages बनाने से rank नहीं मिलेगा। इस क्षेत्र में पुराने और बड़े vendors हैं।

- हर महीने 3 से 5 अच्छे links: startup blogs, taxi और restaurant trade sites, "top companies" वाली lists के लेखक।
- हर देश में एक local partner, जैसे payment company, taxi association या software agency।
- एक असली client का case study। पहला client कम price पर लेना भी फ़ायदेमंद है, अगर वह नाम और नतीजे छापने दे।
- **Leads जल्दी चाहिए तो** Nigeria, Kenya और Saudi में "white label taxi app" जैसे शब्दों पर छोटे Google Ads चलाएँ। इससे यह भी पता चलेगा कि किस देश से असली ख़रीदार आते हैं।

## 10. 90 दिन की योजना

| समय | काम | कौन |
|---|---|---|
| हफ़्ता 1 | Search Console और Bing जाँचें, Keyword Planner चलाएँ, price और features तय करें | आप |
| हफ़्ता 1 से 2 | `/ride-hailing` और `/delivery` का title, जवाब, price, schema और links | Code |
| हफ़्ता 3 से 4 | Saudi ride page, Saudi delivery page में सुधार, दोनों cost guides | Code और लेखन |
| हफ़्ता 5 से 6 | Nigeria और Kenya के 4 pages | Code और local जाँच |
| हफ़्ता 7 से 8 | Egypt के pages, और Arabic (Arabic जानने वाले से जँचवाएँ) | Code और अनुवादक |
| हफ़्ता 9 से 10 | "How to start" guides, YouTube demos | दोनों |
| हफ़्ता 1 से 12 | Directories, reviews, links, partners | आप |
| हफ़्ता 12 | नतीजे देखें, तभी चरण 2 के देश जोड़ें | दोनों |

## 11. कैसे नापें

- Search Console में देश चुनकर हर page के impressions, clicks और position।
- ChatGPT से आए लोग: analytics में `utm_source=chatgpt.com`।
- हर महीने वही 10 सवाल ChatGPT से पूछें, जैसे "best white label ride hailing app for Nigeria", और लिखें कि Konsilience आया या नहीं।
- सबसे ज़रूरी: हर देश से कितनी demo calls और WhatsApp messages आए।

**उम्मीद:** नई guides और कम मुक़ाबले वाले देश-शब्दों पर शुरुआती असर अक्सर 3 से 6 महीने में दिखता है, बड़े शब्दों पर ज़्यादा समय लगता है। यह सामान्य अनुभव है। Rank की गारंटी कोई नहीं दे सकता।

## 12. जो जाँचा नहीं जा सका

- हर देश में search की संख्या और हमारी मौजूदा rank। Search Console या Keyword Planner चाहिए।
- Google के English सुझाव सभी देशों में लगभग एक जैसे आए, इसलिए वे किसी एक देश की माँग साबित नहीं करते।
- Search के नतीजे US से देखे गए, Lagos या Riyadh में अलग हो सकते हैं।
- Vendors की prices उनके अपने pages से हैं।

## Sources

- [OpenAI: Publishers and developers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Argaam: Saudi ride-hailing revenue 2024](https://www.argaam.com/en/article/articledetail/id/1819544)
- [Saudi Road Transport Law](https://misa.gov.sa/app/uploads/2025/07/Road-Transport-Law.pdf)
- [TechTrends KE: Glovo and M-Pesa in Kenya](https://techtrendske.co.ke/2026/05/08/glovo-kenya-app-orders-growth/)
- [Mobility Infotech: Uber clone Nigeria](https://www.mobilityinfotech.com/blog/uber-clone-app-nigeria-full-feature-list-cost-launch-timeline-for-founders)
- [Appscrip: Uber clone cost](https://appscrip.com/blog/cost-to-build-an-uber-clone/)
- [Dribbble: food delivery app companies](https://dribbble.com/resources/agencies/food-delivery-app-development-companies)
- [Indie Hackers: taxi app companies in Africa](https://www.indiehackers.com/post/top-taxi-booking-app-development-companies-in-africa-updated-2026-be2f0c59ba)
- पुराना research: `docs/research/middle-east-seo-research.md`
