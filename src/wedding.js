// Wedding details: replace null with confirmed information; no dates or names are assumed.
// Date format: YYYY-MM-DD. Times and addresses are displayed exactly as entered.
export const wedding = {
	location: { coordinates: null },
	families: {
		groom: {
			father: "Lường Hữu Lan",
			mother: "Lê Thị Hằng",
			address: "TDP Hồng Quang, Phường Ngọc Sơn, Tỉnh Thanh Hóa",
		},
		bride: {
			father: "Nguyễn Duy Môn",
			mother: "Lê Thị Hội",
			address: "Thôn Thành Vinh, Xã Thành Vinh, Tỉnh Thanh Hóa",
		},
	},
	events: [
		{
			id: "ceremony",
			title: "Lễ nạp tài",
			subtitle: "Hai gia đình, một lời hẹn",
			date: "2027-01-01",
			time: "09 giờ 05 phút",
			lunarDate: "Tức ngày 24 tháng 11 âm lịch",
			venue: "Tại tư gia nhà gái",
			address: "Thôn Thành Vinh, Xã Thành Vinh, Tỉnh Thanh Hóa",
			mapUrl: null,
		},
		{
			id: "main-wedding",
			title: "Lễ thành hôn",
			subtitle: "Chung vui cùng chúng mình",
			date: "2027-01-03",
			time: "10 giờ 30 phút",
			lunarDate: "Tức ngày 26 tháng 11 âm lịch",
			venue: "Tại tư gia nhà trai",
			address: "TDP Hồng Quang, Phường Ngọc Sơn, Tỉnh Thanh Hóa",
			mapUrl: null,
		},
	],
	// The timeline belongs only to main-wedding. Reorder entries when timings are confirmed.
	timeline: [
		{
			id: "procession",
			time: "7:00",
			title: "Rước dâu",
			note: "Đón em về, cùng bắt đầu một hành trình mới.",
			icon: "car",
		},
		{
			id: "welcome",
			time: "10:00",
			title: "Đón khách",
			note: "Gặp gỡ những người thân yêu, cùng lưu lại một tấm hình.",
			icon: "flower",
		},
		{
			id: "vows",
			time: "10:30",
			title: "Cử hành hôn lễ",
			note: "Trao lời hẹn ước dưới sự chứng kiến của hai gia đình.",
			icon: "heart",
		},
		{
			id: "banquet",
			time: "11:00",
			title: "Dùng tiệc",
			note: "Nâng ly chúc phúc và sẻ chia niềm vui ngày chung đôi.",
			icon: "dinner",
		},
		{
			id: "memories",
			time: "12:00",
			title: "Lưu giữ kỷ niệm",
			note: "Những cái ôm, những nụ cười và một ngày để nhớ.",
			icon: "camera",
		},
	],
};
