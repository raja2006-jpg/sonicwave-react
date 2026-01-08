const products = [
  {id:1,name:"Go-Play Mini",price:3999,cat:"portable",img:"https://media.istockphoto.com/id/1335374517/vector/black-bluetooth-speaker-with-power-blue-lead-on-white-background-eps10-vector-illusration.jpg?s=612x612&w=0&k=20&c=FJHzQf24mszeen0xJJz_NQdrm89sGau_CiYJM-_-y9o="},
{id:2,name:"Titan XL",price:14999,cat:"portable",img:"https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400"},
{id:3,name:"Nebula Soundbar",price:22999,cat:"home",img:"https://media.istockphoto.com/id/1513524815/photo/soundbar-in-a-modern-home-listening-to-music.jpg?s=612x612&w=0&k=20&c=8fXmc49MR4LynfGPUvNV-VXRDq5sNzQpcc2GJLDUvlc="},
{id:4,name:"Studio Reference 5",price:41999,cat:"studio",img:"https://media.istockphoto.com/id/1161912500/photo/speakers-on-the-background-of-an-old-brick-wall-in-the-enon-light.jpg?s=612x612&w=0&k=20&c=nnJeWQDXQ6OUP8tQwEO4ZpqwLsqmQcBA_he3v2DDG_A="},
{id:5,name:"Echo Pro Smart",price:9999,cat:"smart",img:"https://media.istockphoto.com/id/1320780003/photo/digital-background-smart-assistant.jpg?s=612x612&w=0&k=20&c=uM5JL7S0fyb8_X0lbfg82hT4jWA7eIrdaMoqFiaHipU="},
{id:6,name:"Rugged Blast",price:6999,cat:"portable",img:"https://media.istockphoto.com/id/626428378/photo/wireless-portable-speaker.jpg?s=612x612&w=0&k=20&c=zfEmfKGQRKSatPzKyT7mqZzBJQfl_965qerjQnH0LVs="},
{id:7,name:"Cinema Sub 12",price:29999,cat:"home",img:"https://media.istockphoto.com/id/637748318/photo/wireless-speaker-for-mobile-phone-speaker-for-smartphone.jpg?s=612x612&w=0&k=20&c=RxXUFzuFFlyW1_QblbZWO60Z29SXOLjhTDm_xu1xDuw="},
{id:8,name:"Vocal Master Pro",price:34999,cat:"studio",img:"https://media.istockphoto.com/id/1199491696/photo/portable-bluetooth-speaker-with-silicone-handle-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=ceZ6_4CeAvqqk0jawDYOpRpd3qrlxj7GdjG7_nFVfWk="},
{id:9,name:"Orbital Smart Dot",price:4499,cat:"smart",img:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=400"},
{id:10,name:"Beach Vibe",price:5499,cat:"portable",img:"https://media.istockphoto.com/id/1458804619/photo/connecting-cell-phone-with-bluetooth-speaker.jpg?s=612x612&w=0&k=20&c=lg4KM2IvFQleY1owZVUa7LcOUM569Sk_nYCUjJQDyDQ="},
{id:11,name:"Aura Home V2",price:64999,cat:"home",img:"https://media.istockphoto.com/id/1387261942/photo/smart-speaker-in-ai-home-system.jpg?s=612x612&w=0&k=20&c=tG7Uog8EEV1JBqxKKPpM_3Jf79V8_uteAL66qIcPU0g="},
{id:12,name:"Monitor One",price:18999,cat:"studio",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"},
{id:13,name:"Siri-Link Box",price:15999,cat:"smart",img:"https://images.unsplash.com/photo-1512446816042-444d641267d4?w=400"},
{id:14,name:"Pocket Jam",price:2499,cat:"portable",img:"https://media.istockphoto.com/id/1731379015/photo/wireless-speaker-on-a-white-background.jpg?s=612x612&w=0&k=20&c=wmtlk-bCFOdp0umg2N5GbBLRrcwiGz0102PtUb5Jvdg="},
{id:15,name:"Surround Pair",price:11999,cat:"home",img:"https://media.istockphoto.com/id/926133268/photo/wireless-speaker-with-green-nature-background.jpg?s=612x612&w=0&k=20&c=JA4LPb_qRoovFjkEcLXrQMKZeraTlaozg3MOuecZtFU="},
{id:16,name:"Deep Bass Pro",price:49999,cat:"studio",img:"https://images.unsplash.com/photo-1544652478-6653e09f18a2?w=400"},
{id:17,name:"Smart Hub 360",price:17999,cat:"smart",img:"https://media.istockphoto.com/id/1305312554/photo/apple-homepod-mini-with-a-hand-on-dark-background.jpg?s=612x612&w=0&k=20&c=NIRyPkGwJlPABFvbh0RE1bdN-ta_9iYt8HqbvHsKBew="},
{id:18,name:"Touring Box",price:25999,cat:"portable",img:"https://images.unsplash.com/photo-1543512214-318c7553f230?w=400"},
{id:19,name:"7.1 Atmos System",price:89999,cat:"home",img:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400"},
{id:20,name:"Flat Response v3",price:57999,cat:"studio",img:"https://media.istockphoto.com/id/1362977617/photo/recording-equipment-in-a-professional-recording-studio.jpg?s=612x612&w=0&k=20&c=bqrqssFkVll4OPb5rZeXwbyGuAFwYUACNIzw0hWNj5s="},
{id:21,name:"Zest Smart Mini",price:3499,cat:"smart",img:"https://media.istockphoto.com/id/1361089410/photo/generic-smart-speaker-with-control-buttons-isolated-on-white-with-soft-shadows.jpg?s=612x612&w=0&k=20&c=iFYRutj2etu3SfOz4GPMuI9Nn8nAtrxInXWTh6scn1o="},
{id:22,name:"Trekker 200",price:10999,cat:"portable",img:"https://images.unsplash.com/photo-1558002038-1055907df827?w=400"},
{id:23,name:"TV Bar Lite",price:8999,cat:"home",img:"https://images.unsplash.com/photo-1543512214-318c7553f230?w=400"},
{id:24,name:"Recording Pair",price:74999,cat:"studio",img:"https://media.istockphoto.com/id/1093627396/photo/dj-music-console-in-bright-colors-of-light-in-night-club.jpg?s=612x612&w=0&k=20&c=FXx6C2-sexkkMhHG17c6PYdVTylzItLSpZZdFehfFJY="},
{id:25,name:"Ai-Speaker Max",price:23999,cat:"smart",img:"https://media.istockphoto.com/id/1149196041/photo/smart-speaker-in-bedroom.jpg?s=612x612&w=0&k=20&c=eIDa_WuWmwEmgjDwTIy8lieT5pTlQkHamYbkbc8WE_w="}
];

export default products;
