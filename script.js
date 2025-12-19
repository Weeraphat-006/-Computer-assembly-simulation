// ข้อมูลจำลองอุปกรณ์คอมพิวเตอร์
const components = {
    cpu: [
        { id: 1, name: "Intel Core i5-12400F", socket: "LGA1700", ramType: "DDR4", tdp: 65, price: "5,990", brand: "Intel" },
        { id: 2, name: "Intel Core i7-12700K", socket: "LGA1700", ramType: "DDR5", tdp: 125, price: "12,990", brand: "Intel" },
        { id: 3, name: "AMD Ryzen 5 5600X", socket: "AM4", ramType: "DDR4", tdp: 65, price: "6,990", brand: "AMD" },
        { id: 4, name: "AMD Ryzen 7 7700X", socket: "AM5", ramType: "DDR5", tdp: 105, price: "13,990", brand: "AMD" }
    ],
    mainboard: [
        { id: 1, name: "ASUS PRIME B660M-A", socket: "LGA1700", ramType: "DDR4", ramSlots: 4, price: "4,290", brand: "ASUS" },
        { id: 2, name: "Gigabyte Z790 AORUS ELITE", socket: "LGA1700", ramType: "DDR5", ramSlots: 4, price: "11,990", brand: "Gigabyte" },
        { id: 3, name: "MSI B550 TOMAHAWK", socket: "AM4", ramType: "DDR4", ramSlots: 4, price: "5,490", brand: "MSI" },
        { id: 4, name: "ASUS ROG STRIX B650-A", socket: "AM5", ramType: "DDR5", ramSlots: 4, price: "9,990", brand: "ASUS" }
    ],
    ram: [
        { id: 1, name: "Corsair Vengeance LPX 16GB", type: "DDR4", speed: "3200MHz", capacity: 16, price: "1,390", brand: "Corsair" },
        { id: 2, name: "G.Skill Trident Z5 32GB", type: "DDR5", speed: "6000MHz", capacity: 32, price: "5,490", brand: "G.Skill" },
        { id: 3, name: "Kingston Fury Beast 16GB", type: "DDR4", speed: "3600MHz", capacity: 16, price: "1,590", brand: "Kingston" },
        { id: 4, name: "Team Group T-Force Delta 32GB", type: "DDR5", speed: "5600MHz", capacity: 32, price: "4,990", brand: "Team Group" }
    ],
    gpu: [
        { id: 1, name: "NVIDIA GeForce RTX 3060", vram: "12GB", powerReq: 170, price: "12,990", brand: "NVIDIA" },
        { id: 2, name: "NVIDIA GeForce RTX 4070", vram: "12GB", powerReq: 200, price: "22,990", brand: "NVIDIA" },
        { id: 3, name: "AMD Radeon RX 6600 XT", vram: "8GB", powerReq: 160, price: "11,990", brand: "AMD" },
        { id: 4, name: "AMD Radeon RX 7700 XT", vram: "12GB", powerReq: 245, price: "19,990", brand: "AMD" }
    ],
    psu: [
        { id: 1, name: "Corsair CV650 650W", wattage: 650, efficiency: "80+ Bronze", price: "2,290", brand: "Corsair" },
        { id: 2, name: "Seasonic Focus GX-750 750W", wattage: 750, efficiency: "80+ Gold", price: "4,590", brand: "Seasonic" },
        { id: 3, name: "Cooler Master MWE 550W", wattage: 550, efficiency: "80+ Bronze", price: "1,890", brand: "Cooler Master" },
        { id: 4, name: "Thermaltake Toughpower GF1 850W", wattage: 850, efficiency: "80+ Gold", price: "5,490", brand: "Thermaltake" }
    ]
};

// ตัวแปรเก็บอุปกรณ์ที่ผู้ใช้เลือก
let selectedComponents = {
    cpu: null,
    mainboard: null,
    ram: null,
    gpu: null,
    psu: null
};

