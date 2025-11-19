# 🏭 Cooling Tower Management System

ระบบบริหารจัดการหอหล่อเย็นแบบ SCADA สำหรับสถานี UP76002

## ✨ คุณสมบัติหลัก

### 📊 การแสดงผลแบบ 3D SCADA
- **3D Pump Visualization** - แสดงปั๊มแบบ 3D พร้อมของเหลวภายใน
- **Motor Indicators** - สถานะมอเตอร์ (M) และโหมดควบคุม (R=Remote, L=Local)
- **Digital Display** - แสดงค่า Ampere แบบดิจิตอล
- **PAL Tags** - แสดง Alarm tags (สีแดงเมื่อมี alarm)
- **Year Badge** - แสดงปี 2003 บนแต่ละปั๊ม

### ⚙️ ระบบปั๊มน้ำ (75K001A - 75K001F)
- **75K001A** - PAL7600101A - 170.5A - RUNNING
- **75K001B** - PAL7600102A - 0.0A - STOP (ALARM)
- **75K001C** - PAL7600103A - 170.5A - RUNNING (ALARM)
- **75K001D** - PAL7600101B - 82.9A - RUNNING (ALARM)
- **75K001E** - PAL7600102B - 171.2A - STOP
- **75K001F** - PAL7600103B - 170.5A - RUNNING

### 🎨 UI Elements
- **สีเขียว** = ปั๊มทำงาน (RUNNING)
- **สีแดง** = ปั๊มหยุด (STOP)
- **PAL สีแดงกระพริบ** = มี Alarm
- **PAL สีเทา** = สถานะปกติ

### 💧 Main Pipeline
- ท่อน้ำหลักสีเขียวแกมน้ำเงินด้านล่างเชื่อมต่อปั๊มทั้งหมด
- แสดง animation น้ำไหล

### 🔄 Real-time Updates
- อัพเดทค่า Ampere ทุก 3 วินาที
- Simulation ค่าเปลี่ยนแปลงแบบสมจริง (±2A สำหรับปั๊มที่ทำงาน)

## 🚀 วิธีใช้งาน

1. เปิดไฟล์ `index.html` ในเว็บเบราว์เซอร์
2. ดูสถานะปั๊มทั้งหมดในหน้า Overview
3. คลิกที่แท็บต่างๆ:
   - **Overview** - ภาพรวมทั้งระบบ
   - **Pumps** - รายละเอียดปั๊มแบบละเอียด
   - **Chemical Dosing** - ระบบควบคุมสารเคมี
   - **Analytics** - สำหรับกราฟและการวิเคราะห์

4. ควบคุมปั๊ม:
   - กด START เพื่อเปิดปั๊ม
   - กด STOP เพื่อหยุดปั๊ม

## 🛠️ เทคโนโลยีที่ใช้

- **HTML5** - โครงสร้างหน้าเว็บ
- **TailwindCSS** - Styling และ responsive design
- **Vanilla JavaScript** - Logic และ real-time updates
- **CSS Animations** - 3D effects, shimmer, และ flow animations

## 📋 ข้อมูลเทคนิค

### Data Structure
```javascript
{
  id: "75K001A",          // รหัสปั๊ม
  palTag: "PAL7600101A",  // PAL Alarm Tag
  sublabel: "75C001A",    // รหัสควบคุม
  currentFlow: 170.5,     // กระแส (Ampere)
  status: "RUNNING",      // สถานะ
  mode: "REMOTE",         // โหมดควบคุม
  temp: 170.5            // อุณหภูมิ
}
```

## 🎯 Features

- ✅ SCADA-style 3D pump visualization
- ✅ Real-time motor status indicators (M, R, L)
- ✅ Digital ampere display
- ✅ PAL alarm tags with blinking animation
- ✅ Main water pipeline visualization
- ✅ Auto-update every 3 seconds
- ✅ Responsive design for all screen sizes
- ✅ Tab navigation system
- ✅ Chemical dosing control panel
- ✅ System status dashboard

## 📱 Responsive Design

- **Desktop** - 6 columns (แสดงปั๊มทั้ง 6 ตัว)
- **Tablet** - 3 columns
- **Mobile** - 2 columns

---

**Station:** UP76002  
**System:** Cooling Tower and Cooling Water Pumps  
**Version:** 1.0  
**Year:** 2025
