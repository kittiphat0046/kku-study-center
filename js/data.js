const STUDENT = {
  id: "673380004-6",
  name: "นายกฤษฏิพัชญ์ แก้วสง่า",
  enName: "Mr. KITTIPHAT KAEWSANGA",
  email: "kittiphat.k@kkumail.com",
  major: "ความมั่นคงปลอดภัยไซเบอร์",
  faculty: "วิทยาลัยการคอมพิวเตอร์",
  enFaculty: "College of Computing",
  degree: "ปริญญาตรี ภาคปกติ",
  enDegree: "Bachelor Degree",
  status: "นักศึกษาปัจจุบัน สถานะปกติ",
  issueDate: "7 ต.ค. 11",
  expDate: "31 พ.ค. 71",
  printDate: "1 ธ.ค. 69",
  year: "2569",
  semester: "2"
};

const DEFAULT_COURSES = [
  { code: "CP002001-1", name: "Orientation to Co-Operative Education for Computing Students", thName: "การเตรียมความพร้อมก่อนปฏิบัติงานสหกิจศึกษาสำหรับนักศึกษาวิทยาลัยการคอมพิวเตอร์", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 3, schedules: [{ day: "อาทิตย์", start: 13, end: 16, time: "13:00 - 16:00", room: "CP9 CP9127", color: "bg-orange-50 border-orange-300 text-orange-900" }] },
  { code: "CP421024-1", name: "Object Oriented Programming", thName: "การเขียนโปรแกรมเชิงวัตถุ", sec: 2, midterm: "(C) WBA", final: "(C) WBA", examLoc: "WBA", absent: 0, maxAbsent: 6, schedules: [
    { day: "พฤหัสบดี", start: 10.5, end: 12.5, time: "10:30 - 12:30", room: "CP9 CP9127", color: "bg-amber-50 border-amber-300 text-amber-900" },
    { day: "พฤหัสบดี", start: 15, end: 17, time: "15:00 - 17:00", room: "SC09 SC9421", color: "bg-amber-50 border-amber-300 text-amber-900" }
  ]},
  { code: "CP423131-1", name: "Cybersecurity Career Professional Standards", thName: "มาตรฐานวิชาชีพขั้นพื้นฐานด้านความมั่นคงปลอดภัยไซเบอร์", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 3, schedules: [] },
  { code: "CP423132-1", name: "Advance Cybersecurity Career Professional Standards", thName: "มาตรฐานวิชาชีพขั้นสูงด้านความมั่นคงปลอดภัยไซเบอร์", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 3, schedules: [] },
  { code: "CP423151-1", name: "Computing Career Professional Standards", thName: "มาตรฐานวิชาชีพขั้นพื้นฐานด้านวิทยาการคำนวณ", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 3, schedules: [] },
  { code: "CP423321-1", name: "Software Security", thName: "ความมั่นคงปลอดภัยซอฟต์แวร์", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 6, schedules: [
    { day: "อาทิตย์", start: 8.5, end: 10.5, time: "08:30 - 10:30", room: "SC09 SC9421", color: "bg-rose-50 border-rose-300 text-rose-900" },
    { day: "อาทิตย์", start: 10.5, end: 12.5, time: "10:30 - 12:30", room: "SC09 SC9421", color: "bg-rose-50 border-rose-300 text-rose-900" }
  ]},
  { code: "CP423433-1", name: "Cybersecurity Penetration Testing", thName: "การทดสอบการเจาะระบบ", sec: 1, midterm: "-", final: "23 มี.ค. 2570 (08:30–11:30)", examLoc: "WBA", absent: 0, maxAbsent: 6, schedules: [
    { day: "พฤหัสบดี", start: 13, end: 15, time: "13:00 - 15:00", room: "WBA (ออนไลน์)", color: "bg-purple-50 border-purple-300 text-purple-900" },
    { day: "เสาร์", start: 13.5, end: 15.5, time: "13:30 - 15:30", room: "SC09 SC9524", color: "bg-purple-50 border-purple-300 text-purple-900" }
  ]},
  { code: "CP423533-1", name: "Cybersecurity Standards and Framework", thName: "มาตรฐานและกรอบแนวคิดด้านความมั่นคงปลอดภัยไซเบอร์", sec: 1, midterm: "-", final: "22 มี.ค. 2570 (13:00–16:00)", examLoc: "WBA", absent: 0, maxAbsent: 3, schedules: [
    { day: "จันทร์", start: 9, end: 12, time: "09:00 - 12:00", room: "SC6 SC6201", color: "bg-yellow-50 border-yellow-400 text-yellow-900" }
  ]},
  { code: "CP423741-1", name: "Cybersecurity Research Methodology, Workshop and Seminar", thName: "ระเบียบวิธีวิจัยและสัมมนาเชิงปฏิบัติการด้านความมั่นคงปลอดภัยไซเบอร์", sec: 1, midterm: "-", final: "-", examLoc: "-", absent: 0, maxAbsent: 3, schedules: [
    { day: "ศุกร์", start: 13, end: 15, time: "13:00 - 15:00", room: "ตามประกาศผู้สอน", color: "bg-teal-50 border-teal-300 text-teal-900" }
  ]}
];

const DEFAULT_TASKS = [];