// ฟังก์ชันเริ่มต้น - โหลดเมื่อหน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// ฟังก์ชันเริ่มต้นแอปพลิเคชัน
function initializeApp() {
    // สร้างตัวเลือกอุปกรณ์ทั้งหมด
    createComponentOptions('cpu', components.cpu);
    createComponentOptions('mainboard', components.mainboard);
    createComponentOptions('ram', components.ram);
    createComponentOptions('gpu', components.gpu);
    createComponentOptions('psu', components.psu);
    
    // เพิ่ม Event Listeners สำหรับปุ่มต่างๆ
    document.getElementById('check-compatibility').addEventListener('click', checkCompatibility);
    document.getElementById('reset-selection').addEventListener('click', resetSelection);
    
    console.log('แอปพลิเคชันจำลองการประกอบคอมพิวเตอร์พร้อมใช้งานแล้ว!');
}

// ฟังก์ชันสร้างตัวเลือกอุปกรณ์ในหน้าเว็บ
function createComponentOptions(componentType, componentList) {
    const container = document.getElementById(`${componentType}-options`);
    
    // ล้างเนื้อหาเก่าที่อาจมีอยู่
    container.innerHTML = '';
    
    // สร้างการ์ดสำหรับแต่ละอุปกรณ์
    componentList.forEach(component => {
        const card = document.createElement('div');
        card.className = 'component-card';
        card.dataset.id = component.id;
        card.dataset.type = componentType;
        
        // กำหนดเนื้อหาของการ์ดตามประเภทของอุปกรณ์
        let specs = '';
        if (componentType === 'cpu') {
            specs = `ซ็อกเก็ต: ${component.socket} | ประเภท RAM: ${component.ramType} | TDP: ${component.tdp}W`;
        } else if (componentType === 'mainboard') {
            specs = `ซ็อกเก็ต: ${component.socket} | ประเภท RAM: ${component.ramType} | ช่อง RAM: ${component.ramSlots}`;
        } else if (componentType === 'ram') {
            specs = `ประเภท: ${component.type} | ความเร็ว: ${component.speed} | ความจุ: ${component.capacity}GB`;
        } else if (componentType === 'gpu') {
            specs = `VRAM: ${component.vram} | พลังงานที่ใช้: ${component.powerReq}W`;
        } else if (componentType === 'psu') {
            specs = `กำลังไฟ: ${component.wattage}W | ประสิทธิภาพ: ${component.efficiency}`;
        }
        
        card.innerHTML = `
            <h4>${component.name}</h4>
            <p><i class="fas fa-tag"></i> ยี่ห้อ: ${component.brand}</p>
            <p class="specs"><i class="fas fa-info-circle"></i> ${specs}</p>
            <p class="price"><i class="fas fa-money-bill-wave"></i> ราคา: ${component.price} บาท</p>
            <div class="select-indicator">คลิกเพื่อเลือก</div>
        `;
        
        // เพิ่ม event listener สำหรับการคลิกเลือกอุปกรณ์
        card.addEventListener('click', () => selectComponent(componentType, component));
        
        container.appendChild(card);
    });
}

// ฟังก์ชันเมื่อผู้ใช้เลือกอุปกรณ์
function selectComponent(componentType, component) {
    // อัพเดทอุปกรณ์ที่เลือก
    selectedComponents[componentType] = component;
    
    // อัพเดทแสดงผลอุปกรณ์ที่เลือก
    updateSelectedComponentsDisplay(componentType, component);
    
    // อัพเดทการแสดงผลการ์ดที่ถูกเลือก
    updateSelectedCard(componentType, component.id);
    
    console.log(`เลือก ${componentType}: ${component.name}`);
}

// ฟังก์ชันอัพเดทการแสดงผลอุปกรณ์ที่เลือก
function updateSelectedComponentsDisplay(componentType, component) {
    const element = document.getElementById(`selected-${componentType}`);
    const placeholder = element.querySelector('.placeholder');
    
    // แปลงชื่อ componentType เป็นภาษาไทยสำหรับแสดงผล
    const componentNames = {
        cpu: "CPU",
        mainboard: "เมนบอร์ด",
        ram: "RAM",
        gpu: "การ์ดแสดงผล",
        psu: "พาวเวอร์ซัพพลาย"
    };
    
    placeholder.textContent = `${component.name} (${component.brand})`;
    placeholder.style.color = '#212529';
    placeholder.style.fontStyle = 'normal';
    placeholder.style.fontWeight = '500';
}

