const revision = "54b8750591eecd";
const attemptId = new URL(self.location.href).searchParams.get("retry");
const id = "five-more-" + revision + (attemptId ? "-" + attemptId : "");
const files = ["./","./play.html","./mill.html","./night.html","./guests.html","./skeb.html","./hall.html","./start.html","./manifest.webmanifest","./icon192.png","./icon512.png","./apple.png","./credits.txt","./assets/Alekseevskaya1-B8KQUSV0.webp","./assets/Alekseevskaya1-DRQp_fcW.jpg","./assets/Alekseevskaya3-4U0tO08s.jpg","./assets/Alekseevskaya3-DOipZkQt.webp","./assets/Alekseevskaya31-CDZxSiaX.webp","./assets/Alekseevskaya31-DFyYLDz5.jpg","./assets/Alekseevskaya32-BtD836Gh.webp","./assets/Alekseevskaya32-SFZbZ1Ud.jpg","./assets/Alekseevskaya34-BUJ-xRQd.jpg","./assets/Alekseevskaya34-D6nAX1Hc.webp","./assets/Alekseevskaya4-IIdgTH4q.jpg","./assets/Alekseevskaya4-tR3uwDOt.webp","./assets/Borisa1-1E2yHLFC.webp","./assets/Borisa1-B71xh8lB.jpg","./assets/Borisa18-3YCxGnlg.jpg","./assets/Borisa18-C81_YqtW.webp","./assets/Borisa3-Cha07gga.jpg","./assets/Borisa3-DYoWnQPw.webp","./assets/Borisa41-BozUo2Yi.webp","./assets/Borisa41-CYqsxXb1.jpg","./assets/Borisa43-DNJIVy8R.jpg","./assets/Borisa43-iAWtBZJ2.webp","./assets/Borisa45-7y1Labpc.webp","./assets/Borisa45-BXeEf6t5.jpg","./assets/Borisa48-C38jbpd0.jpg","./assets/Borisa48-D-xpS1-W.webp","./assets/Borisa52-BYDhm5vn.webp","./assets/Borisa52-D3IucGeV.jpg","./assets/Borisa54-B23gTE1F.jpg","./assets/Borisa54-B31S-7uy.webp","./assets/Borisa56-6P-mKj1H.webp","./assets/Borisa56-DHOC2sB1.jpg","./assets/Borisa57-8mHhxzCD.webp","./assets/Borisa57-fMsaFxMa.jpg","./assets/Cosmos2-CAMVDxsr.jpg","./assets/Cosmos2-HUG3Rynj.webp","./assets/Kibalchicha0-m2O_-mex.jpg","./assets/Kibalchicha0-v3eC345n.webp","./assets/Kibalchicha1-BiifRMR-.jpg","./assets/Kibalchicha1-CVqpljGJ.webp","./assets/Kibalchicha2-C1FniNwF.jpg","./assets/Kibalchicha2-DZuZTNVC.webp","./assets/Konstantinova10-DaCFZME1.webp","./assets/Konstantinova10-eYZ3VEtD.jpg","./assets/Konstantinova9-Bs5Fm2L6.webp","./assets/Konstantinova9-C5YJdjQH.jpg","./assets/Kosmonavtov14-AjfbSbcR.webp","./assets/Kosmonavtov14-DfHh1HAe.jpg","./assets/Kosmonavtov15-C9xFZF3z.jpg","./assets/Kosmonavtov15-CxJh68in.webp","./assets/Kosmonavtov9-C_xuwFb2.jpg","./assets/Kosmonavtov9-Da5WjDez.webp","./assets/Malomoskovskaya4-C9A_cJGJ.webp","./assets/Malomoskovskaya4-anZUWDOS.jpg","./assets/Novoalekseevskaya11-Dsp-ju11.webp","./assets/Novoalekseevskaya11-cTKOCdgQ.jpg","./assets/Novoalekseevskaya12-DI-N3KjB.webp","./assets/Novoalekseevskaya12-DqG-viW3.jpg","./assets/Novoalekseevskaya16-Dlg4ck48.jpg","./assets/Novoalekseevskaya16-hxTDu4Y4.webp","./assets/Novoalekseevskaya17-1GcvPIe5.jpg","./assets/Novoalekseevskaya17-DggsSHuQ.webp","./assets/Novoalekseevskaya22-CpkwIe3v.webp","./assets/Novoalekseevskaya22-Cz3K_6MD.jpg","./assets/Novoalekseevskaya26-BC9yEnxi.webp","./assets/Novoalekseevskaya26-DiJeFQyL.jpg","./assets/Novoalekseevskaya40-DDvcOP2s.jpg","./assets/Novoalekseevskaya40-DambAla1.webp","./assets/Novoalekseevskaya8-B2y28Q-1.webp","./assets/Novoalekseevskaya8-BqiM7plh.jpg","./assets/Pavla17-C6LY2BOl.webp","./assets/Pavla17-Zw-l2axy.jpg","./assets/Prospekt2-BhAlfDmM.webp","./assets/Prospekt2-DPRS8KCp.jpg","./assets/Raketny4-Dceq5aGZ.jpg","./assets/Raketny4-bPWT5QfA.webp","./assets/Reservoir0-C08PIaS4.jpg","./assets/Reservoir0-D4hW4N8N.webp","./assets/Tikhvinskaya2-CeWoJc93.jpg","./assets/Tikhvinskaya2-SBjPq2Cj.webp","./assets/Yaroslavskaya10-BDpFp73k.jpg","./assets/Yaroslavskaya10-l8MnHGTm.webp","./assets/Yaroslavskaya9-B3RWfFTO.webp","./assets/Yaroslavskaya9-BHCCbRE7.jpg","./assets/actors-DXgZbaZb.js","./assets/albums-BfQrX0aa.webp","./assets/alekseevsky-jjrrwsbk.osmdata","./assets/apartments-DKlDmvmE.js","./assets/art-C2BPmwkJ.webp","./assets/atlasDusk-CVMvZYrX.webp","./assets/award12-D4M7Qybg.webp","./assets/award13-BvBD6L5p.webp","./assets/award14-Bz6wrMzo.webp","./assets/award15-KHmB5Lje.webp","./assets/award16-DiSUZpe6.webp","./assets/award17-DYzkEbHF.webp","./assets/award18-mM82YyCD.webp","./assets/award19-DQdA1pS7.webp","./assets/award20-UHVqr7Ew.webp","./assets/award21-BwSnPHlb.webp","./assets/award22-ml1DCIFp.webp","./assets/award23-V1rzOhSi.webp","./assets/award24-DiRBvhUH.webp","./assets/award25-CLef66zn.webp","./assets/award26-Cz9jff5i.webp","./assets/award27-Bm4W5a2m.webp","./assets/backstage-rFEKNs23.webp","./assets/basket-F2NGUYf9.webp","./assets/blocks-PmCpvsOk.webp","./assets/buns-DEq1xOJ_.webp","./assets/bus-0k92-aEY.mp3","./assets/calls-Dz7CxMJU.webp","./assets/canopy-k-mHOsOK.webp","./assets/cheese-DBj_rKl2.webp","./assets/clue-B0W6f5n9.bin","./assets/colizeum-BEuex7Lv.webp","./assets/cornice-4JQrPawB.webp","./assets/cosmos-DtCIVH3f.webp","./assets/costumes-CVnV6x3u.webp","./assets/cover-BrmwAZy_.webp","./assets/crush-eWQSomxe.webp","./assets/date0-C7oO_MVw.webp","./assets/date1-BOsfTXqI.webp","./assets/date10-DKEYoz7_.webp","./assets/date11-DBMbPK50.webp","./assets/date2-CyA5VSbp.webp","./assets/date3-ClQctEpH.webp","./assets/date4-DrDWpmww.webp","./assets/date5-CM-t4DeF.webp","./assets/date6-CrrP8mXF.webp","./assets/date7-tzxtrPw2.webp","./assets/date8-D-qYI89N.webp","./assets/date9-1mZ4AfLJ.webp","./assets/dates-BfH4q1p3.webp","./assets/details-DgmeVBQa.mp3","./assets/district-BWT4EhS8.webp","./assets/domestic-BHRqTjTy.webp","./assets/domiki-DLiL8kXX.webp","./assets/doors-BXgTPmKB.webp","./assets/dungeon-yrh2dZvO.webp","./assets/emblems-pzLT7hXG.webp","./assets/faces-xGEw8xQH.webp","./assets/films-BAF4vbEI.webp","./assets/finds-BzlrCtvW.webp","./assets/flock-CzHvzE87.webp","./assets/flowers-SO7uGXTB.webp","./assets/friends-BxRFlvA3.webp","./assets/frost-CSjAb6J1.webp","./assets/furn-BRUdPA3B.webp","./assets/furniture-DGFZ_v16.webp","./assets/galley-Dfd634bY.webp","./assets/gear-DL6dqR1-.mp3","./assets/gems-B1n4QC1T.webp","./assets/goods0-CqpWrG0N.webp","./assets/goods1-CRvIESB0.webp","./assets/goods2-CdtWVIRR.webp","./assets/goods3-CTVRxjbg.webp","./assets/goods4-B3V5SEtP.webp","./assets/goods5-e69YL30z.webp","./assets/goods6-BdV-jsoO.webp","./assets/goods7-gHu5IGzY.webp","./assets/goods8-PL7Ms7sd.webp","./assets/goods9-BatuzBTf.webp","./assets/guests-I0smF_-d.mp3","./assets/hands-BlXlzmCx.mp3","./assets/hearts-BlDEiqDI.js","./assets/home-DA7fvtWh.js","./assets/houseTales-CITE0-05.webp","./assets/icons-CMdOS8bd.webp","./assets/index-wa268Z13.js","./assets/inserts-CtxloFMc.webp","./assets/items-4mWnU1uW.webp","./assets/izi-CT3V1jRP.webp","./assets/jobprints-x6_gjvfR.webp","./assets/jones-Bb84Ijhb.webp","./assets/key-x2Zf4FIb.webp","./assets/kitchen-DJKReyce.mp3","./assets/knock-UPJ5CxTT.webp","./assets/kolos-CtL8n_cE.webp","./assets/lanes-qT8Gjmpg.webp","./assets/leisure-CWCrhDVx.mp3","./assets/library-DCgQj_Ic.js","./assets/lights-BnOsHRxA.mp3","./assets/lineArt-C3E6UK2Q.webp","./assets/literata-cyrillic-wght-normal-CM86SCSg.woff2","./assets/literata-latin-wght-normal-a0_fo151.woff2","./assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","./assets/manrope-extra-wght-normal-3zZWPSWo.woff2","./assets/manrope-latin-wght-normal-DJf-PKTH.woff2","./assets/mixer-CO83ICu7.js","./assets/motor-LnNpHiOO.mp3","./assets/moves-CzJvaIHB.webp","./assets/note0-CLI3g6k3.mp3","./assets/note1-BSkzX_dH.mp3","./assets/note2-C8OmVMcL.mp3","./assets/note3-DL6wF1Yu.mp3","./assets/note4-Tt-8G5x-.mp3","./assets/note5-IGEM7TpR.mp3","./assets/note6-Db0H7oI2.mp3","./assets/note7-DuNnmPf0.mp3","./assets/note8-BAtxDyRH.mp3","./assets/note9-B4mhUuRL.mp3","./assets/noteaptadd1-CAZCF5Md.mp3","./assets/noteaptadd2-A-NftVRM.mp3","./assets/noteaptadd3-UQGCJ0QO.mp3","./assets/noteaptadd4-C83XQoYf.mp3","./assets/noteaptadd5-CzgCvsJ-.mp3","./assets/noteaptadd6-VNaOOznN.mp3","./assets/noteapth1-DKLd843Z.mp3","./assets/noteapth2-BhvVWBrJ.mp3","./assets/noteapth3-DtayGwn-.mp3","./assets/noteapth4-aw9MabHw.mp3","./assets/noteapth5-BDR4_fyx.mp3","./assets/noteapth6-BeLgcCGZ.mp3","./assets/noteapth7-D2KuyhtM.mp3","./assets/noteaptn1-AqYV3rUD.mp3","./assets/noteaptn2-uzSlNHse.mp3","./assets/noteaptn3-Bk6eug9B.mp3","./assets/noteaptn4-DHLdDxAF.mp3","./assets/noteaptn5-DeWT77mH.mp3","./assets/noteaptn6-BQbnmNkB.mp3","./assets/noteapts1-Es6FdfbN.mp3","./assets/noteapts2-CAqRKb7r.mp3","./assets/noteapts3-Cut-PlOd.mp3","./assets/noteextra01-Bv5rLxTq.mp3","./assets/noteextra02-se-Q83QH.mp3","./assets/noteextra03-rpYLRppB.mp3","./assets/noteextra04-fG4gpsdm.mp3","./assets/noteextra05-BBwPzvqE.mp3","./assets/noteextra06-BwigjDU6.mp3","./assets/noteextra07-BxHE9w8w.mp3","./assets/noteextra08-y664JcIn.mp3","./assets/noteextra09-0Gt0cbeR.mp3","./assets/noteextra10-BHLBHwB-.mp3","./assets/noteextra11-BgdlzrBA.mp3","./assets/noteextra12-CsFMRPtZ.mp3","./assets/noteextra13-DcxjJ2yf.mp3","./assets/noteextra14-SalZ2QKg.mp3","./assets/noteextra15-Ccu8-7sp.mp3","./assets/noteextra16-9v4neW4n.mp3","./assets/notehmf-CPWx-1VE.mp3","./assets/notehml-BJJs8BSi.mp3","./assets/notehmr-DGxhOm_x.mp3","./assets/notehmv-BT95mrRA.mp3","./assets/notemail-BDPk6tzJ.mp3","./assets/noten01-DviwJtmG.mp3","./assets/noten02-ClVOL9fz.mp3","./assets/noten03-Dm6QhYEH.mp3","./assets/noten04-_ztO9pWY.mp3","./assets/noten05-BtwPGt22.mp3","./assets/noten06-DUkSiEE9.mp3","./assets/noten07-UZLzKvGc.mp3","./assets/noten08-CI3_wJ23.mp3","./assets/noten09-CjFIGrkQ.mp3","./assets/noten10-Drlra0FB.mp3","./assets/noten11-PjDCudQu.mp3","./assets/noten12-Dusf4mr-.mp3","./assets/noten13-CVckUaZL.mp3","./assets/noten14-CUF1grpO.mp3","./assets/noten15-zge3Wm38.mp3","./assets/noten16-BlRmOCG1.mp3","./assets/noten17-sINT1rgw.mp3","./assets/noten18-D7eR3kWf.mp3","./assets/noten19-OoDiOyFg.mp3","./assets/noten20-CWgaH_9W.mp3","./assets/noten21-nFrOVco-.mp3","./assets/noten22-S6iNhhaK.mp3","./assets/noten23-kNj3y-kk.mp3","./assets/noten24-BG-BUULR.mp3","./assets/noten25-CKoZVqKv.mp3","./assets/noten26-5SrPKSxp.mp3","./assets/noten27-Y_BV4f-d.mp3","./assets/noten28-VCFO8y8B.mp3","./assets/noten29-g5xK5VxX.mp3","./assets/noten30-Blx8GEK6.mp3","./assets/noten31-1kc-I5lA.mp3","./assets/noten32-D03siTKN.mp3","./assets/noten33-B2YyVegV.mp3","./assets/noten34-CsTM1oPt.mp3","./assets/noten35-AZrVKORm.mp3","./assets/noten36-C6opgBE1.mp3","./assets/noten37-f2ZaAo8S.mp3","./assets/noten38-BCZDStN0.mp3","./assets/noten39-CTm8iUcx.mp3","./assets/noten40-0c0b-d5S.mp3","./assets/noten41-35RNNs3c.mp3","./assets/noten42-ZxnU_-to.mp3","./assets/noten43-BniV3ZiP.mp3","./assets/noten44-Cev1uF-0.mp3","./assets/noten45-Bkbx5yKX.mp3","./assets/noten46-3g-q-BPv.mp3","./assets/noten47-BtGJUgtG.mp3","./assets/noten48-DCQRjcME.mp3","./assets/noten49-C7BX7toz.mp3","./assets/noten50-aC0XkMwo.mp3","./assets/noteny1-DCp32ibs.mp3","./assets/noteny2-CbwDXoyS.mp3","./assets/noteny3-BbguA7Vc.mp3","./assets/objects-DA9oOfCW.webp","./assets/objects-qD2z_QCk.js","./assets/pastimes-CoBjmJ4k.webp","./assets/people-DfO1BKl4.webp","./assets/people-btWKXnI5.webp","./assets/phenotypes-Nzy7A0AZ.webp","./assets/phoneview-BhzSi7qn.webp","./assets/pie-A8vyxKEs.webp","./assets/pins0-Dp0N7lbt.webp","./assets/pins1-DFAplK_2.webp","./assets/pins10-zrbZRQ2R.webp","./assets/pins11-BaLIW8nG.webp","./assets/pins2-C9QDS-As.webp","./assets/pins3-CgHaVyFc.webp","./assets/pins4-0rTYiFh_.webp","./assets/pins5-DHws-Kd_.webp","./assets/pins6-C_AnrtDh.webp","./assets/pins7-B-rCzXMR.webp","./assets/pins8-DkxporcW.webp","./assets/pins9-CdzIitUK.webp","./assets/pinsA-5FiMDXFo.webp","./assets/pinsB-B23g8ATO.webp","./assets/pinsC-SyzQP-hX.webp","./assets/plans-BUXDYV7l.webp","./assets/plaques-B3dlKVye.webp","./assets/pocket-DM0Zi6P3.mp3","./assets/portions-pUBfxuwh.webp","./assets/promenade-xtLAg9NR.js","./assets/rack0-BTAQZPRy.webp","./assets/rack1-LMMLoYW3.webp","./assets/rack10-BWjT0rNk.webp","./assets/rack11-BX1da5sj.webp","./assets/rack2-BXulFclC.webp","./assets/rack3-DOIKyIgT.webp","./assets/rack4-BfbKPB2z.webp","./assets/rack5-1iOWTCsQ.webp","./assets/rack6-n0wx8_-A.webp","./assets/rack7-BpePh66i.webp","./assets/rack8-BBqaG5Fl.webp","./assets/rack9-lmwy6P1d.webp","./assets/rave-DOT0X_jp.webp","./assets/roads-BkWiIbH0.webp","./assets/roll00-XhHnMmXx.webp","./assets/roll01-BFGImm5_.webp","./assets/roll02-CZqBazaO.webp","./assets/roll03-BXOqe4_V.webp","./assets/roll04-DeJF-Bif.webp","./assets/roll05-DJ3IpSdk.webp","./assets/roll06-Bg-YshkS.webp","./assets/roll07-CTb6yYHH.webp","./assets/roll08-Bl4qu0-E.webp","./assets/roll09-BxqumGq4.webp","./assets/roll10-CxdhzlGK.webp","./assets/roll11-Ct5Lz5Sd.webp","./assets/roll12-DnHyXVvr.webp","./assets/roll13-OvwXTbYi.webp","./assets/roll14-i0ffWVrY.webp","./assets/roll15-Cn1XzbYX.webp","./assets/roll16-D8eu3OH4.webp","./assets/roll17-BDBa26Ne.webp","./assets/roll18-Bq2cImL8.webp","./assets/roll19-CaKyLUhp.webp","./assets/roll20-rgFPy86C.webp","./assets/roll21-Q_JW2A92.webp","./assets/roll22-4qis85ip.webp","./assets/roll23-CXtrjX4s.webp","./assets/roll24-DHDFkH5W.webp","./assets/roll25-DW3fAWYN.webp","./assets/roll26-COt6fpgv.webp","./assets/roll27-D4H9OjFg.webp","./assets/roll28-DjdKuFaE.webp","./assets/roll29-CiYx_Ul3.webp","./assets/roll30-C-BMW2iK.webp","./assets/roll31-DGDwm6Ko.webp","./assets/roll32-BTvHJT6d.webp","./assets/roll33-DwU1Ob3Z.webp","./assets/roll34-EFSzlBsk.webp","./assets/roll35-BJ37qFMv.webp","./assets/roll36-A2yK2yjp.webp","./assets/roll37-Utjx_XpB.webp","./assets/roll38-BcacarSk.webp","./assets/roll39-BH5z2SVi.webp","./assets/roll40-CdJS___6.webp","./assets/roll41-KKSS6BJ_.webp","./assets/roll42-DYsRLPOo.webp","./assets/roll43-D0FVrqYD.webp","./assets/roll44-DF84LN0y.webp","./assets/roll45-CDC0S_D_.webp","./assets/roll46-BTaFrRQz.webp","./assets/roll47-Bip5OaMq.webp","./assets/roll48-Cj3HhQVg.webp","./assets/roll49-D4wpg5C_.webp","./assets/roll50-CfK4KrcU.webp","./assets/roll51-M24xGFxS.webp","./assets/roll52-C-uhhjD7.webp","./assets/roll53-HK4rywEK.webp","./assets/roll54-B7CDoWnp.webp","./assets/roll55-C6Dcv4KK.webp","./assets/room-DPao1h2n.mp3","./assets/sanya-CFFmdxz0.svg","./assets/scene-BtJKn16x.js","./assets/scenes-CnhuEqFF.webp","./assets/script-DL8ObmyO.js","./assets/shelf1-C7c-1dZB.webp","./assets/shelf10-pnHO3tk2.webp","./assets/shelf11-CiFz4318.webp","./assets/shelf12-BiEbkeys.webp","./assets/shelf13-DrNylbs3.webp","./assets/shelf14-BtouxMYI.webp","./assets/shelf2-DVkdy0jn.webp","./assets/shelf3-Cuts8ZaA.webp","./assets/shelf4-CjXLMl8g.webp","./assets/shelf5-nm6VJCOj.webp","./assets/shelf6-BrttYb_k.webp","./assets/shelf7-DQsxSeJh.webp","./assets/shelf8-C4Tg3Sbf.webp","./assets/shelf9-Qvuv3vEv.webp","./assets/shops-CtAFlUVf.webp","./assets/snap00-BZHJseLN.webp","./assets/snap01-DV5D8mQ5.webp","./assets/snap02-BJ3GXAxP.webp","./assets/snap03-DXnfbtPz.webp","./assets/snap04-CqkXXU6h.webp","./assets/snap05-DWB_7wQi.webp","./assets/snap06-CFIt0x8d.webp","./assets/snap07-dzdTdyi8.webp","./assets/snap08-BYewzlj8.webp","./assets/snap09-B9w1Ytnh.webp","./assets/snap10-CFxWkKY_.webp","./assets/snap11-kyflQ7Zd.webp","./assets/snap12-C_R6dAjT.webp","./assets/snap13-BmBQ92CW.webp","./assets/snap14-CVQ0ZXuj.webp","./assets/snap15-2yqKi6Vx.webp","./assets/snap16-CLRrK8CP.webp","./assets/snap17-BMCIX6xx.webp","./assets/snap18-NORqkYZt.webp","./assets/snap19-D-hv0gac.webp","./assets/spells-DocxDZzh.webp","./assets/stickers-NMiFq3Pr.webp","./assets/stories-DG9WNI5o.webp","./assets/story0-Blmqov3E.webp","./assets/story1-C8S9xQyI.webp","./assets/story10-AA9RR7Si.webp","./assets/story11-k8HnQmpM.webp","./assets/story12-Ck1voUFJ.webp","./assets/story2-56kevTom.webp","./assets/story3-Bx5e93qm.webp","./assets/story4-SrTTW2mj.webp","./assets/story5-BlpNfF7L.webp","./assets/story6-Dcj7N0tK.webp","./assets/story7-D98d_ywi.webp","./assets/story8-Dor_qTdL.webp","./assets/story9-DFdDghNs.webp","./assets/streets-TWTTxRDi.webp","./assets/style-C8YPXaeZ.css","./assets/sunset-CyqR7oRn.webp","./assets/supper-BtGI5pIL.webp","./assets/town-Dbnmkyy1.mp3","./assets/trees-BRLWjjPP.webp","./assets/trees-GIdomv_i.webp","./assets/two-I4QTUuKP.svg","./assets/ussr-C0yuTW9B.webp","./assets/utensils-DY2BjaKV.webp","./assets/venom-CsWEmyOp.webp","./assets/vent-CQuuaXPv.webp","./assets/venue1-CwxUfprv.webp","./assets/venue2-BbHfF-by.webp","./assets/venue3-fswzp2Lj.webp","./assets/venue4-D3W8ZO7m.webp","./assets/view1-C2qVMJuf.webp","./assets/view10-DMPavnb9.webp","./assets/view2-Drl0CyPr.webp","./assets/view3-DDOBEpAm.webp","./assets/view4-Dcpklbve.webp","./assets/view5-t7syocCD.webp","./assets/view6-B_OA4tnS.webp","./assets/view7-Bfh-zTkq.webp","./assets/view8-bn8gyh4W.webp","./assets/view9-BGKDZxyr.webp","./assets/visions-DM9NzIxj.webp","./assets/vr-DlCt7UPD.webp","./assets/wash-B4Q0CQnG.webp","./assets/webgl-BicVmt6T.js","./assets/winter-CVKVGm_R.webp","./assets/winter-Qkv6099r.js","./assets/world-CW_bNhdc.webp","./assets/world-DcJ29Zcj.mp3","./assets/yaro-adrWxnGx.webp"];
const scope = self.registration.scope;
const local = (key) => new URL(key, scope).href;
const index = local("./index.html");
const options = { ignoreSearch: true, ignoreVary: true };
const tell = async (message) => {
  const tabs = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });
  for (const tab of tabs)
    if (tab.url.startsWith(scope))
      tab.postMessage({ room: revision, ...message });
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function store(cache, key) {
  const asset = key.startsWith("./assets/");
  const target = local(key);
  // Reuse the completed part of an interrupted download.
  if ((await cache.match(target, options))?.ok) return;
  if (asset) {
    // A previous release can share only fingerprinted content.
    const reusable = await caches.match(target, options);
    if (reusable?.ok) {
      await cache.put(target, reusable);
      return;
    }
  }
  for (let pass = 0; pass < 3; pass++) {
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 85000);
    try {
      const url = new URL(target);
      // Reload the canonical entry first. WebKit may serve a previously
      // visited document straight from memory even after a worker upgrade.
      // A versioned fallback is useful only if the first response was stale.
      if (pass) url.searchParams.set("v", revision);
      const response = await fetch(url, {
        signal: abort.signal,
        cache: asset && !pass ? "force-cache" : "reload",
      });
      if (response.status !== 200)
        throw Error("HTTP " + response.status + " " + key);
      if (key === "./" || key.endsWith(".html")) {
        const content = await response.clone().text();
        if (!content.includes('name="release" content="' + revision + '"'))
          throw Error("Page has not updated yet");
      }
      await cache.put(target, response);
      return;
    } catch (e) {
      if (pass === 2) throw e;
      await sleep(650 * (pass + 1));
    } finally {
      clearTimeout(timeout);
    }
  }
}
// Query the exact responses the offline route will use. On WebKit a key
// enumeration can omit records from earlier workers with a Vary header.
async function available(cache) {
  const hits = await Promise.all(
    files.map(async (key) =>
      Boolean((await cache.match(local(key), options))?.ok),
    ),
  );
  return hits.filter(Boolean).length;
}
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      let completed = 0;
      let next = 0;
      let stopped = false;
      let lastReport = 0;
      async function load() {
        while (!stopped && next < files.length) {
          const key = files[next++];
          await store(cache, key);
          if (stopped) return;
          completed++;
          // One progress notification can represent several local cache hits.
          const now = Date.now();
          if (completed < files.length && now - lastReport < 110) continue;
          lastReport = now;
          await tell({
            status: "saving",
            completed,
            total: files.length,
          }).catch(() => {});
        }
      }
      try {
        // Leave the previous worker in control until all resources are readable.
        await Promise.all([load(), load(), load(), load()]);
        const stored = await available(cache);
        if (stored !== files.length) throw Error("Incomplete game cache");
        await self.skipWaiting();
      } catch (e) {
        stopped = true;
        await tell({ status: "failed" }).catch(() => {});
        throw e;
      }
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      await tell({ status: "ready" }).catch(() => {});
    })(),
  );
});
// A conversation may need an old fingerprinted MP3 after another tab has
// accepted a release. Only retire previous caches when all open pages are
// running this build. After worker suspension, wait for fresh confirmations.
const informed = new Set();
async function retire() {
  const keys = (await caches.keys()).filter(
    (name) => name.startsWith("five-more-") && name !== id,
  );
  if (!keys.length) return;
  const tabs = (
    await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true,
    })
  ).filter((tab) => tab.url.startsWith(scope));
  if (!tabs.length || tabs.some((tab) => !informed.has(tab.id))) return;
  if (self.registration.installing || self.registration.waiting) return;
  await Promise.all(keys.map((name) => caches.delete(name)));
}
self.addEventListener("message", (event) => {
  if (
    (event.data?.type !== "room-status" &&
      !(
        event.data?.type === "room-confirm" && event.data.build === revision
      )) ||
    !event.source?.url?.startsWith(scope)
  )
    return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(id);
      const completed = await available(cache);
      if (completed === files.length && event.data.build === revision) {
        informed.add(event.source.id);
        await retire().catch(() => {});
      }
      event.source.postMessage({
        room: revision,
        status: completed === files.length ? "ready" : "failed",
        completed,
        total: files.length,
      });
    })(),
  );
});
// start.html is the recovery link. On subsequent visits prefer the live
// document there, even on a device that never checks the worker by itself.
// All other entry points still start instantly from a verified offline set.
// Never put an unverified document into the working cache.
const start = local("./start.html");
async function openCurrent(req, fallback) {
  const abort = new AbortController();
  const limit = setTimeout(() => abort.abort(), 2400);
  try {
    const response = await fetch(req, {
      cache: "no-store",
      signal: abort.signal,
    });
    if (response.status === 200 && response.url.split("?")[0] === start) {
      const text = await response.clone().text();
      if (
        /name="release" content="[a-f0-9]{14}"/.test(text) &&
        text.includes('id="front"') &&
        text.includes('src="./assets/index-') &&
        text.includes("</html>")
      )
        return response;
    }
  } catch {
    // Offline, timed out or redirected to a Wi-Fi sign-in page.
  } finally {
    clearTimeout(limit);
  }
  return fallback;
}
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(scope)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(id);
      const target = req.url.split("?")[0] === index ? scope : req;
      const current = await cache.match(target, options);
      if (current) {
        if (
          req.mode === "navigate" &&
          req.url.split("?")[0] === start &&
          new URL(req.url).searchParams.get("roomBuild") !== revision
        )
          return openCurrent(req, current);
        return current;
      }
      if (req.url.startsWith(local("./assets/"))) {
        const previous = await caches.match(req, options);
        if (previous) return previous;
      }
      return fetch(req);
    })(),
  );
});
