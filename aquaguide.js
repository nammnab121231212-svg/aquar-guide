/* =========================================================
   AquaGuide Web — Application Logic (Thai Localization)
   ========================================================= */

;(() => {
  'use strict';

  // ─── DOM References ───
  const dom = {
    chatMessages: document.getElementById('chat-messages'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    typingIndicator: document.getElementById('typing-indicator'),
    suggestions: document.getElementById('suggestions'),
    speciesGrid: document.getElementById('species-grid'),
    speciesCount: document.getElementById('species-count'),
    questionsCount: document.getElementById('questions-count'),
    voiceToggle: document.getElementById('voice-toggle'),
    micBtn: document.getElementById('mic-btn'),
  };

  // ─── State ───
  const state = {
    messageCount: 0,
    isTyping: false,
    voiceMode: false,
    isListening: false,
  };

  // ─── Complete Species Database (30 Species - Translated to Thai) ───
  const SPECIES_DB = [
    {
      id: 'clownfish',
      name: 'ปลาการ์ตูน',
      scientific: 'Amphiprion ocellaris',
      emoji: '🐠',
      habitat: 'แนวปะการังเขตร้อนของมหาสมุทรอินโด-แปซิฟิก โดยอาศัยอยู่ร่วมกับดอกไม้ทะเลที่มีพิษอย่างปลอดภัย',
      diet: 'กินทั้งพืชและสัตว์ เช่น แพลงก์ตอนสัตว์ขนาดเล็ก สาหร่าย และเศษอาหารที่เหลือจากดอกไม้ทะเล',
      funFact: 'ปลาการ์ตูนทุกตัวเกิดมาเป็นเพศผู้! พวกมันอยู่ร่วมกันเป็นฝูงโดยมีตัวเมียที่มีขนาดใหญ่ที่สุดเป็นจ่าฝูง หากตัวเมียตาย ตัวผู้ที่แข็งแกร่งที่สุดจะเปลี่ยนเพศเป็นตัวเมียแทน',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาการ์ตูน', 'การ์ตูน', 'นีโม', 'ดอกไม้ทะเล', 'ส้ม', 'nemo', 'clownfish']
    },
    {
      id: 'blue-tang',
      name: 'ปลาบลูแทงค์',
      scientific: 'Paracanthurus hepatus',
      emoji: '🐟',
      habitat: 'แนวปะการังที่มีชีวิตชีวาในมหาสมุทรอินโด-แปซิฟิก ชอบหลบซ่อนตามซอกปะการังเขากวาง',
      diet: 'กินพืชเป็นหลัก โดยเฉพาะสาหร่ายขนาดเล็กตามแนวปะการัง ช่วยให้ระบบนิเวศปะการังสะอาดและแข็งแรง',
      funFact: 'พวกมันสามารถปรับความโปร่งแสงของร่างกายได้! เมื่อรู้สึกถูกคุกคามในซอกมืด พวกมันจะลดสีผิวลงจนกึ่งโปร่งแสงเพื่อพรางตัวจากผู้ล่า',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาบลูแทงค์', 'บลูแทงค์', 'ดอรี่', 'บลูแทง', 'dory', 'blue tang']
    },
    {
      id: 'great-white-shark',
      name: 'ฉลามขาว',
      scientific: 'Carcharodon carcharias',
      emoji: '🦈',
      habitat: 'น่านน้ำชายฝั่งเขตอบอุ่นและกึ่งเขตร้อนทั่วโลก ตั้งแต่แคลิฟอร์เนีย แอฟริกาใต้ ไปจนถึงออสเตรเลียตอนใต้',
      diet: 'ผู้ล่าอันดับต้นๆ กินปลา แมวน้ำ สิงโตทะเล โลมา และวาฬขนาดเล็กเป็นอาหาร',
      funFact: 'พวกมันมีประสาทสัมผัสในการรับกลิ่นที่ยอดเยี่ยมมาก! ฉลามขาวสามารถได้กลิ่นเลือดเพียงหยดเดียวในน้ำปริมาณยี่สิบห้าแกลลอนจากระยะทางหลายไมล์',
      dangerous: true,
      dangerNote: '⚠️ ผู้ล่าอันดับต้นๆ ฉลามขาวไม่ค่อยโจมตีมนุษย์โดยเจตนา แต่เป็นสัตว์นักล่าที่มีพลังทำลายล้างสูง โปรดเคารพพื้นที่ของพวกมันและห้ามลงเล่นน้ำหากพบตัวในบริเวณนั้น',
      tags: ['ฉลามขาว', 'ฉลาม', 'ขาว', 'ผู้ล่า', 'great white', 'shark']
    },
    {
      id: 'whale-shark',
      name: 'ฉลามวาฬ',
      scientific: 'Rhincodon typus',
      emoji: '🦈',
      habitat: 'มหาสมุทรเขตร้อนและเขตอบอุ่นทั่วโลก มักอพยพเป็นระยะทางไกลเพื่อหาแหล่งอาหาร',
      diet: 'กินอาหารโดยการกรองน้ำ กินแพลงก์ตอน คริล ไข่ปลา และปลาฝูงขนาดเล็ก',
      funFact: 'แม้จะมีความยาวได้ถึงสี่สิบฟุตและหนักกว่ายี่สิบตัน ทำให้มันเป็นปลาที่ใหญ่ที่สุดในโลก แต่พวกมันกลับอ่อนโยนและไม่มีอันตรายต่อมนุษย์เลย',
      dangerous: false,
      dangerNote: '',
      tags: ['ฉลามวาฬ', 'วาฬ', 'ยักษ์ใหญ่อ่อนโยน', 'กรองกิน', 'whale shark']
    },
    {
      id: 'hammerhead-shark',
      name: 'ฉลามหัวค้อน',
      scientific: 'Sphyrna mokarran',
      emoji: '🦈',
      habitat: 'น่านน้ำชายฝั่งเขตอบอุ่นและเขตร้อนทั่วโลก ออกหากินทั้งในแนวปะการังน้ำตื้นและทะเลลึก',
      diet: 'กินปลากระเบน ปลาขนาดเล็ก ปลาหมึก และฉลามตัวอื่น',
      funFact: 'หัวรูปค้อนที่แปลกตาทำหน้าที่เหมือนเครื่องตรวจจับโลหะ! มันเต็มไปด้วยอวัยวะรับสัมผัสไฟฟ้าที่ช่วยตรวจหาปลากระเบนที่ซ่อนตัวอยู่ใต้พื้นทราย',
      dangerous: false,
      dangerNote: '',
      tags: ['ฉลามหัวค้อน', 'หัวค้อน', 'ค้อน', 'hammerhead']
    },
    {
      id: 'green-sea-turtle',
      name: 'เต่าตนุ',
      scientific: 'Chelonia mydas',
      emoji: '🐢',
      habitat: 'น่านน้ำชายฝั่งทะเลเขตร้อนและกึ่งเขตร้อนที่มีแหล่งหญ้าทะเลและแนวปะการังอุดมสมบูรณ์',
      diet: 'เมื่อโตเต็มวัยจะกินพืชเป็นหลัก โดยเฉพาะหญ้าทะเลและสาหร่ายทะเล',
      funFact: 'พวกมันเป็นยอดนักกลั้นหายใจ! เมื่อนอนหลับอยู่ใต้เต่าตนุสามารถลดอัตราการเต้นของหัวใจเพื่อประหยัดออกซิเจน ทำให้จมอยู่ใต้น้ำได้นานถึงห้าชั่วโมง',
      dangerous: false,
      dangerNote: '',
      tags: ['เต่าตนุ', 'เต่าทะเล', 'เต่า', 'ตนุ', 'green turtle', 'sea turtle']
    },
    {
      id: 'moon-jellyfish',
      name: 'แมงกะพรุนพระจันทร์',
      scientific: 'Aurelia aurita',
      emoji: '🪸',
      habitat: 'พบบริเวณชายฝั่งและน่านน้ำเขตอบอุ่นของมหาสมุทรทั่วโลก มักลอยอยู่ใกล้ผิวน้ำ',
      diet: 'กินแพลงก์ตอนสัตว์ขนาดเล็ก ไข่ปลา และตัวอ่อนสัตว์น้ำที่ติดกับหนวดเหนียวๆ',
      funFact: 'พวกมันไม่มีสมอง ไม่มีหัวใจ ไม่มีกระดูก และไม่มีเลือด! ถึงกระนั้น แมงกะพรุนก็ลอยล่องในมหาสมุทรโลกมานานกว่าห้าร้อยล้านปีแล้ว',
      dangerous: false,
      dangerNote: '',
      tags: ['แมงกะพรุนพระจันทร์', 'แมงกะพรุน', 'พระจันทร์', 'jellyfish', 'moon jelly']
    },
    {
      id: 'box-jellyfish',
      name: 'แมงกะพรุนกล่อง',
      scientific: 'Chironex fleckeri',
      emoji: '🪸',
      habitat: 'น่านน้ำชายฝั่งเขตร้อนของอินโด-แปซิฟิก โดยเฉพาะทางตอนเหนือของออสเตรเลียและเอเชียตะวันออกเฉียงใต้',
      diet: 'ปลาขนาดเล็ก กุ้ง และสัตว์มีเปลือกขนาดเล็กที่จับได้ด้วยหนวดยาวที่มีพิษร้ายแรง',
      funFact: 'ไม่เหมือนแมงกะพรุนทั่วไปที่ลอยไปตามกระแสน้ำ แมงกะพรุนกล่องมีดวงตาถึงยี่สิบสี่ดวง และสามารถว่ายน้ำได้อย่างคล่องแคล่วเพื่อหลบสิ่งกีดขวาง',
      dangerous: true,
      dangerNote: '⚠️ มีพิษร้ายแรงถึงชีวิต แมงกะพรุนกล่องเป็นหนึ่งในสิ่งมีชีวิตที่มีพิษร้ายแรงที่สุดในโลก พิษของมันทำให้หัวใจล้มเหลวและเสียชีวิตได้ในเวลาไม่กี่นาที หากถูกพิษให้รีบปฐมพยาบาลด้วยน้ำส้มสายชูและนำส่งโรงพยาบาลทันที',
      tags: ['แมงกะพรุนกล่อง', 'แมงกะพรุน', 'กล่อง', 'พิษร้ายแรง', 'box jellyfish']
    },
    {
      id: 'giant-pacific-octopus',
      name: 'หมึกยักษ์แปซิฟิก',
      scientific: 'Enteroctopus dofleini',
      emoji: '🐙',
      habitat: 'น่านน้ำเย็นจัดและมีออกซิเจนสูงในมหาสมุทรแปซิฟิกตอนเหนือ ซ่อนตัวตามโขดหินและถ้ำ',
      diet: 'ปู กุ้ง หอยนางรม หอยแครง และปลาขนาดเล็ก โดยใช้จะงอยปากที่แข็งแกร่งเจาะเปลือก',
      funFact: 'พวกมันมีหัวใจสามดวง เลือดสีน้ำเงิน และสมองเก้าส่วน! มีสมองส่วนกลางคอยควบคุมร่างกาย และมีสมองย่อยในหนวดแต่ละเส้นทำให้เคลื่อนไหวได้อย่างอิสระ',
      dangerous: false,
      dangerNote: '',
      tags: ['หมึกยักษ์แปซิฟิก', 'หมึกยักษ์', 'หมึก', 'แปซิฟิก', 'octopus']
    },
    {
      id: 'blue-ringed-octopus',
      name: 'หมึกวงน้ำเงิน',
      scientific: 'Hapalochlaena lunulata',
      emoji: '🐙',
      habitat: 'แนวปะการังน้ำตื้น แอ่งน้ำทะเล และพื้นทรายของมหาสมุทรแปซิฟิกตะวันตกและมหาสมุทรอินเดีย',
      diet: 'ปูขนาดเล็ก กุ้งเสฉวน กุ้ง และปลาขนาดเล็ก',
      funFact: 'เมื่อถูกคุกคาม ผิวของมันจะปรากฏวงกลมสีน้ำเงินเรืองแสงเข้มขึ้นทันที พวกมันมีพิษเตโตรโดท็อกซินซึ่งร้ายแรงกว่าไซยาไนด์ถึงหนึ่งพันเท่า และไม่มีเซรุ่มแก้พิษ',
      dangerous: true,
      dangerNote: '⚠️ พิษร้ายแรงถึงชีวิต รอยกัดของหมึกวงน้ำเงินไม่มีความเจ็บปวดแต่จะทำให้เป็นอัมพาตและระบบหายใจล้มเหลว ห้ามจับต้องหรือเข้าใกล้เด็ดขาด',
      tags: ['หมึกวงน้ำเงิน', 'หมึกบลูริง', 'บลูริง', 'หมึกสายวงน้ำเงิน', 'blue ringed octopus']
    },
    {
      id: 'seahorse',
      name: 'ม้าน้ำ',
      scientific: 'Hippocampus kuda',
      emoji: '🌊',
      habitat: 'น้ำตื้นเขตร้อนและอบอุ่นที่เงียบสงบ เกาะตามหญ้าทะเล ปะการัง และป่าชายเลน',
      diet: 'แพลงก์ตอนสัตว์ขนาดเล็กและตัวอ่อนของปลา โดยดูดเหยื่อผ่านปากที่เป็นท่ออย่างรวดเร็ว',
      funFact: 'ม้าน้ำเพศผู้เป็นผู้ตั้งครรภ์และออกลูก! ตัวเมียจะวางไข่ในถุงหน้าท้องของตัวผู้ จากนั้นตัวผู้จะปฏิสนธิ เลี้ยงดูอุ้มท้อง และคลอดลูกออกมา',
      dangerous: false,
      dangerNote: '',
      tags: ['ม้าน้ำ', 'ม้า', 'น้ำ', 'seahorse']
    },
    {
      id: 'manta-ray',
      name: 'ปลากระเบนราหู',
      scientific: 'Mobula birostris',
      emoji: '🌊',
      habitat: 'มหาสมุทรเปิดในเขตร้อนและกึ่งเขตร้อน มักเข้ามาบริเวณแนวปะการังชายฝั่งเพื่อให้ปลาเล็กช่วยทำความสะอาดผิว',
      diet: 'กรองกินสิ่งมีชีวิตขนาดเล็ก เช่น แพลงก์ตอน คริล และปลาตัวเล็กๆ',
      funFact: 'กระเบนราหูมีสัดส่วนสมองต่อขนาดร่างกายที่ใหญ่ที่สุดในบรรดาปลาทั้งหมด! พวกมันแสดงพฤติกรรมที่ซับซ้อน มีความจำดีเยี่ยม และจำตัวเองในกระจกได้',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลากระเบนราหู', 'กระเบนราหู', 'ราหู', 'แมนตา', 'manta ray']
    },
    {
      id: 'lionfish',
      name: 'ปลาสิงโต',
      scientific: 'Pterois volitans',
      emoji: '🦁',
      habitat: 'แนวปะการังน้ำอุ่นในอินโด-แปซิฟิก แต่ปัจจุบันกลายเป็นชนิดพันธุ์ต่างถิ่นที่รุกรานอย่างหนักในทะเลแคริบเบียนและชายฝั่งสหรัฐฯ',
      diet: 'นักล่าผู้ตะกละกินปลาขนาดเล็กและสัตว์ไม่มีกระดูกสันหลัง โดยฮุบเหยื่อเข้าไปทั้งตัว',
      funFact: 'พวกมันขยายพันธุ์ได้อย่างน่าทึ่ง! ปลาสิงโตตัวเมียหนึ่งตัวสามารถวางไข่ได้ถึงสองล้านฟองในแต่ละปี และพวกมันไม่มีผู้ล่าตามธรรมชาติในแถบมหาสมุทรแอตแลนติกเลย',
      dangerous: true,
      dangerNote: '⚠️ ครีบมีพิษร้ายแรง หนามรอบตัวของปลาสิงโตมีพิษที่ทำให้เจ็บปวดอย่างรุนแรง บวมแดง และคลื่นไส้ ปฐมพยาบาลโดยแช่น้ำอุ่นและรีบไปพบแพทย์',
      tags: ['ปลาสิงโต', 'สิงโต', 'ปลาพิษ', 'lionfish']
    },
    {
      id: 'stonefish',
      name: 'ปลาหิน',
      scientific: 'Synanceia verrucosa',
      emoji: '🪨',
      habitat: 'บริเวณน้ำตื้นชายฝั่ง แนวปะการัง และพื้นทรายปนหินของมหาสมุทรอินโด-แปซิฟิก',
      diet: 'นักล่าซุ่มโจมตี รอให้ปลาเล็กและกุ้งว่ายผ่านมา แล้วฮุบกินด้วยความเร็วระดับมิลลิวินาที',
      funFact: 'มันเป็นปลาที่มีพิษร้ายแรงที่สุดในโลก! ผิวตะปุ่มตะป่ำและมีตะไคร่น้ำเกาะทำให้ตัวมันดูเหมือนก้อนหินอย่างแนบเนียนเพื่อพรางตัวจากผู้ล่าและคนเดินชายหาด',
      dangerous: true,
      dangerNote: '⚠️ พิษร้ายแรงและพรางตัวเก่ง หนามบนหลังสิบสามชิ้นปล่อยพิษที่เจ็บปวดแสนสาหัสและอาจเป็นอันตรายถึงชีวิต ควรสวมรองเท้าลุยน้ำที่มีพื้นหนาเสมอเมื่อเดินในน้ำตื้นแถบแนวปะการัง',
      tags: ['ปลาหิน', 'หิน', 'ปลาพิษที่สุด', 'stonefish']
    },
    {
      id: 'mandarin-fish',
      name: 'ปลาแมนดาริน',
      scientific: 'Synchiropus splendidus',
      emoji: '🐠',
      habitat: 'ลากูนน้ำตื้นที่มีสิ่งกำบังและแนวปะการังชายฝั่งในมหาสมุทรแปซิฟิกตะวันตก',
      diet: 'โคพีพอดขนาดเล็ก แอมฟิพอด หนอนทะเล และสัตว์ไม่มีกระดูกสันหลังขนาดเล็กตามซอกปะการัง',
      funFact: 'พวกมันสร้างเม็ดสีสีน้ำเงินได้เอง! สัตว์สีน้ำเงินส่วนใหญ่ในธรรมชาติจะใช้โครงสร้างผิวสะท้อนแสงทำให้เห็นเป็นสีน้ำเงิน แต่ปลาแมนดารินมีเซลล์เม็ดสีสีน้ำเงินแท้ๆ ซึ่งพบได้ยากมากในสัตว์มีกระดูกสันหลัง',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาแมนดาริน', 'แมนดาริน', 'ปลา dragonet', 'mandarin fish']
    },
    {
      id: 'moorish-idol',
      name: 'ปลาโนรีเทวรูป',
      scientific: 'Zanclus cornutus',
      emoji: '🐟',
      habitat: 'แนวปะการังเขตร้อนทั่วทั้งมหาสมุทรอินโด-แปซิฟิก มักว่ายน้ำรวมกันเป็นฝูงขนาดเล็ก',
      diet: 'กินทั้งพืชและสัตว์ โดยกินฟองน้ำทะเลเป็นหลัก รวมถึงปะการัง และสาหร่าย',
      funFact: 'พวกมันเลี้ยงยากมากในตู้ปลา! มักจะปฏิเสธอาหารเมื่ออยู่ในตู้เลี้ยงและหิวตายในที่สุด จนได้ชื่อว่าเป็น "ปลาปราบเซียนสำหรับตู้น้ำเค็ม"',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาโนรีเทวรูป', 'โนรี', 'เทวรูป', 'กิล', 'gill', 'moorish idol']
    },
    {
      id: 'emperor-angelfish',
      name: 'ปลาสินสมุทรจักรพรรดิ',
      scientific: 'Pomacanthus imperator',
      emoji: '👑',
      habitat: 'ลาดปะการังน้ำลึก ลากูน และช่องน้ำผ่านในมหาสมุทรอินโด-แปซิฟิก',
      diet: 'กินฟองน้ำทะเลและสาหร่ายเป็นหลัก',
      funFact: 'พวกมันเปลี่ยนลวดลายและสีสันอย่างสิ้นเชิงเมื่อโตขึ้น! วัยอ่อนจะมีตัวสีน้ำเงินเข้มพร้อมลายวงกลมสีขาวและฟ้าอ่อน ส่วนตัวเต็มวัยจะเปลี่ยนเป็นริ้วสีเหลืองและน้ำเงินพาดขวาง',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาสินสมุทรจักรพรรดิ', 'สินสมุทร', 'จักรพรรดิ', 'emperor angelfish']
    },
    {
      id: 'leafy-sea-dragon',
      name: 'มังกรทะเลใบไม้',
      scientific: 'Phycodurus eques',
      emoji: '🌿',
      habitat: 'น่านน้ำเย็นทางตอนใต้และตะวันตกของออสเตรเลีย อาศัยตามป่าสาหร่ายเคลป์และแหล่งหญ้าทะเล',
      diet: 'กุ้งไมซิดขนาดเล็ก แพลงก์ตอน และตัวอ่อนปลา โดยใช้ปากท่อดูดเหยื่อทั้งตัว',
      funFact: 'ระยางรูปใบไม้มีไว้เพื่อพรางตัวเท่านั้น ไม่ได้ใช้ในการว่ายน้ำเลย! พวกมันเคลื่อนที่โดยใช้ครีบใสขนาดเล็กที่โบกพัดอย่างรวดเร็วสิบครั้งต่อวินาทีจนมองแทบไม่ทัน',
      dangerous: false,
      dangerNote: '',
      tags: ['มังกรทะเลใบไม้', 'มังกรทะเล', 'ใบไม้', 'leafy sea dragon']
    },
    {
      id: 'beluga-whale',
      name: 'วาฬเบลูก้า',
      scientific: 'Delphinapterus leucas',
      emoji: '🐋',
      habitat: 'น่านน้ำชายฝั่งทะเลอาร์กติกและกึ่งอาร์กติก ปากแม่น้ำ และช่องแคบน้ำลึก',
      diet: 'ปลา หมึกยักษ์ หมึกกล้วย ปู กุ้ง และหนอนทะเล',
      funFact: 'พวกมันคือ "นกคานารีแห่งท้องทะเล"! เบลูก้ามีเสียงร้องที่หลากหลายมาก สามารถส่งเสียงคลิก เสียงหวีด และเสียงดนตรีเพื่อสื่อสารท่ามกลางผืนน้ำที่หนาวเย็น',
      dangerous: false,
      dangerNote: '',
      tags: ['วาฬเบลูก้า', 'เบลูก้า', 'วาฬขาว', 'beluga whale']
    },
    {
      id: 'bottlenose-dolphin',
      name: 'โลมาปากขวด',
      scientific: 'Tursiops truncatus',
      emoji: '🐬',
      habitat: 'มหาสมุทรเขตอบอุ่นและเขตร้อนทั่วโลก ตั้งแต่อ่าวตื้นเขินไปจนถึงทะเลเปิด',
      diet: 'กินปลา ปลาหมึก และสัตว์มีเปลือก มักล่าอาหารร่วมกันเป็นกลุ่มหรือฝูง',
      funFact: 'พวกมันหลับตาข้างเดียวขณะนอนหลับ! เพื่อป้องกันการจมน้ำและระวังภัยจากฉลาม สมองซีกหนึ่งของโลมาจะหลับในขณะที่อีกซีกหนึ่งยังคงตื่นตัวอยู่ตลอดเวลา',
      dangerous: false,
      dangerNote: '',
      tags: ['โลมาปากขวด', 'โลมา', 'ปากขวด', 'ฟลิปเปอร์', 'bottlenose dolphin']
    },
    {
      id: 'humpback-whale',
      name: 'วาฬหลังค่อม',
      scientific: 'Megaptera novaeangliae',
      emoji: '🐋',
      habitat: 'มหาสมุทรหลักๆ ทั่วโลก โดยจะอพยพจากแหล่งหากินที่หนาวเย็นแถบขั้วโลกไปยังแหล่งผสมพันธุ์ในเขตร้อน',
      diet: 'คริล แพลงก์ตอนสัตว์ และปลาฝูงขนาดเล็ก',
      funFact: 'เพลงของพวกมันสามารถเดินทางผ่านน้ำได้ไกลถึงหนึ่งหมื่นไมล์! วาฬหลังค่อมแต่ละกลุ่มจะมี "เพลงฮิต" ประจำถิ่นที่ร้องร่วมกันและค่อยๆ เปลี่ยนแปลงไปในแต่ละปี',
      dangerous: false,
      dangerNote: '',
      tags: ['วาฬหลังค่อม', 'หลังค่อม', 'วาฬ', 'humpback whale']
    },
    {
      id: 'coral',
      name: 'ปะการัง',
      scientific: 'Anthozoa',
      emoji: '🪸',
      habitat: 'น้ำตื้นที่อุ่นและใสสะอาด (สำหรับปะการังสร้างแนวปะการัง) หรือในน้ำลึกที่เย็นจัด (ปะการังน้ำลึก)',
      diet: 'ได้รับสารอาหารส่วนใหญ่จากสาหร่ายเซลล์เดียว (ซูแซนเทลลี) ที่อยู่ร่วมกัน และดักจับแพลงก์ตอนขนาดเล็กด้วยหนวด',
      funFact: 'แม้แนวปะการังจะครอบคลุมพื้นที่น้อยกว่าร้อยละหนึ่งของพื้นมหาสมุทร แต่พวกมันกลับเป็นที่อยู่อาศัยของสิ่งมีชีวิตทางทะเลถึงหนึ่งในสี่ เปรียบเสมือน "ป่าฝนแห่งท้องทะเล"',
      dangerous: false,
      dangerNote: '',
      tags: ['ปะการัง', 'แนวปะการัง', 'ปะการังโขด', 'coral']
    },
    {
      id: 'sea-anemone',
      name: 'ดอกไม้ทะเล',
      scientific: 'Actiniaria',
      emoji: '🪸',
      habitat: 'ยึดเกาะกับโขดหิน ปะการัง หรือเปลือกหอยในมหาสมุทรทั่วโลก ตั้งแต่แอ่งน้ำขึ้นลงไปจนถึงก้นทะเลลึก',
      diet: 'กินเนื้อสัตว์ โดยทำให้ปลา กุ้ง และแพลงก์ตอนเป็นอัมพาตด้วยเข็มพิษบนหนวดของมัน',
      funFact: 'พวกมันแทบจะไม่มีอายุขัยขีดจำกัด! ดอกไม้ทะเลไม่แสดงสัญญาณของความชรา บางตัวสามารถมีอายุได้ยาวนานกว่าแปดสิบปี หรือขยายพันธุ์โดยการแบ่งตัวออกเป็นสองซีก',
      dangerous: false,
      dangerNote: '',
      tags: ['ดอกไม้ทะเล', 'บ้านปลาการ์ตูน', 'sea anemone']
    },
    {
      id: 'pufferfish',
      name: 'ปลาปักเป้า',
      scientific: 'Tetraodontidae',
      emoji: '🐡',
      habitat: 'น่านน้ำชายฝั่งทะเลเขตร้อนและกึ่งเขตร้อน แนวปะการัง และปากแม่น้ำน้ำกร่อย',
      diet: 'สาหร่าย หอย ปู เม่นทะเล และสัตว์มีเปลือกที่ถูกบดขยี้ด้วยปากคล้ายจะงอยปากที่แข็งแรง',
      funFact: 'พวกมันป้องกันตัวโดยการสูดน้ำพองตัวขึ้นจนมีหนามแหลมรอบตัว แต่อาวุธที่แท้จริงคือพิษเตโตรโดท็อกซินที่อวัยวะภายใน ซึ่งร้ายแรงกว่าไซยาไนด์ถึงหนึ่งพันสองร้อยเท่า',
      dangerous: true,
      dangerNote: '⚠️ พิษร้ายแรงถึงชีวิต ปลาปักเป้ามีพิษร้ายแรงในร่างกาย ห้ามรับประทานปลาปักเป้าเด็ดขาด ยกเว้นการปรุงโดยเชฟที่ได้รับใบอนุญาตเฉพาะทางฟุกุเท่านั้น',
      tags: ['ปลาปักเป้า', 'ปักเป้า', 'ปลาพองตัว', 'ฟุกุ', 'pufferfish']
    },
    {
      id: 'anglerfish',
      name: 'ปลาแองก์เลอร์',
      scientific: 'Lophiiformes',
      emoji: '🎣',
      habitat: 'เขตน้ำลึกที่มืดสนิทและเย็นจัด (Midnight Zone) หลายพันฟุตใต้ผิวทะเล',
      diet: 'ปลาทะเลน้ำลึก หมึก และสัตว์มีเปลือกที่หลงมากับแสงไฟล่อเหยื่อของมัน',
      funFact: 'ตัวผู้มีพฤติกรรมเกาะติดเหมือนปรสิตตลอดชีวิต! ปลาตัวผู้ที่มีขนาดเล็กกว่ามากจะกัดและหลอมรวมผิวหนัง เส้นเลือด และอวัยวะเข้ากับตัวเมียจนกลายเป็นแหล่งผลิตสเปิร์มถาวร',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาแองก์เลอร์', 'แองก์เลอร์', 'ปลาตกเบ็ด', 'ทะเลลึก', 'anglerfish']
    },
    {
      id: 'narwhal',
      name: 'วาฬนาร์วาล',
      scientific: 'Monodon monoceros',
      emoji: '🦄',
      habitat: 'ผืนน้ำเย็นจัดในแถบอาร์กติก รอบรัสเซีย แคนาดา และกรีนแลนด์ มักว่ายตามร่องน้ำแข็ง',
      diet: 'ปลาคอดอาร์กติก ปลาตาเดียว ปลาซีกเดียว หมึก และกุ้งน้ำลึก',
      funFact: 'งาที่ยาวและบิดเป็นเกลียวของนาร์วาลแท้จริงแล้วคือฟันซี่ซ้ายบน! มันมีเส้นประสาทถึงสิบล้านเส้น ใช้ในการตรวจจับอุณหภูมิ ความดัน และความเค็มของน้ำทะเล',
      dangerous: false,
      dangerNote: '',
      tags: ['วาฬนาร์วาล', 'นาร์วาล', 'ยูนิคอร์นแห่งท้องทะเล', 'narwhal']
    },
    {
      id: 'orca',
      name: 'วาฬเพชฌฆาต (ออก้า)',
      scientific: 'Orcinus orca',
      emoji: '🖤',
      habitat: 'มหาสมุทรทั่วโลก ตั้งแต่น่านน้ำขั้วโลกที่หนาวเย็นไปจนถึงชายฝั่งเขตร้อน',
      diet: 'ผู้ล่าอันดับสูงสุด ล่าปลา ปลาหมึก แมวน้ำ สิงโตทะเล ฉลาม และวาฬบาลีนขนาดใหญ่เป็นฝูง',
      funFact: 'พวกมันมีวัฒนธรรมและภาษาเฉพาะกลุ่ม! ฝูงออก้าในแต่ละพื้นที่จะส่งเสียงสื่อสารด้วยสำเนียงที่แตกต่างกัน และส่งต่อวิธีการล่าเหยื่อเฉพาะตัวไปสู่ลูกหลานจากรุ่นสู่รุ่น',
      dangerous: false,
      dangerNote: '',
      tags: ['วาฬเพชฌฆาต', 'เพชฌฆาต', 'ออก้า', 'orca']
    },
    {
      id: 'starfish',
      name: 'ปลาดาว (ดาวทะเล)',
      scientific: 'Asteroidea',
      emoji: '⭐',
      habitat: 'เกาะอยู่ตามแนวปะการัง แหล่งหญ้าทะเล หรือพื้นทรายใต้ท้องทะเลทั่วโลก',
      diet: 'หอยสองฝา หอยแมลงภู่ หอยนางรม โดยขับกระเพาะอาหารออกมานอกร่างกายเพื่อย่อยเหยื่อ',
      funFact: 'พวกมันเป็นจ้าวแห่งการงอกใหม่! ปลาดาวสามารถงอกแขนที่ขาดไปใหม่ได้ และปลาดาวบางชนิดสามารถงอกร่างกายใหม่ทั้งหมดขึ้นมาจากแขนที่ขาดเพียงข้างเดียว',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาดาว', 'ดาวทะเล', 'ดาว', 'starfish']
    },
    {
      id: 'nautilus',
      name: 'หอยงวงช้าง',
      scientific: 'Nautilus pompilius',
      emoji: '🐚',
      habitat: 'ลาดแนวปะการังน้ำลึกในมหาสมุทรแปซิฟิกตะวันตก โดยจะว่ายขึ้นมาหาอาหารในน้ำตื้นตอนกลางคืน',
      diet: 'ปู กุ้ง ซากสัตว์น้ำ และปลาขนาดเล็กตามหน้าดิน',
      funFact: 'พวกมันคือฟอสซิลที่มีชีวิต! หอยงวงช้างล่องลอยในมหาสมุทรมานานกว่าห้าร้อยล้านปีโดยไม่มีการเปลี่ยนแปลงรูปร่างเลย ซึ่งเกิดขึ้นก่อนยุคไดโนเสาร์ถึงสองร้อยหกสิบห้าล้านปี',
      dangerous: false,
      dangerNote: '',
      tags: ['หอยงวงช้าง', 'ฟอสซิลมีชีวิต', 'nautilus']
    },
    {
      id: 'clown-triggerfish',
      name: 'ปลาวัวตัวตลก',
      scientific: 'Balistoides conspicillum',
      emoji: '🐟',
      habitat: 'ลาดแนวปะการังด้านนอกและหน้าผาชันใต้ทะเลลึกในแถบอินโด-แปซิฟิก',
      diet: 'เม่นทะเล ปู สัตว์มีเปลือก และปลิงทะเล โดยใช้ฟันที่แข็งแรงบดเคี้ยว',
      funFact: 'พวกมันหวงอาณาเขตมากในช่วงวางไข่! ปลาวัวตัวตลกจะพุ่งเข้ากัดและโจมตีนักดำน้ำที่ว่ายผ่านเหนือรังรูปกรวยของพวกมันโดยไม่มีความเกรงกลัว',
      dangerous: false,
      dangerNote: '',
      tags: ['ปลาวัวตัวตลก', 'ปลาวัว', 'ตัวตลก', 'clown triggerfish']
    }
  ];

  // ─── General Topics Database (Translated to Thai) ───
  const GENERAL_TOPICS = [
    {
      id: 'coral-reefs',
      title: 'แนวปะการัง',
      emoji: '🪸',
      content: 'แนวปะการังคือระบบนิเวศที่มีความสำคัญอย่างยิ่ง สร้างขึ้นโดยอาณาจักรของตัวอ่อนปะการังขนาดเล็ก เปรียบเสมือนป่าฝนแห่งท้องทะเล เป็นที่หลบภัย แหล่งอาหาร และแหล่งอนุบาลตัวอ่อนของสัตว์ทะเลถึงร้อยละยี่สิบห้า แม้จะครอบคลุมพื้นที่ใต้ทะเลไม่ถึงร้อยละหนึ่งก็ตาม แนวปะการังยังช่วยลดแรงปะทะของคลื่นลมพายุชายฝั่งอีกด้วย',
      tags: ['แนวปะการัง', 'ปะการัง', 'ป่าฝนทะเล', 'coral reefs', 'coral reef']
    },
    {
      id: 'deep-sea',
      title: 'ทะเลลึกและเขตอเวจี',
      emoji: '🌊',
      content: 'ทะเลลึกเริ่มต้นที่ระดับความลึกสองร้อยเมตรลงไปซึ่งแสงแดดส่องไปไม่ถึง ในเขตมืดมิดและเขตอเวจี อุณหภูมิของน้ำจะเกือบเยือกแข็งและมีความกดอากาศมหาศาล สิ่งมีชีวิตที่นี่เอาตัวรอดด้วยการเรืองแสงในตัวเอง (bioluminescence) อัตราเผาผลาญที่ต่ำ และร่างกายที่ออกแบบมาพิเศษเพื่อทนต่อแรงกดทับ',
      tags: ['ทะเลลึก', 'อเวจี', 'หุบเหวใต้ทะเล', 'deep sea']
    },
    {
      id: 'conservation',
      title: 'การอนุรักษ์ทะเลและมลพิษ',
      emoji: '🌊',
      content: 'มหาสมุทรกำลังเผชิญหน้ากับวิกฤตร้ายแรงจากขยะพลาสติก การทำประมงเกินขนาด การทำลายถิ่นที่อยู่ และอุณหภูมิของน้ำที่สูงขึ้น การอนุรักษ์ทะเลมุ่งเน้นไปที่การจัดตั้งพื้นที่คุ้มครองทางทะเล การลดขยะพลาสติกแบบใช้ครั้งเดียวทิ้ง และการฟื้นฟูแนวปะการังที่เสื่อมโทรม',
      tags: ['การอนุรักษ์ทะเล', 'อนุรักษ์', 'มลพิษ', 'ขยะพลาสติก', 'ประมงเกินขนาด', 'save oceans']
    },
    {
      id: 'aquarium-care',
      title: 'การดูแลตู้ปลา',
      emoji: '🧼',
      content: 'การเลี้ยงปลาทะเลให้ประสบความสำเร็จขึ้นอยู่กับการรักษาระบบนิเวศให้คงที่ ปัจจัยหลักคือระบบกรองชีวภาพ (วัฏจักรไนโตรเจน) การควบคุมอุณหภูมิน้ำ ค่าความเป็นกรดด่าง การเปลี่ยนถ่ายน้ำเป็นประจำ และการไม่ให้อาหารมากเกินไป การศึกษาความเข้ากันได้ของแต่ละสายพันธุ์ก็สำคัญมากสำหรับความสงบสุขในตู้ปลา',
      tags: ['การดูแลตู้ปลา', 'ตู้ปลา', 'เลี้ยงปลา', 'aquarium care']
    },
    {
      id: 'marine-biology',
      title: 'ชีววิทยาทางทะเล',
      emoji: '🔬',
      content: 'ชีววิทยาทางทะเลคือการศึกษาเชิงวิทยาศาสตร์เกี่ยวกับสิ่งมีชีวิตในทะเล พฤติกรรม และปฏิสัมพันธ์ของพวกมันกับสิ่งแวดล้อม นักชีววิทยาทางทะเลศึกษาตั้งแต่แพลงก์ตอนขนาดจิ๋วไปจนถึงวาฬสีน้ำเงินยักษ์ การวิจัยนี้ช่วยให้เราเข้าใจกลไกของธรรมชาติและช่วยปกป้องความอุดมสมบูรณ์ของโลกน้ำ',
      tags: ['ชีววิทยาทางทะเล', 'นักชีววิทยาทางทะเล', 'วิทยาศาสตร์ทะเล', 'marine biology']
    },
    {
      id: 'bioluminescence',
      title: 'การเรืองแสงของสิ่งมีชีวิต',
      emoji: '💡',
      content: 'การเรืองแสงในสิ่งมีชีวิตคือการผลิตและเปล่งแสงออกมาจากปฏิกิริยาเคมีภายในร่างกายของสิ่งมีชีวิต เช่น ลูซิเฟอรินและลูซิเฟอเรส ในทะเลลึกที่มืดมิด สัตว์น้ำใช้แสงนี้เพื่อล่อเหยื่อ หาคู่ สื่อสาร หรือขับไล่ผู้ล่า พบได้มากในปลาใต้ทะเลลึก แมงกะพรุน และแพลงก์ตอนพืชบางชนิด',
      tags: ['การเรืองแสง', 'เรืองแสง', 'สัตว์เรืองแสง', 'bioluminescence']
    },
    {
      id: 'ocean-zones',
      title: 'เขตความลึกของมหาสมุทร',
      emoji: '📏',
      content: 'มหาสมุทรแบ่งออกเป็นชั้นตามระดับแสงแดด: เขตรับแสงแดด (Sunlight zone, 0-200 เมตร) ที่เกิดการสังเคราะห์แสง; เขตสนธยา (Twilight zone, 200-1000 เมตร) ที่มีแสงสลัว; เขตเที่ยงคืน (Midnight zone, 1000-4000 เมตร) ที่มืดสนิท; และเขตอเวจี (Abyssal zone, 4000 เมตรขึ้นไป) ที่มีความกดดันน้ำสูงมาก',
      tags: ['เขตความลึก', 'ระดับความลึก', 'ชั้นมหาสมุทร', 'ocean zones']
    },
    {
      id: 'migration',
      title: 'การอพยพของสัตว์ทะเล',
      emoji: '🧭',
      content: 'สัตว์ทะเลหลายชนิดเดินทางอพยพไกลหลายพันไมล์ข้ามมหาสมุทรเพื่อหาแหล่งอาหารหรือผสมพันธุ์ วาฬหลังค่อมเดินทางจากขั้วโลกที่หนาวเย็นมายังน่านน้ำเขตร้อน เต่าทะเลเดินทางข้ามมหาสมุทรเพื่อกลับมาวางไข่ยังชายหาดเดิมที่มันฟักออกจากไข่ โดยอาศัยสนามแม่เหล็กโลกและทิศทางกระแสน้ำนำทาง',
      tags: ['การอพยพ', 'อพยพ', 'สัตว์อพยพ', 'migration']
    }
  ];

  // ─── Off-Topic Keywords ───
  const OFF_TOPIC_KEYWORDS = [
    'code', 'programming', 'javascript', 'python', 'html', 'css', 'coding', 'เขียนโค้ด', 'โปรแกรม',
    'math', 'คณิตศาสตร์', 'คำนวณ', 'บวกเลข', 'คูณ', 'หาร',
    'politics', 'การเมือง', 'เลือกตั้ง', 'นายก', 'รัฐบาล',
    'พยากรณ์อากาศ', 'สภาพอากาศ', 'ฝนตกไหม',
    'recipe', 'สูตรอาหาร', 'ทำอาหาร', 'วิธีทำ',
    'movie', 'หนัง', 'ภาพยนตร์', 'ดารา',
    'music', 'เพลง', 'นักร้อง',
    'ผลบอล', 'ฟุตบอล', 'กีฬา',
    'หุ้น', 'crypto', 'bitcoin', 'บิทคอยน์', 'การเงิน',
    'การบ้าน', 'ประวัติศาสตร์', 'สอบ'
  ];

  // ─── Suggestions Pool (Thai) ───
  const SUGGESTION_POOL = [
    'ปลาการ์ตูนคืออะไร?',
    'เล่าเรื่องฉลามให้ฟังหน่อย',
    'แมงกะพรุนกล่องอันตรายไหม?',
    'ปลาอะไรใหญ่ที่สุดในโลก?',
    'หมึกยักษ์เอาตัวรอดอย่างไร?',
    'การเรืองแสงในทะเลคืออะไร?',
    'เต่าตนุอาศัยอยู่ที่ไหน?',
    'เล่าเรื่องแนวปะการังหน่อย',
    'ปลาหินพรางตัวอย่างไร?',
    'วาฬนาร์วาลมีงาไว้ทำไม?',
    'โลมานอนหลับอย่างไร?',
    'วาฬเพชฌฆาตดุร้ายไหม?'
  ];

  // ─── Helper Functions ───

  // Fuzzy Match/Query Scorer
  function findSpecies(query) {
    const cleanQuery = query.toLowerCase().trim();
    let bestMatch = null;
    let maxScore = 0;

    for (const species of SPECIES_DB) {
      let score = 0;

      // Exact name match
      if (cleanQuery === species.name.toLowerCase()) {
        score += 100;
      }
      // Name contained in query
      else if (cleanQuery.includes(species.name.toLowerCase())) {
        score += 50;
      }

      // Scientific name match
      if (cleanQuery.includes(species.scientific.toLowerCase())) {
        score += 40;
      }

      // Check tags
      for (const tag of species.tags) {
        if (cleanQuery.includes(tag.toLowerCase())) {
          score += 30;
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestMatch = species;
      }
    }

    return maxScore >= 25 ? bestMatch : null;
  }

  function findGeneralTopic(query) {
    const cleanQuery = query.toLowerCase().trim();
    let bestMatch = null;
    let maxScore = 0;

    for (const topic of GENERAL_TOPICS) {
      let score = 0;

      // Exact title match
      if (cleanQuery === topic.title.toLowerCase()) {
        score += 100;
      }
      else if (cleanQuery.includes(topic.title.toLowerCase())) {
        score += 50;
      }

      // Check tags
      for (const tag of topic.tags) {
        if (cleanQuery.includes(tag.toLowerCase())) {
          score += 30;
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestMatch = topic;
      }
    }

    return maxScore >= 25 ? bestMatch : null;
  }

  function isOffTopic(query) {
    const cleanQuery = query.toLowerCase().trim();
    return OFF_TOPIC_KEYWORDS.some(keyword => cleanQuery.includes(keyword));
  }

  // Response Template Builders (Thai labels)
  function buildSpeciesResponse(species) {
    let warningHtml = '';
    if (species.dangerous) {
      warningHtml = `
        <div class="safety-warning">
          <span class="warning-icon">⚠️</span>
          <span class="warning-text">${species.dangerNote}</span>
        </div>
      `;
    }

    return `
      <div class="response-section">
        <div class="response-label"><span class="section-emoji">${species.emoji}</span> สายพันธุ์</div>
        <div class="response-text"><span class="species-name">${species.name}</span> <span class="scientific-name">(${species.scientific})</span></div>
      </div>
      <div class="response-section">
        <div class="response-label"><span class="section-emoji">🏠</span> ถิ่นที่อยู่อาศัย</div>
        <div class="response-text">${species.habitat}</div>
      </div>
      <div class="response-section">
        <div class="response-label"><span class="section-emoji">🍽️</span> อาหาร</div>
        <div class="response-text">${species.diet}</div>
      </div>
      <div class="response-section">
        <div class="response-label"><span class="section-emoji">🤯</span> ข้อเท็จจริงน่ารู้</div>
        <div class="response-text fun-fact-text">${species.funFact}</div>
      </div>
      ${warningHtml}
    `;
  }

  function buildGeneralResponse(topic) {
    return `
      <div class="general-response">
        <div class="response-label"><span class="section-emoji">${topic.emoji}</span> ${topic.title}</div>
        <div class="response-text">${topic.content}</div>
      </div>
    `;
  }

  function buildOffTopicResponse() {
    return `
      <div class="off-topic-message">
        ฉันอยากช่วยคุณคุยเรื่องนั้นจัง แต่ในฐานะไกด์ทะเล ฉันตอบได้เฉพาะเรื่องของสัตว์น้ำและระบบนิเวศทางทะเลเท่านั้นครับ 🐠 ลองถามเกี่ยวกับปลา ฉลาม แนวปะการัง หรือวาฬ ดูสิครับ!
      </div>
    `;
  }

  function buildFallbackResponse(query) {
    return `
      <div class="off-topic-message">
        ขออภัยด้วยครับ ฉันยังไม่มีข้อมูลของสิ่งนี้ในสารานุกรมปะการังเลย! 🤔 ลองถามถึงสัตว์ทะเลชนิดอื่น เช่น <strong>ปลาการ์ตูน</strong>, <strong>ฉลามขาว</strong>, <strong>หมึกยักษ์</strong> หรือ <strong>แมงกะพรุน</strong> หรือกดเลือกการ์ดด้านบนได้เลยครับ!
      </div>
    `;
  }

  // ─── Spoken Response Builder (Voice Mode Optimization - Thai) ───
  function buildSpokenResponse(match, type) {
    if (type === 'species') {
      let spoken = `สวัสดีครับ มาพูดถึง ${match.name} กันครับ `;
      spoken += `พวกมันตามธรรมชาติพบได้ใน ${match.habitat} `;
      spoken += `และนี่คือข้อเท็จจริงที่น่ารู้ครับ ${match.funFact}`;
      
      if (match.dangerous) {
        // Strip the alert emojis for TTS
        const cleanWarningText = match.dangerNote.replace(/⚠️| APEX PREDATOR\.| EXTREMELY VENOMOUS\.| VENOMOUS SPINY FISH\.| LETHAL TOXIN\.| EXTREMELY VENOMOUS & CAMOUFLAGED\./g, '');
        spoken += ` ข้อควรระวังคือ ${cleanWarningText}`;
      }
      return spoken;
    }
    else if (type === 'topic') {
      return `มาศึกษาเรื่อง ${match.title} กันครับ ${match.content}`;
    }
    else if (type === 'off-topic') {
      return "ฉันตอบได้เฉพาะเรื่องของสัตว์น้ำและระบบนิเวศทางทะเลเท่านั้นครับ ตอนนี้คุณกำลังมองดูปลาตัวไหนอยู่เหรอครับ?";
    }
    else {
      return "ฉันยังไม่มีข้อมูลเรื่องนี้เลยครับ ลองถามเกี่ยวกับปลาการ์ตูน ฉลาม หรือหมึกยักษ์ดูสิครับ";
    }
  }

  // ─── Speech Synthesis (TTS) ───
  let currentUtterance = null;

  function speakText(text) {
    if (!state.voiceMode) return;
    
    stopSpeaking();

    // Clean HTML tags and formatting before speech
    const cleanText = text
      .replace(/<[^>]*>/g, '')
      .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    currentUtterance = new SpeechSynthesisUtterance(cleanText);
    currentUtterance.lang = 'th-TH'; // Set language to Thai
    
    // Choose Thai voice if available
    const voices = window.speechSynthesis.getVoices();
    const thaiVoice = voices.find(v => v.lang.startsWith('th'));
    if (thaiVoice) {
      currentUtterance.voice = thaiVoice;
    }
    
    currentUtterance.rate = 1.0;
    currentUtterance.pitch = 1.0;
    
    window.speechSynthesis.speak(currentUtterance);
  }

  function stopSpeaking() {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  // ─── Speech Recognition (STT - Thai) ───
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;

  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'th-TH'; // Set input language to Thai
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      state.isListening = true;
      dom.micBtn.classList.add('listening');
      dom.chatInput.placeholder = 'กำลังฟัง... พูดคำถามของคุณได้เลย!';
    };

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      dom.chatInput.value = speechToText;
      handleSend();
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      stopListening();
    };

    recognition.onend = () => {
      stopListening();
    };
  }

  function startListening() {
    if (!recognition) return;
    stopSpeaking();
    try {
      recognition.start();
    } catch (e) {
      console.error(e);
    }
  }

  function stopListening() {
    state.isListening = false;
    if (dom.micBtn) {
      dom.micBtn.classList.remove('listening');
    }
    if (dom.chatInput) {
      dom.chatInput.placeholder = 'ถามคำถามเกี่ยวกับสิ่งมีชีวิตในทะเล...';
    }
    if (recognition) {
      try {
        recognition.stop();
      } catch (e) {}
    }
  }

  // UI Message Appender
  function addMessage(content, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = type === 'bot' ? '🐠' : '👤';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';

    if (type === 'bot') {
      bubbleDiv.innerHTML = content;
    } else {
      bubbleDiv.textContent = content;
    }

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);

    dom.chatMessages.insertBefore(messageDiv, dom.typingIndicator);
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;

    if (type === 'user') {
      state.messageCount++;
      dom.questionsCount.textContent = state.messageCount;
    }
  }

  function showTypingIndicator() {
    state.isTyping = true;
    dom.typingIndicator.classList.remove('hidden');
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
    dom.sendBtn.disabled = true;
  }

  function hideTypingIndicator() {
    state.isTyping = false;
    dom.typingIndicator.classList.add('hidden');
    dom.sendBtn.disabled = dom.chatInput.value.trim() === '';
  }

  // Core Query Router
  function processQuery(query) {
    if (state.isTyping || !query.trim()) return;

    // Interrupt current speaking/recording on new submit
    stopSpeaking();
    stopListening();

    addMessage(query, 'user');
    showTypingIndicator();

    const delay = Math.floor(Math.random() * 600) + 600;

    setTimeout(() => {
      hideTypingIndicator();

      let botResponse = '';
      let spokenResponse = '';

      if (isOffTopic(query)) {
        botResponse = buildOffTopicResponse();
        spokenResponse = buildSpokenResponse(null, 'off-topic');
      } else {
        const speciesMatch = findSpecies(query);
        if (speciesMatch) {
          botResponse = buildSpeciesResponse(speciesMatch);
          spokenResponse = buildSpokenResponse(speciesMatch, 'species');
        } else {
          const topicMatch = findGeneralTopic(query);
          if (topicMatch) {
            botResponse = buildGeneralResponse(topicMatch);
            spokenResponse = buildSpokenResponse(topicMatch, 'topic');
          } else {
            botResponse = buildFallbackResponse(query);
            spokenResponse = buildSpokenResponse(null, 'fallback');
          }
        }
      }

      addMessage(botResponse, 'bot');
      if (state.voiceMode) {
        speakText(spokenResponse);
      }
    }, delay);
  }

  function handleSend() {
    const text = dom.chatInput.value;
    dom.chatInput.value = '';
    dom.sendBtn.disabled = true;
    processQuery(text);
    dom.chatInput.focus();
  }

  // Suggestions Loader (Thai chips)
  function loadSuggestions() {
    dom.suggestions.innerHTML = '';
    const shuffled = [...SUGGESTION_POOL].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);

    selected.forEach(prompt => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'suggestion-chip';
      chip.textContent = prompt;
      chip.addEventListener('click', () => {
        processQuery(prompt);
      });
      dom.suggestions.appendChild(chip);
    });
  }

  // ─── Event Listeners ───
  dom.sendBtn.addEventListener('click', handleSend);

  dom.chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  });

  dom.chatInput.addEventListener('input', () => {
    if (!state.isTyping) {
      dom.sendBtn.disabled = dom.chatInput.value.trim() === '';
    }
  });

  dom.speciesGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.species-card');
    if (card) {
      const speciesName = card.getAttribute('data-species');
      if (speciesName) {
        // Query utilizing the species' Thai name mapping
        const matched = SPECIES_DB.find(s => s.id === speciesName || s.name === speciesName);
        const queryName = matched ? matched.name : speciesName;
        processQuery(`ช่วยเล่าเรื่อง ${queryName} ให้ฟังหน่อย`);
      }
    }
  });

  // Voice Toggle Mode
  dom.voiceToggle.addEventListener('click', () => {
    state.voiceMode = !state.voiceMode;
    if (state.voiceMode) {
      dom.voiceToggle.classList.add('voice-active');
      dom.voiceToggle.querySelector('.btn-text').textContent = 'เสียงไกด์: เปิด';
      speakText("ระบบเสียงไกด์นำเที่ยวเปิดใช้งานแล้วครับ ฉันพร้อมพาทุกท่านไปสำรวจแล้วครับ");
    } else {
      dom.voiceToggle.classList.remove('voice-active');
      dom.voiceToggle.querySelector('.btn-text').textContent = 'เสียงไกด์: ปิด';
      stopSpeaking();
    }
  });

  // Mic Button Listening
  dom.micBtn.addEventListener('click', () => {
    if (state.isListening) {
      stopListening();
    } else {
      startListening();
    }
  });

  // ─── Initialization ───
  function init() {
    // 1. Set species count
    dom.speciesCount.textContent = SPECIES_DB.length;
    
    // 2. Load suggestion chips
    loadSuggestions();

    // 3. Focus input
    dom.chatInput.focus();

    // 4. Set up speech recognition support
    if (!SpeechRecognition) {
      dom.micBtn.style.display = 'none';
    } else {
      dom.micBtn.disabled = false;
    }
  }

  // Pre-load voices on browser ready
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }

  init();

})();