// ฟังก์ชันอัพเดทการ์ดที่ถูกเลือก
function updateSelectedCard(componentType, componentId) {
    // ลบคลาส selected จากการ์ดทั้งหมดในกลุ่มนี้
    const allCards = document.querySelectorAll(`.component-card[data-type="${componentType}"]`);
    allCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // เพิ่มคลาส selected ให้กับการ์ดที่เลือก
    const selectedCard = document.querySelector(`.component-card[data-type="${componentType}"][data-id="${componentId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
}

// ฟังก์ชันตรวจสอบความเข้ากันได้
function checkCompatibility() {
    // ตรวจสอบว่าผู้ใช้เลือกอุปคร์ครบถ้วนหรือไม่
    const missingComponents = [];
    for (const [key, value] of Object.entries(selectedComponents)) {
        if (!value) {
            const componentNames = {
                cpu: "CPU",
                mainboard: "เมนบอร์ด",
                ram: "RAM",
                gpu: "การ์ดแสดงผล",
                psu: "พาวเวอร์ซัพพลาย"
            };
            missingComponents.push(componentNames[key]);
        }
    }
    
    // ถ้ายังเลือกอุปกรณ์ไม่ครบ
    if (missingComponents.length > 0) {
        showResultMessage('error', `กรุณาเลือกอุปกรณ์ให้ครบถ้วน: ${missingComponents.join(', ')}`);
        return;
    }
    
    // เริ่มต้นตรวจสอบความเข้ากันได้
    const compatibilityResults = [];
    
    // 1. ตรวจสอบความเข้ากันได้ระหว่าง CPU และ Mainboard (ซ็อกเก็ต)
    const cpuSocketMatch = selectedComponents.cpu.socket === selectedComponents.mainboard.socket;
    compatibilityResults.push({
        check: "CPU และเมนบอร์ด",
        compatible: cpuSocketMatch,
        message: cpuSocketMatch ? 
            `CPU (ซ็อกเก็ต ${selectedComponents.cpu.socket}) และเมนบอร์ด (ซ็อกเก็ต ${selectedComponents.mainboard.socket}) เข้ากันได้` :
            `CPU (ซ็อกเก็ต ${selectedComponents.cpu.socket}) และเมนบอร์ด (ซ็อกเก็ต ${selectedComponents.mainboard.socket}) ไม่เข้ากัน`
    });
    
    // 2. ตรวจสอบความเข้ากันได้ระหว่าง CPU และ RAM (ประเภท RAM)
    const cpuRamMatch = selectedComponents.cpu.ramType === selectedComponents.ram.type;
    compatibilityResults.push({
        check: "CPU และ RAM",
        compatible: cpuRamMatch,
        message: cpuRamMatch ? 
            `CPU (รองรับ ${selectedComponents.cpu.ramType}) และ RAM (ประเภท ${selectedComponents.ram.type}) เข้ากันได้` :
            `CPU (รองรับ ${selectedComponents.cpu.ramType}) และ RAM (ประเภท ${selectedComponents.ram.type}) ไม่เข้ากัน`
    });
    
    // 3. ตรวจสอบความเข้ากันได้ระหว่าง Mainboard และ RAM (ประเภท RAM)
    const mbRamMatch = selectedComponents.mainboard.ramType === selectedComponents.ram.type;
    compatibilityResults.push({
        check: "เมนบอร์ดและ RAM",
        compatible: mbRamMatch,
        message: mbRamMatch ? 
            `เมนบอร์ด (รองรับ ${selectedComponents.mainboard.ramType}) และ RAM (ประเภท ${selectedComponents.ram.type}) เข้ากันได้` :
            `เมนบอร์ด (รองรับ ${selectedComponents.mainboard.ramType}) และ RAM (ประเภท ${selectedComponents.ram.type}) ไม่เข้ากัน`
    });
    
    // 4. ตรวจสอบความเพียงพอของกำลังไฟจาก PSU
    // คำนวณพลังงานรวมที่ระบบต้องการ
    const totalPowerReq = selectedComponents.cpu.tdp + selectedComponents.gpu.powerReq + 100; // +100 สำหรับอุปกรณ์อื่นๆ
    const psuWattage = parseInt(selectedComponents.psu.wattage);
    const psuSufficient = psuWattage >= totalPowerReq;
    
    compatibilityResults.push({
        check: "กำลังไฟจาก PSU",
        compatible: psuSufficient,
        message: psuSufficient ? 
            `PSU (${psuWattage}W) มีกำลังไฟเพียงพอสำหรับระบบ (ต้องการประมาณ ${totalPowerReq}W)` :
            `PSU (${psuWattage}W) มีกำลังไฟไม่เพียงพอสำหรับระบบ (ต้องการประมาณ ${totalPowerReq}W)`
    });
    
    // 5. ตรวจสอบความเข้ากันได้ระหว่าง CPU และ GPU (ไม่มีข้อจำกัดโดยทั่วไป)
    compatibilityResults.push({
        check: "CPU และ GPU",
        compatible: true,
        message: `CPU (${selectedComponents.cpu.brand}) และ GPU (${selectedComponents.gpu.brand}) เข้ากันได้`
    });
    
    // ตรวจสอบผลรวม - ถ้ามีอุปกรณ์ที่ไม่เข้ากันอย่างน้อย 1 ชิ้น ให้แสดงผลว่าไม่เข้ากัน
    const allCompatible = compatibilityResults.every(result => result.compatible);
    
    // แสดงผลการตรวจสอบ
    showCompatibilityResult(allCompatible, compatibilityResults);
}

// ฟังก์ชันแสดงผลการตรวจสอบความเข้ากันได้
function showCompatibilityResult(isCompatible, results) {
    const resultMessage = document.getElementById('result-message');
    const detailsContainer = document.getElementById('compatibility-details');
    
    // แสดงผลรวม
    if (isCompatible) {
        showResultMessage('success', '🎉 ยินดีด้วย! อุปกรณ์ทั้งหมดเข้ากันได้ สามารถประกอบคอมพิวเตอร์ได้');
    } else {
        showResultMessage('error', '⚠️ พบอุปกรณ์ที่ไม่เข้ากัน กรุณาตรวจสอบและเปลี่ยนอุปกรณ์บางชิ้น');
    }
    
    // แสดงรายละเอียดการตรวจสอบ
    detailsContainer.innerHTML = '<h4>รายละเอียดการตรวจสอบ:</h4>';
    
    results.forEach(result => {
        const item = document.createElement('div');
        item.className = 'compatibility-item';
        
        const icon = document.createElement('i');
        icon.className = result.compatible ? 'fas fa-check-circle' : 'fas fa-times-circle';
        
        item.appendChild(icon);
        item.innerHTML += `<span>${result.message}</span>`;
        
        detailsContainer.appendChild(item);
    });
}

// ฟังก์ชันแสดงข้อความผลลัพธ์
function showResultMessage(type, message) {
    const resultMessage = document.getElementById('result-message');
    
    // ล้างคลาสเก่า
    resultMessage.className = 'result-box';
    
    // เพิ่มคลาสตามประเภท
    if (type === 'success') {
        resultMessage.classList.add('result-success');
    } else if (type === 'error') {
        resultMessage.classList.add('result-error');
    }
    
    // ตั้งค่าข้อความ
    resultMessage.innerHTML = `<p>${message}</p>`;
}

// ฟังก์ชันล้างการเลือกทั้งหมด
function resetSelection() {
    // รีเซ็ตข้อมูลอุปกรณ์ที่เลือก
    selectedComponents = {
        cpu: null,
        mainboard: null,
        ram: null,
        gpu: null,
        psu: null
    };
    
    // รีเซ็ตการแสดงผลอุปกรณ์ที่เลือก
    const componentTypes = ['cpu', 'mainboard', 'ram', 'gpu', 'psu'];
    componentTypes.forEach(type => {
        const element = document.getElementById(`selected-${type}`);
        const placeholder = element.querySelector('.placeholder');
        placeholder.textContent = 'ยังไม่ได้เลือก';
        placeholder.style.color = '#6c757d';
        placeholder.style.fontStyle = 'italic';
        placeholder.style.fontWeight = 'normal';
    });
    
    // ลบการเลือกจากการ์ดทั้งหมด
    const allCards = document.querySelectorAll('.component-card');
    allCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // รีเซ็ตผลการตรวจสอบ
    const resultMessage = document.getElementById('result-message');
    resultMessage.className = 'result-placeholder';
    resultMessage.innerHTML = '<p>กดปุ่ม "ตรวจสอบความเข้ากันได้" เพื่อเริ่มการตรวจสอบ</p>';
    
    // ล้างรายละเอียดการตรวจสอบ
    const detailsContainer = document.getElementById('compatibility-details');
    detailsContainer.innerHTML = '';
    
    console.log('ล้างการเลือกทั้งหมดแล้ว');
}