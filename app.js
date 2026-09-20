/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   HITSS Tickets â€” Production Build (Obfuscated & Encrypted)
   Protected with SHA-256 Auth & Hex Obfuscation
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
(function(){
var _0x5a1b = [
/* ──────────────────────────────────────────────
   HITSS Tickets — App Logic v7
   ────────────────────────────────────────────── */

// ════════════════════════════════
//  MODELOS
// ════════════════════════════════
const MODELOS = {
  hfc:  [229 _0x5a1b[229],230 _0x5a1b[230],231 _0x5a1b[231],232 _0x5a1b[232],233 _0x5a1b[233],234 _0x5a1b[234],235 _0x5a1b[235]],
  ftth: [236 _0x5a1b[236],237 _0x5a1b[237],238 _0x5a1b[238],239 _0x5a1b[239],240 _0x5a1b[240],241 _0x5a1b[241]],
};

// Decos: IPTV (ambas techs) + exclusivos HFC
const MODELOS_DECO = {
  iptv: [242 _0x5a1b[242],243 _0x5a1b[243]],
  hfc:  [244 _0x5a1b[244],245 _0x5a1b[245],246 _0x5a1b[246]],
};

// Repetidores WiFi
const MODELOS_REPETIDOR = [
  247 _0x5a1b[247],
  248 _0x5a1b[248]
];

// ════════════════════════════════
//  GESTIONES ESTÁNDAR
// ════════════════════════════════
const GESTIONES = {
  activacion:          { titulo:249 _0x5a1b[249],          labelEquipo:250 _0x5a1b[250],             labelEstado:251 _0x5a1b[251],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  migracion:           { titulo:252 _0x5a1b[252],           labelEquipo:253 _0x5a1b[253],             labelEstado:254 _0x5a1b[254],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  cambio_plan:         { titulo:255 _0x5a1b[255],      labelEquipo:256 _0x5a1b[256],             labelEstado:257 _0x5a1b[257],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  traslado_externo:    { titulo:258 _0x5a1b[258],    labelEquipo:259 _0x5a1b[259],             labelEstado:260 _0x5a1b[260],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  reenvio_senal:       { titulo:261 _0x5a1b[261],    labelEquipo:262 _0x5a1b[262], labelEstado:263 _0x5a1b[263], mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  activacion_mesh:     { titulo:264 _0x5a1b[264],     labelEquipo:null,                          labelEstado:265 _0x5a1b[265],      mostrarEquipo:false, mostrarMesh:true,  mostrarAgregar:false },
  codigo_autorizacion: { titulo:266 _0x5a1b[266], labelEquipo:267 _0x5a1b[267],           labelEstado:268 _0x5a1b[268],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  cambio_equipo:       { titulo:269 _0x5a1b[269],    labelEquipo:270 _0x5a1b[270],    labelEstado:271 _0x5a1b[271],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  sot_mantto:          { titulo:272 _0x5a1b[272],        labelEquipo:273 _0x5a1b[273],             labelEstado:274 _0x5a1b[274],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
  cambio_plano:        { titulo:275 _0x5a1b[275],     labelEquipo:276 _0x5a1b[276],             labelEstado:277 _0x5a1b[277],      mostrarEquipo:true,  mostrarMesh:false, mostrarAgregar:true  },
};

// ════════════════════════════════
//  DERIVACION PEXT HFC SUBTIPOS
// ════════════════════════════════
const DERIVACION_PEXT_HFC_SUBTIPOS = {
  278 _0x5a1b[278]: {
    campos: [
      { key:279 _0x5a1b[279], key2:280 _0x5a1b[280], type:281 _0x5a1b[281], label:282 _0x5a1b[282],  pre1:283 _0x5a1b[283], pre2:284 _0x5a1b[284] },
      { key:285 _0x5a1b[285],  key2:286 _0x5a1b[286],  type:287 _0x5a1b[287], label:288 _0x5a1b[288],   pre1:289 _0x5a1b[289], pre2:290 _0x5a1b[290] },
      { key:291 _0x5a1b[291],    label:292 _0x5a1b[292],            type:293 _0x5a1b[293], ph:294 _0x5a1b[294] },
      { key:295 _0x5a1b[295],      label:296 _0x5a1b[296],      type:297 _0x5a1b[297], ph:298 _0x5a1b[298] },
      { key:299 _0x5a1b[299],  label:300 _0x5a1b[300],         type:301 _0x5a1b[301] },
      { key:302 _0x5a1b[302], key2:303 _0x5a1b[303], type:304 _0x5a1b[304], label:305 _0x5a1b[305], pre1:306 _0x5a1b[306], pre2:307 _0x5a1b[307] },
      { key:308 _0x5a1b[308],     label:309 _0x5a1b[309],                 type:310 _0x5a1b[310] },
      { key:311 _0x5a1b[311], label:312 _0x5a1b[312],             type:313 _0x5a1b[313] },
      { key:314 _0x5a1b[314],  label:315 _0x5a1b[315],          type:316 _0x5a1b[316] },
      { key:317 _0x5a1b[317],  label:318 _0x5a1b[318],          type:319 _0x5a1b[319] },
      { key:320 _0x5a1b[320],       label:321 _0x5a1b[321],                   type:322 _0x5a1b[322] },
    ],
    tmpl: [
      323 _0x5a1b[323],
      324 _0x5a1b[324],
      325 _0x5a1b[325],
      326 _0x5a1b[326],
      327 _0x5a1b[327],
      328 _0x5a1b[328],
      329 _0x5a1b[329],
      330 _0x5a1b[330],
      331 _0x5a1b[331],
      332 _0x5a1b[332],
      333 _0x5a1b[333],
    ],
  },
  334 _0x5a1b[334]: {
    campos: [
      { key:335 _0x5a1b[335],  key2:336 _0x5a1b[336],  type:337 _0x5a1b[337], label:338 _0x5a1b[338], pre1:339 _0x5a1b[339], pre2:340 _0x5a1b[340] },
      { key:341 _0x5a1b[341], label:342 _0x5a1b[342],      type:343 _0x5a1b[343], ph:344 _0x5a1b[344] },
      { key:345 _0x5a1b[345], label:346 _0x5a1b[346], type:347 _0x5a1b[347] },
      { key:348 _0x5a1b[348],label:349 _0x5a1b[349],         type:350 _0x5a1b[350] },
      { key:351 _0x5a1b[351], key2:352 _0x5a1b[352], type:353 _0x5a1b[353], label:354 _0x5a1b[354], pre1:355 _0x5a1b[355], pre2:356 _0x5a1b[356] },
      { key:357 _0x5a1b[357],  label:358 _0x5a1b[358],        type:359 _0x5a1b[359] },
      { key:360 _0x5a1b[360],   label:361 _0x5a1b[361],    type:362 _0x5a1b[362] },
      { key:363 _0x5a1b[363], key2:364 _0x5a1b[364], type:365 _0x5a1b[365], label:366 _0x5a1b[366], pre1:367 _0x5a1b[367], pre2:368 _0x5a1b[368] },
      { key:369 _0x5a1b[369],      label:370 _0x5a1b[370],             type:371 _0x5a1b[371] },
      { key:372 _0x5a1b[372],   label:373 _0x5a1b[373],     type:374 _0x5a1b[374] },
      { key:375 _0x5a1b[375],   label:376 _0x5a1b[376],     type:377 _0x5a1b[377] },
      { key:378 _0x5a1b[378],        label:379 _0x5a1b[379], type:380 _0x5a1b[380], def:381 _0x5a1b[381] },
    ],
    tmpl: [
      382 _0x5a1b[382],
      383 _0x5a1b[383],
      384 _0x5a1b[384],
      385 _0x5a1b[385],
      386 _0x5a1b[386],
      387 _0x5a1b[387],
      388 _0x5a1b[388],
      389 _0x5a1b[389],
      390 _0x5a1b[390],
      391 _0x5a1b[391],
      392 _0x5a1b[392],
      393 _0x5a1b[393],
    ],
  },
  394 _0x5a1b[394]: {
    campos: [
      { key:395 _0x5a1b[395],    label:396 _0x5a1b[396],                     type:397 _0x5a1b[397] },
      { key:398 _0x5a1b[398], label:399 _0x5a1b[399],   type:400 _0x5a1b[400] },
      { key:401 _0x5a1b[401],     label:402 _0x5a1b[402], type:403 _0x5a1b[403] },
      { key:404 _0x5a1b[404], key2:405 _0x5a1b[405], type:406 _0x5a1b[406], label:407 _0x5a1b[407], pre1:408 _0x5a1b[408], pre2:409 _0x5a1b[409] },
      { key:410 _0x5a1b[410],  key2:411 _0x5a1b[411],  type:412 _0x5a1b[412], label:413 _0x5a1b[413],  pre1:414 _0x5a1b[414], pre2:415 _0x5a1b[415] },
      { key:416 _0x5a1b[416],  key2:417 _0x5a1b[417],  type:418 _0x5a1b[418], label:419 _0x5a1b[419],       pre1:420 _0x5a1b[420], pre2:421 _0x5a1b[421] },
      { key:422 _0x5a1b[422],  key2:423 _0x5a1b[423],  type:424 _0x5a1b[424], label:425 _0x5a1b[425], pre1:426 _0x5a1b[426], pre2:427 _0x5a1b[427] },
      { key:428 _0x5a1b[428],     label:429 _0x5a1b[429],           type:430 _0x5a1b[430], ph:431 _0x5a1b[431] },
      { key:432 _0x5a1b[432],  label:433 _0x5a1b[433],               type:434 _0x5a1b[434] },
      { key:435 _0x5a1b[435], key2:436 _0x5a1b[436], type:437 _0x5a1b[437], label:438 _0x5a1b[438], pre1:439 _0x5a1b[439], pre2:440 _0x5a1b[440] },
      { key:441 _0x5a1b[441],     label:442 _0x5a1b[442],                       type:443 _0x5a1b[443] },
      { key:444 _0x5a1b[444], label:445 _0x5a1b[445],                   type:446 _0x5a1b[446] },
      { key:447 _0x5a1b[447],  label:448 _0x5a1b[448],                type:449 _0x5a1b[449] },
      { key:450 _0x5a1b[450],  label:451 _0x5a1b[451],                type:452 _0x5a1b[452] },
      { key:453 _0x5a1b[453],       label:454 _0x5a1b[454],                         type:455 _0x5a1b[455] },
    ],
    tmpl: [
      456 _0x5a1b[456],
      457 _0x5a1b[457],
      458 _0x5a1b[458],
      459 _0x5a1b[459],
      460 _0x5a1b[460],
      461 _0x5a1b[461],
      462 _0x5a1b[462],
      463 _0x5a1b[463],
      464 _0x5a1b[464],
      465 _0x5a1b[465],
      466 _0x5a1b[466],
      467 _0x5a1b[467],
      468 _0x5a1b[468],
      469 _0x5a1b[469],
      470 _0x5a1b[470],
    ],
  },
  471 _0x5a1b[471]: {
    campos: [
      { key:472 _0x5a1b[472],  label:473 _0x5a1b[473],           type:474 _0x5a1b[474] },
      { key:475 _0x5a1b[475],      label:476 _0x5a1b[476],                type:477 _0x5a1b[477] },
      { key:478 _0x5a1b[478], label:479 _0x5a1b[479],           type:480 _0x5a1b[480] },
      { key:481 _0x5a1b[481],       label:482 _0x5a1b[482],                 type:483 _0x5a1b[483] },
      { key:484 _0x5a1b[484], key2:485 _0x5a1b[485], type:486 _0x5a1b[486], label:487 _0x5a1b[487], pre1:488 _0x5a1b[488], pre2:489 _0x5a1b[489] },
      { key:490 _0x5a1b[490],   label:491 _0x5a1b[491],       type:492 _0x5a1b[492] },
      { key:493 _0x5a1b[493],     label:494 _0x5a1b[494],               type:495 _0x5a1b[495] },
      { key:496 _0x5a1b[496],  label:497 _0x5a1b[497],            type:498 _0x5a1b[498] },
      { key:499 _0x5a1b[499], key2:500 _0x5a1b[500], type:501 _0x5a1b[501], label:502 _0x5a1b[502], pre1:503 _0x5a1b[503], pre2:504 _0x5a1b[504] },
      { key:505 _0x5a1b[505],  label:506 _0x5a1b[506],        type:507 _0x5a1b[507] },
      { key:508 _0x5a1b[508],  label:509 _0x5a1b[509],        type:510 _0x5a1b[510] },
      { key:511 _0x5a1b[511],  label:512 _0x5a1b[512],    type:513 _0x5a1b[513] },
      { key:514 _0x5a1b[514],   label:515 _0x5a1b[515],     type:516 _0x5a1b[516] },
      { key:517 _0x5a1b[517],       label:518 _0x5a1b[518],                 type:519 _0x5a1b[519] },
    ],
    tmpl: [
      520 _0x5a1b[520],
      521 _0x5a1b[521],
      522 _0x5a1b[522],
      523 _0x5a1b[523],
      524 _0x5a1b[524],
      525 _0x5a1b[525],
      526 _0x5a1b[526],
      527 _0x5a1b[527],
      528 _0x5a1b[528],
      529 _0x5a1b[529],
      530 _0x5a1b[530],
      531 _0x5a1b[531],
      532 _0x5a1b[532],
      533 _0x5a1b[533],
    ],
  },
};

// ════════════════════════════════
//  DERIVACION PEXT FTTH SUBTIPOS
// ════════════════════════════════
const DERIVACION_PEXT_FTTH_SUBTIPOS = {
  534 _0x5a1b[534]: {
    campos: [
      { key:535 _0x5a1b[535],        label:536 _0x5a1b[536],                type:537 _0x5a1b[537] },
      { key:538 _0x5a1b[538],      label:539 _0x5a1b[539],              type:540 _0x5a1b[540] },
      { key:541 _0x5a1b[541],        label:542 _0x5a1b[542],                type:543 _0x5a1b[543] },
      { key:544 _0x5a1b[544],label:545 _0x5a1b[545],        type:546 _0x5a1b[546] },
      { key:547 _0x5a1b[547],  label:548 _0x5a1b[548],       type:549 _0x5a1b[549] },
      { key:550 _0x5a1b[550], key2:551 _0x5a1b[551], type:552 _0x5a1b[552], label:553 _0x5a1b[553], pre1:554 _0x5a1b[554], pre2:555 _0x5a1b[555] },
      { key:556 _0x5a1b[556],    label:557 _0x5a1b[557],   type:558 _0x5a1b[558] },
      { key:559 _0x5a1b[559], key2:560 _0x5a1b[560], type:561 _0x5a1b[561], label:562 _0x5a1b[562], pre1:563 _0x5a1b[563], pre2:564 _0x5a1b[564] },
      { key:565 _0x5a1b[565],   label:566 _0x5a1b[566],       type:567 _0x5a1b[567] },
      { key:568 _0x5a1b[568],   label:569 _0x5a1b[569],       type:570 _0x5a1b[570] },
      { key:571 _0x5a1b[571],        label:572 _0x5a1b[572],                type:573 _0x5a1b[573] },
    ],
    tmpl: [
      574 _0x5a1b[574],
      575 _0x5a1b[575],
      576 _0x5a1b[576],
      577 _0x5a1b[577],
      578 _0x5a1b[578],
      579 _0x5a1b[579],
      580 _0x5a1b[580],
      581 _0x5a1b[581],
      582 _0x5a1b[582],
      583 _0x5a1b[583],
      584 _0x5a1b[584],
      585 _0x5a1b[585],
    ],
  },
  586 _0x5a1b[586]: {
    campos: [
      { key:587 _0x5a1b[587],     label:588 _0x5a1b[588], type:589 _0x5a1b[589], options:[590 '',590 _0x5a1b[590],591 _0x5a1b[591],592 _0x5a1b[592]] },
      { key:593 _0x5a1b[593], label:594 _0x5a1b[594],       type:595 _0x5a1b[595] },
      { key:596 _0x5a1b[596],label:597 _0x5a1b[597],       type:598 _0x5a1b[598], ph:599 _0x5a1b[599],  def:600 _0x5a1b[600] },
      { key:601 _0x5a1b[601],      label:602 _0x5a1b[602],             type:603 _0x5a1b[603] },
      { key:604 _0x5a1b[604],label:605 _0x5a1b[605],    type:606 _0x5a1b[606] },
      { key:607 _0x5a1b[607],label:608 _0x5a1b[608],   type:609 _0x5a1b[609] },
      { key:610 _0x5a1b[610],  label:611 _0x5a1b[611], type:612 _0x5a1b[612], ph:613 _0x5a1b[613], def:614 _0x5a1b[614] },
      { key:615 _0x5a1b[615],  label:616 _0x5a1b[616],   type:617 _0x5a1b[617] },
      { key:618 _0x5a1b[618], key2:619 _0x5a1b[619], type:620 _0x5a1b[620], label:621 _0x5a1b[621], pre1:622 _0x5a1b[622], pre2:623 _0x5a1b[623] },
      { key:624 _0x5a1b[624],    label:625 _0x5a1b[625],            type:626 _0x5a1b[626] },
      { key:627 _0x5a1b[627], label:628 _0x5a1b[628],         type:629 _0x5a1b[629] },
      { key:630 _0x5a1b[630], label:631 _0x5a1b[631],     type:632 _0x5a1b[632] },
      { key:633 _0x5a1b[633], label:634 _0x5a1b[634],     type:635 _0x5a1b[635] },
      { key:636 _0x5a1b[636],      label:637 _0x5a1b[637],              type:638 _0x5a1b[638] },
    ],
    tmpl: [
      639 _0x5a1b[639],
      640 _0x5a1b[640],
      641 _0x5a1b[641],
      642 _0x5a1b[642],
      643 _0x5a1b[643],
      644 _0x5a1b[644],
      645 _0x5a1b[645],
      646 _0x5a1b[646],
      647 _0x5a1b[647],
      648 _0x5a1b[648],
      649 _0x5a1b[649],
      650 _0x5a1b[650],
      651 _0x5a1b[651],
      652 _0x5a1b[652],
    ],
  },
};

// ════════════════════════════════
//  RECHAZOS TÉCNICOS SUBTIPOS
// ════════════════════════════════
const RECHAZO_SUBTIPOS = {
  653 _0x5a1b[653]: {
    campos: [
      { key:654 _0x5a1b[654],       label:655 _0x5a1b[655],         type:656 _0x5a1b[656], ph:657 _0x5a1b[657] },
      { key:658 _0x5a1b[658],label:659 _0x5a1b[659],type:660 _0x5a1b[660], options:[661 '',661 _0x5a1b[661],662 _0x5a1b[662]] },
      { key:663 _0x5a1b[663],    label:664 _0x5a1b[664],type:665 _0x5a1b[665], options:[666 '',666 _0x5a1b[666],667 _0x5a1b[667]] },
      { key:668 _0x5a1b[668],         label:669 _0x5a1b[669],            type:670 _0x5a1b[670] },
      { key:671 _0x5a1b[671],     label:672 _0x5a1b[672],    type:673 _0x5a1b[673] },
      { key:674 _0x5a1b[674],     label:675 _0x5a1b[675],type:676 _0x5a1b[676] },
      { key:677 _0x5a1b[677], label:678 _0x5a1b[678], type:679 _0x5a1b[679], def:680 _0x5a1b[680] },
    ],
    tmpl: [
      681 _0x5a1b[681],
      682 _0x5a1b[682],
      683 _0x5a1b[683],
      684 _0x5a1b[684],
      685 _0x5a1b[685],
      686 _0x5a1b[686],
      687 _0x5a1b[687],
      688 _0x5a1b[688],
      689 _0x5a1b[689],
      690 _0x5a1b[690],
      691 _0x5a1b[691],
      692 _0x5a1b[692],
      693 _0x5a1b[693],
    ],
  },
  694 _0x5a1b[694]: {
    campos: [
      { key:695 _0x5a1b[695],       label:696 _0x5a1b[696],          type:697 _0x5a1b[697], ph:698 _0x5a1b[698] },
      { key:699 _0x5a1b[699],label:700 _0x5a1b[700], type:701 _0x5a1b[701], options:[702 '',702 _0x5a1b[702],703 _0x5a1b[703]] },
      { key:704 _0x5a1b[704],    label:705 _0x5a1b[705],type:706 _0x5a1b[706], options:[707 '',707 _0x5a1b[707],708 _0x5a1b[708],709 _0x5a1b[709]] },
      { key:710 _0x5a1b[710],     label:711 _0x5a1b[711],    type:712 _0x5a1b[712] },
      { key:713 _0x5a1b[713],     label:714 _0x5a1b[714],type:715 _0x5a1b[715] },
      { key:716 _0x5a1b[716], label:717 _0x5a1b[717], type:718 _0x5a1b[718], def:719 _0x5a1b[719] },
    ],
    tmpl: [
      720 _0x5a1b[720],
      721 _0x5a1b[721],
      722 _0x5a1b[722],
      723 _0x5a1b[723],
      724 _0x5a1b[724],
      725 _0x5a1b[725],
      726 _0x5a1b[726],
      727 _0x5a1b[727],
      728 _0x5a1b[728],
      729 _0x5a1b[729],
      730 _0x5a1b[730],
      731 _0x5a1b[731],
    ],
  },
  732 _0x5a1b[732]: {
    campos: [
      { key:733 _0x5a1b[733],       label:734 _0x5a1b[734],          type:735 _0x5a1b[735], ph:736 _0x5a1b[736] },
      { key:737 _0x5a1b[737],label:738 _0x5a1b[738], type:739 _0x5a1b[739], options:[740 '',740 _0x5a1b[740],741 _0x5a1b[741]] },
      { key:742 _0x5a1b[742],     label:743 _0x5a1b[743],         type:744 _0x5a1b[744] },
      { key:745 _0x5a1b[745],     label:746 _0x5a1b[746],    type:747 _0x5a1b[747] },
      { key:748 _0x5a1b[748],     label:749 _0x5a1b[749],type:750 _0x5a1b[750] },
      { key:751 _0x5a1b[751], label:752 _0x5a1b[752], type:753 _0x5a1b[753], def:754 _0x5a1b[754] },
    ],
    tmpl: [
      755 _0x5a1b[755],
      756 _0x5a1b[756],
      757 _0x5a1b[757],
      758 _0x5a1b[758],
      759 _0x5a1b[759],
      760 _0x5a1b[760],
      761 _0x5a1b[761],
      762 _0x5a1b[762],
      763 _0x5a1b[763],
      764 _0x5a1b[764],
      765 _0x5a1b[765],
      766 _0x5a1b[766],
      767 _0x5a1b[767],
    ],
  },
  768 _0x5a1b[768]: {
    campos: [
      { key:769 _0x5a1b[769], key2:770 _0x5a1b[770], type:771 _0x5a1b[771], label:772 _0x5a1b[772], pre1:773 _0x5a1b[773], pre2:774 _0x5a1b[774] },
      { key:775 _0x5a1b[775],label:776 _0x5a1b[776], type:777 _0x5a1b[777], options:[778 '',778 _0x5a1b[778],779 _0x5a1b[779]] },
      { key:780 _0x5a1b[780],     label:781 _0x5a1b[781],    type:782 _0x5a1b[782] },
      { key:783 _0x5a1b[783],     label:784 _0x5a1b[784],type:785 _0x5a1b[785] },
      { key:786 _0x5a1b[786], label:787 _0x5a1b[787], type:788 _0x5a1b[788], def:789 _0x5a1b[789] },
    ],
    tmpl: [
      790 _0x5a1b[790],
      791 _0x5a1b[791],
      792 _0x5a1b[792],
      793 _0x5a1b[793],
      794 _0x5a1b[794],
      795 _0x5a1b[795],
      796 _0x5a1b[796],
      797 _0x5a1b[797],
      798 _0x5a1b[798],
      799 _0x5a1b[799],
      800 _0x5a1b[800],
      801 _0x5a1b[801],
    ],
  },
};

// ════════════════════════════════
//  GESTIONES ESPECIALES
// ════════════════════════════════
const GESTIONES_ESPECIALES = {
  codigo_autorizacion: {
    titulo:802 _0x5a1b[802], header:803 _0x5a1b[803], realizadoPorSuffix:804 '',
    campos:[
      { key:804 _0x5a1b[804],  label:805 _0x5a1b[805],  type:806 _0x5a1b[806], ph:807 _0x5a1b[807] },
      { key:808 _0x5a1b[808],          label:809 _0x5a1b[809],             type:810 _0x5a1b[810] },
      { key:811 _0x5a1b[811],          label:812 _0x5a1b[812],             type:813 _0x5a1b[813], ph:814 _0x5a1b[814] },
      { key:815 _0x5a1b[815], label:816 _0x5a1b[816], type:817 _0x5a1b[817] },
    ],
  },
  cambio_equipo: {
    titulo:818 _0x5a1b[818], header:819 _0x5a1b[819], realizadoPorSuffix:820 '',
    campos:[
      { key:820 _0x5a1b[820], label:821 _0x5a1b[821],  type:822 _0x5a1b[822], ph:823 _0x5a1b[823] },
      { key:824 _0x5a1b[824],     label:825 _0x5a1b[825],   type:826 _0x5a1b[826] },
      { key:827 _0x5a1b[827], label:828 _0x5a1b[828], type:829 _0x5a1b[829], ph:830 _0x5a1b[830] },
      { key:831 _0x5a1b[831],     label:832 _0x5a1b[832], type:833 _0x5a1b[833] },
      { key:834 _0x5a1b[834],  label:835 _0x5a1b[835],  type:836 _0x5a1b[836], ph:837 _0x5a1b[837] },
      { key:838 _0x5a1b[838],        label:839 _0x5a1b[839],      type:840 _0x5a1b[840] },
      { key:841 _0x5a1b[841],         label:842 _0x5a1b[842], type:843 _0x5a1b[843], options:[844 '', 844 _0x5a1b[844], 845 _0x5a1b[845], 846 _0x5a1b[846], 847 _0x5a1b[847]] },
    ],
  },
  sot_mantto: {
    titulo:848 _0x5a1b[848], header:849 _0x5a1b[849], realizadoPorSuffix:850 '',
    campos:[
      { key:850 _0x5a1b[850], label:851 _0x5a1b[851], type:852 _0x5a1b[852], options:[853 '',853 _0x5a1b[853],854 _0x5a1b[854],855 _0x5a1b[855]], onchange:856 _0x5a1b[856] },
      { key:857 _0x5a1b[857],   label:858 _0x5a1b[858],    type:859 _0x5a1b[859], ph:860 _0x5a1b[860], grupo:861 _0x5a1b[861] },
      { key:862 _0x5a1b[862],       label:863 _0x5a1b[863],             type:864 _0x5a1b[864], grupo:865 _0x5a1b[865] },
      { key:866 _0x5a1b[866], label:867 _0x5a1b[867], type:868 _0x5a1b[868], ph:869 _0x5a1b[869],            grupo:870 _0x5a1b[870] },
      { key:871 _0x5a1b[871],  label:872 _0x5a1b[872],  type:873 _0x5a1b[873], ph:874 _0x5a1b[874] },
      { key:875 _0x5a1b[875], label:876 _0x5a1b[876], type:877 _0x5a1b[877], ph:878 _0x5a1b[878] },
    ],
  },
  cambio_plano: {
    titulo:879 _0x5a1b[879], header:880 _0x5a1b[880], realizadoPorSuffix:881 _0x5a1b[881],
    campos:[
      { key:882 _0x5a1b[882], label:883 _0x5a1b[883],     type:884 _0x5a1b[884],  ph:885 _0x5a1b[885] },
      { key:886 _0x5a1b[886],     label:887 _0x5a1b[887], type:888 _0x5a1b[888],  ph:889 _0x5a1b[889] },
    ],
  },
  activacion_plume: {
    titulo: 890 _0x5a1b[890], header: 891 _0x5a1b[891], realizadoPorSuffix: 892 '',
    campos: [
      { key: 892 _0x5a1b[892],    label: 893 _0x5a1b[893],                   type: 894 _0x5a1b[894], ph: 895 _0x5a1b[895] },
      { key: 896 'sn',     label: 896 _0x5a1b[896],  type: 897 _0x5a1b[897], ph: 898 _0x5a1b[898] },
      { key: 899 _0x5a1b[899], label: 900 _0x5a1b[900],                type: 901 _0x5a1b[901], ph: 902 _0x5a1b[902] },
      { key: 903 _0x5a1b[903], label: 904 _0x5a1b[904],                type: 905 _0x5a1b[905], options: [906 '', 906 _0x5a1b[906], 907 _0x5a1b[907], 908 _0x5a1b[908], 909 _0x5a1b[909]] }
    ]
  },
  // Custom rendered types (no campos array)
  cintillos_ftth:       { titulo:910 _0x5a1b[910], realizadoPorSuffix:911 '' },
  cintillos_hfc:        { titulo:911 _0x5a1b[911],  realizadoPorSuffix:912 '' },
  derivacion_pext_hfc:  { titulo:912 _0x5a1b[912],  header:913 _0x5a1b[913], realizadoPorSuffix:914 '' },
  derivacion_pext_ftth: { titulo:914 _0x5a1b[914], header:915 _0x5a1b[915], realizadoPorSuffix:916 '' },
  rechazo_tecnico:      { titulo:916 _0x5a1b[916], header:917 _0x5a1b[917], realizadoPorSuffix:918 '' },
};

// ════════════════════════════════
//  HELPERS DE TIPO
// ════════════════════════════════
function esEspecial(tipo) { return tipo in GESTIONES_ESPECIALES; }
function esEstandar(tipo) { return tipo in GESTIONES; }
function esCintillo(tipo) { return tipo === 918 _0x5a1b[918] || tipo === 919 _0x5a1b[919]; }
function esPext(tipo)     { return tipo === 920 _0x5a1b[920] || tipo === 921 _0x5a1b[921]; }
function esRechazo(tipo)  { return tipo === 922 _0x5a1b[922]; }

// ════════════════════════════════
//  DATA STORE
// ════════════════════════════════
let secciones     = [];
let seccionActiva = 0;
let eqCounter     = 0;
let fatCounter    = 0;
let tapCounter    = 0;
let cintCounter   = 0;

// ════════════════════════════════
//  PERFIL DE USUARIO / ASESOR
// ════════════════════════════════
function getStoredUserName() {
  return (localStorage.getItem(923 _0x5a1b[923]) || 924 '').toUpperCase().trim();
}

function getStoredUserE() {
  return (localStorage.getItem(924 _0x5a1b[924]) || 925 '').toUpperCase().trim();
}

function checkInitialUserProfile() {
  const savedName = localStorage.getItem(925 _0x5a1b[925]);
  const savedE    = localStorage.getItem(926 _0x5a1b[926]);
  updateHeaderProfileDisplay();
  if (!savedName || !savedE) {
    setTimeout(() => openUserProfileModal(), 300);
  }
}

function updateHeaderProfileDisplay() {
  const name = getStoredUserName();
  const euser = getStoredUserE();
  const hdrEl = g(927 _0x5a1b[927]);
  if (hdrEl) {
    if (name && euser) {
      hdrEl.textContent = `${name} (${euser})`;
    } else if (name) {
      hdrEl.textContent = name;
    } else {
      hdrEl.textContent = 928 _0x5a1b[928];
    }
  }
}

function openUserProfileModal() {
  const m = g(929 _0x5a1b[929]);
  if (!m) return;
  const pName = g(930 _0x5a1b[930]);
  const pE = g(931 _0x5a1b[931]);
  if (pName) pName.value = getStoredUserName();
  if (pE) pE.value = getStoredUserE();
  m.classList.remove(932 _0x5a1b[932]);
}

function closeUserProfileModal() {
  const m = g(933 _0x5a1b[933]);
  if (m) m.classList.add(934 _0x5a1b[934]);
}

function saveUserProfile(e) {
  if (e) e.preventDefault();
  const name = gv(935 _0x5a1b[935]).trim().toUpperCase();
  const euser = gv(936 _0x5a1b[936]).trim().toUpperCase();

  if (!name || !euser) {
    alert(937 _0x5a1b[937]);
    return;
  }

  localStorage.setItem(938 _0x5a1b[938], name);
  localStorage.setItem(939 _0x5a1b[939], euser);

  // Actualizar inputs en pantalla
  sv(940 _0x5a1b[940], name);
  sv(941 _0x5a1b[941], euser);

  // Actualizar objeto sección activa
  if (secciones.length > 0) {
    secciones[seccionActiva].realizadoPor = name;
  }

  updateHeaderProfileDisplay();
  closeUserProfileModal();

  if (typeof mostrarAvisoSerial === 942 _0x5a1b[942]) {
    mostrarAvisoSerial(`👤 Perfil guardado: ${name} (${euser})`);
  }
}

function crearSeccion() {
  return {
    id: Date.now() + Math.random(),
    numero: 943 '',
    tipoGestion: 943 '',
    tecnologia: 943 '',
    nTicket: 943 '',
    equipoActivado: 943 '', modeloEquipo: 943 '',
    repetidorActivado: 943 '', modeloRepetidor: 943 '',
    equiposAdicionales: [],
    estado: 943 '', observaciones: 943 '',
    camposPersonalizados: {},
    realizadoPor: getStoredUserName(),
    notas: 943 '', plantillaGenerada: 943 '',
  };
}

// ════════════════════════════════
//  PERSISTENCIA EN LOCALSTORAGE (F5)
// ════════════════════════════════
function guardarSeccionesStorage() {
  try {
    localStorage.setItem(943 _0x5a1b[943], JSON.stringify(secciones));
    localStorage.setItem(944 _0x5a1b[944], String(seccionActiva));
  } catch (e) {
    console.warn(945 _0x5a1b[945], e);
  }
}

function cargarSeccionesStorage() {
  try {
    const raw = localStorage.getItem(946 _0x5a1b[946]);
    const rawAct = localStorage.getItem(947 _0x5a1b[947]);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length > 0) {
        secciones = arr;
        const act = parseInt(rawAct, 10);
        seccionActiva = (!isNaN(act) && act >= 0 && act < secciones.length) ? act : 0;
        return true;
      }
    }
  } catch (e) {
    console.warn(948 _0x5a1b[948], e);
  }
  return false;
}

// ════════════════════════════════
//  SISTEMA DE SEGURIDAD / CONTRASEÑA DE ACCESO
// ════════════════════════════════
const DEFAULT_PASS_HASH = 949 _0x5a1b[949];

async function getSha256(str) {
  const enc = new TextEncoder().encode(str);
  const buf = await crypto.subtle.digest(950 _0x5a1b[950], enc);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, 951 '0')).join(951 '');
}

function getStoredPassHash() {
  return localStorage.getItem(951 _0x5a1b[951]) || DEFAULT_PASS_HASH;
}

function checkAppLockState() {
  const isUnlocked = sessionStorage.getItem(952 _0x5a1b[952]) === 953 _0x5a1b[953];
  const lockEl = g(954 _0x5a1b[954]);
  if (lockEl) {
    if (isUnlocked) {
      lockEl.classList.add(955 _0x5a1b[955]);
    } else {
      lockEl.classList.remove(956 _0x5a1b[956]);
      const passInp = g(957 _0x5a1b[957]);
      if (passInp) setTimeout(() => passInp.focus(), 200);
    }
  }
}

async function verificarContrasenaApp(e) {
  if (e) e.preventDefault();
  const val = gv(958 _0x5a1b[958]).trim();
  const hash = await getSha256(val);
  const targetHash = getStoredPassHash();

  if (hash === targetHash) {
    sessionStorage.setItem(959 _0x5a1b[959], 960 _0x5a1b[960]);
    const lockEl = g(961 _0x5a1b[961]);
    if (lockEl) lockEl.classList.add(962 _0x5a1b[962]);
    const errEl = g(963 _0x5a1b[963]);
    if (errEl) errEl.classList.add(964 _0x5a1b[964]);
    if (typeof mostrarAvisoSerial === 965 _0x5a1b[965]) {
      mostrarAvisoSerial(966 _0x5a1b[966]);
    }
  } else {
    const errEl = g(967 _0x5a1b[967]);
    if (errEl) errEl.classList.remove(968 _0x5a1b[968]);
    const passInp = g(969 _0x5a1b[969]);
    if (passInp) { passInp.value = 970 ''; passInp.focus(); }
  }
}

function bloquearPantallaApp() {
  sessionStorage.removeItem(970 _0x5a1b[970]);
  checkAppLockState();
  if (typeof mostrarAvisoSerial === 971 _0x5a1b[971]) {
    mostrarAvisoSerial(972 _0x5a1b[972]);
  }
}

function abrirModalCambiarClave() {
  const m = g(973 _0x5a1b[973]);
  if (m) {
    sv(974 _0x5a1b[974], 975 '');
    sv(975 _0x5a1b[975], 976 '');
    m.classList.remove(976 _0x5a1b[976]);
  }
}

function cerrarModalCambiarClave() {
  const m = g(977 _0x5a1b[977]);
  if (m) m.classList.add(978 _0x5a1b[978]);
}

async function guardarNuevaClaveApp(e) {
  if (e) e.preventDefault();
  const actualVal = gv(979 _0x5a1b[979]).trim();
  const nuevaVal = gv(980 _0x5a1b[980]).trim();

  const actualHash = await getSha256(actualVal);
  if (actualHash !== getStoredPassHash()) {
    alert(981 _0x5a1b[981]);
    return;
  }

  if (nuevaVal.length < 4) {
    alert(982 _0x5a1b[982]);
    return;
  }

  const nuevaHash = await getSha256(nuevaVal);
  localStorage.setItem(983 _0x5a1b[983], nuevaHash);
  cerrarModalCambiarClave();

  if (typeof mostrarAvisoSerial === 984 _0x5a1b[984]) {
    mostrarAvisoSerial(985 _0x5a1b[985]);
  }
}

// ════════════════════════════════
//  INIT / SECCIONES
// ════════════════════════════════
function inicializar() {
  checkAppLockState();
  const loaded = cargarSeccionesStorage();
  if (!loaded) {
    secciones.push(crearSeccion());
    seccionActiva = 0;
  }
  renderSidebar();
  cargarSeccion(seccionActiva);
  initCuentas();
  initCodeGenerator();
  setupNotesSmartPaste();
  checkInitialUserProfile();

  // Guardar formulario automáticamente ante cualquier cambio
  const formEl = g(986 _0x5a1b[986]);
  if (formEl) {
    formEl.addEventListener(987 _0x5a1b[987], () => guardarFormActual());
    formEl.addEventListener(988 _0x5a1b[988], () => guardarFormActual());
  }
  const notasEl = g(989 _0x5a1b[989]);
  if (notasEl) {
    notasEl.addEventListener(990 _0x5a1b[990], () => guardarFormActual());
  }
}

function nuevaSeccion() {
  guardarFormActual();
  secciones.push(crearSeccion());
  renderSidebar();
  cambiarSeccion(secciones.length - 1);
  guardarSeccionesStorage();
}

function cambiarSeccion(idx) {
  guardarFormActual();
  seccionActiva = idx;
  cargarSeccion(idx);
  renderSidebar();
  guardarSeccionesStorage();
}

// ════════════════════════════════
//  GUARDAR FORM → OBJETO
// ════════════════════════════════
function guardarFormActual() {
  if (secciones.length === 0) return;
  const s = secciones[seccionActiva];
  s.numero       = gv(991 _0x5a1b[991]).trim();
  s.tipoGestion  = gv(992 _0x5a1b[992]);
  s.nTicket      = gv(993 _0x5a1b[993]);
  s.realizadoPor = gv(994 _0x5a1b[994]);
  s.notas        = gv(995 _0x5a1b[995]);

  if (s.tipoGestion === 996 _0x5a1b[996]) {
    guardarCintillosFTTH(s);
  } else if (s.tipoGestion === 997 _0x5a1b[997]) {
    guardarCintillosHFC(s);
  } else if (esEspecial(s.tipoGestion)) {
    guardarCamposCustom(s);
  } else if (esEstandar(s.tipoGestion)) {
    // Read modelo: if manual option selected, read from text input
    const rawModelo = gv(998 _0x5a1b[998]);
    s.modeloEquipo  = rawModelo === 999 _0x5a1b[999] ? gv(1000 _0x5a1b[1000]) : rawModelo;
    s.equipoActivado    = gv(1001 _0x5a1b[1001]);
    s.repetidorActivado = gv(1002 _0x5a1b[1002]);

    // Read modeloRepetidor select & manual fallback
    const rawRepMod = gv(1003 _0x5a1b[1003]);
    s.modeloRepetidor = (rawRepMod === 1004 _0x5a1b[1004]) ? gv(1005 _0x5a1b[1005]) : rawRepMod;

    // Read estado select & manual fallback
    const rawEstado = gv(1006 _0x5a1b[1006]);
    s.estado = (rawEstado === 1007 _0x5a1b[1007]) ? gv(1008 _0x5a1b[1008]) : rawEstado;

    s.observaciones     = gv(1009 _0x5a1b[1009]);
    const ab = document.querySelector(1010 _0x5a1b[1010]);
    s.tecnologia = ab ? ab.dataset.tech : 1011 '';
    s.equiposAdicionales = capturarEquiposDOM();
  }

  guardarSeccionesStorage();
}

function guardarCamposCustom(s) {
  s.camposPersonalizados = s.camposPersonalizados || {};
  document.querySelectorAll(1011 _0x5a1b[1011]).forEach(el => {
    if (el.id.endsWith(1012 _0x5a1b[1012])) return;
    const key = el.id.replace(1013 _0x5a1b[1013], 1014 '');
    if (el.tagName === 1014 _0x5a1b[1014] && el.value === 1015 _0x5a1b[1015]) {
      const manEl = g(`cesp_${key}_manual`);
      s.camposPersonalizados[key] = manEl ? manEl.value : 1016 '';
    } else {
      s.camposPersonalizados[key] = el.value;
    }
  });
}

function capturarEquiposDOM() {
  const r = [];
  document.querySelectorAll(1016 _0x5a1b[1016]).forEach(b => {
    const modSel = b.querySelector(1017 _0x5a1b[1017]);
    const modMan = b.querySelector(1018 _0x5a1b[1018]);
    // If 1 _0x5a1b[1] selected, use the text input value
    const modelo = (modSel?.value === 1019 _0x5a1b[1019]) ? (modMan?.value || 1020 '') : (modSel?.value || 1020 '');
    r.push({ uid:b.dataset.uid, tipo:b.dataset.tipo, equipo:b.querySelector(1020 _0x5a1b[1020])?.value||1021 '', modelo });
  });
  return r;
}

// ════════════════════════════════
//  CARGAR OBJETO → FORM
// ════════════════════════════════
function cargarSeccion(idx) {
  const s = secciones[idx];
  g(1021 _0x5a1b[1021]).value = s.numero;
  sv(1022 _0x5a1b[1022], s.tipoGestion);
  sv(1023 _0x5a1b[1023],     s.nTicket);
  sv(1024 _0x5a1b[1024], s.realizadoPor || getStoredUserName());
  sv(1025 _0x5a1b[1025],  s.notas);

  if (esEspecial(s.tipoGestion)) {
    ocultarBloquesEstandar();
    renderFormEspecial(s.tipoGestion, s.camposPersonalizados || {});
    show(1026 _0x5a1b[1026]); show(1027 _0x5a1b[1027]);
  } else {
    hide(1028 _0x5a1b[1028]); g(1029 _0x5a1b[1029]).innerHTML = 1030 '';
    aplicarVisibilidad(s.tipoGestion);

    sv(1030 _0x5a1b[1030], s.equipoActivado);
    sv(1031 _0x5a1b[1031], s.repetidorActivado);

    resetTechBtns();
    if (s.tecnologia) {
      setTech(s.tecnologia, false);
    } else {
      populateModelosSelect(s.tipoGestion, 1032 '');
    }

    // Restore modeloEquipo select & manual fallback
    const storedModel = s.modeloEquipo || 1032 '';
    const modSel = g(1032 _0x5a1b[1032]);
    const modMan = g(1033 _0x5a1b[1033]);
    if (modSel && storedModel) {
      const isInList = Array.from(modSel.options).some(o => o.value === storedModel && o.value !== 1034 '' && o.value !== 1034 _0x5a1b[1034]);
      if (isInList) {
        modSel.value = storedModel;
        if (modMan) modMan.classList.add(1035 _0x5a1b[1035]);
      } else {
        modSel.value = 1036 _0x5a1b[1036];
        if (modMan) { modMan.value = storedModel; modMan.classList.remove(1037 _0x5a1b[1037]); }
      }
    }

    // Cargar modeloRepetidor select & manual text input
    const knownRepMods = [1038 _0x5a1b[1038], 1039 _0x5a1b[1039]];
    const repModVal = s.modeloRepetidor || 1040 '';
    const isManRep = repModVal !== 1040 '' && !knownRepMods.includes(repModVal);
    if (g(1040 _0x5a1b[1040])) sv(1041 _0x5a1b[1041], isManRep ? 1042 _0x5a1b[1042] : repModVal);
    const manRep = g(1043 _0x5a1b[1043]);
    if (manRep) {
      manRep.value = isManRep ? repModVal : 1044 '';
      if (isManRep) manRep.classList.remove(1044 _0x5a1b[1044]);
      else manRep.classList.add(1045 _0x5a1b[1045]);
    }

    // Cargar estado select & manual text input
    const knownEstados = [1046 _0x5a1b[1046], 1047 _0x5a1b[1047], 1048 _0x5a1b[1048], 1049 _0x5a1b[1049]];
    const estVal = s.estado || 1050 '';
    const isManEst = estVal !== 1050 '' && !knownEstados.includes(estVal);
    if (g(1050 _0x5a1b[1050])) sv(1051 _0x5a1b[1051], isManEst ? 1052 _0x5a1b[1052] : estVal);
    const manEst = g(1053 _0x5a1b[1053]);
    if (manEst) {
      manEst.value = isManEst ? estVal : 1054 '';
      if (isManEst) manEst.classList.remove(1054 _0x5a1b[1054]);
      else manEst.classList.add(1055 _0x5a1b[1055]);
    }

    sv(1056 _0x5a1b[1056], s.observaciones);
    g(1057 _0x5a1b[1057]).innerHTML = 1058 '';
    s.equiposAdicionales.forEach(eq => renderEqAdicional(eq.tipo, eq.uid, eq.equipo, eq.modelo));
  }

  actualizarBadge(s.tipoGestion);

  if (s.plantillaGenerada) {
    g(1058 _0x5a1b[1058]).textContent = s.plantillaGenerada;
    hide(1059 _0x5a1b[1059]); show(1060 _0x5a1b[1060]); g(1061 _0x5a1b[1061]).disabled = false;
  } else {
    show(1062 _0x5a1b[1062]); hide(1063 _0x5a1b[1063]); g(1064 _0x5a1b[1064]).disabled = true;
  }
  hide(1065 _0x5a1b[1065]);
}

function ocultarBloquesEstandar() {
  [1066 _0x5a1b[1066],1067 _0x5a1b[1067],1068 _0x5a1b[1068],1069 _0x5a1b[1069],1070 _0x5a1b[1070]].forEach(hide);
  g(1071 _0x5a1b[1071]).innerHTML = 1072 '';
  const modMan = g(1072 _0x5a1b[1072]); if (modMan) modMan.classList.add(1073 _0x5a1b[1073]);
  resetTechBtns();
}

// ════════════════════════════════
//  CAMBIO TIPO ── FIX: guardar tipoGestion antes de cambiar
// ════════════════════════════════
function onTipoChange() {
  const tipo = gv(1074 _0x5a1b[1074]);

  // 1) Save datos del tipo ANTERIOR si era especial
  if (secciones.length > 0) {
    const prevTipo = secciones[seccionActiva].tipoGestion;
    if (prevTipo === 1075 _0x5a1b[1075]) guardarCintillosFTTH(secciones[seccionActiva]);
    else if (prevTipo === 1076 _0x5a1b[1076]) guardarCintillosHFC(secciones[seccionActiva]);
    else if (esEspecial(prevTipo)) guardarCamposCustom(secciones[seccionActiva]);
    // 2) Actualizar tipo en la sección AHORA para que los helpers del render lo vean correctamente
    secciones[seccionActiva].tipoGestion = tipo;
  }

  if (esEspecial(tipo)) {
    ocultarBloquesEstandar();
    hide(1077 _0x5a1b[1077]);
    const vals = secciones.length > 0 ? (secciones[seccionActiva].camposPersonalizados || {}) : {};
    renderFormEspecial(tipo, vals);
    show(1078 _0x5a1b[1078]); show(1079 _0x5a1b[1079]);
  } else {
    hide(1080 _0x5a1b[1080]); g(1081 _0x5a1b[1081]).innerHTML = 1082 '';
    aplicarVisibilidad(tipo);
  }
  actualizarBadge(tipo);
  if (secciones.length > 0) secciones[seccionActiva].plantillaGenerada = 1082 '';
  hide(1082 _0x5a1b[1082]); show(1083 _0x5a1b[1083]); g(1084 _0x5a1b[1084]).disabled = true;
  renderSidebar();
}

// ════════════════════════════════
//  RENDER FORM ESPECIAL (dispatch)
// ════════════════════════════════
function renderFormEspecial(tipo, vals) {
  if (tipo === 1085 _0x5a1b[1085])        { renderFormCintillosFTTH(vals); return; }
  if (tipo === 1086 _0x5a1b[1086])         { renderFormCintillosHFC(vals);  return; }
  if (esPext(tipo))                     { renderFormDerivacionPext(tipo, vals); return; }
  if (esRechazo(tipo))                  { renderFormRechazo(vals); return; }

  // Genérico (codigo_autorizacion, cambio_equipo, sot_mantto, cambio_plano)
  const cfg = GESTIONES_ESPECIALES[tipo];
  if (!cfg || !cfg.campos) return;
  const area = g(1087 _0x5a1b[1087]);
  let html = 1088 _0x5a1b[1088];
  html += renderSubtipoCampos(cfg.campos, vals);
  html += 1089 _0x5a1b[1089];
  area.innerHTML = html;
  area.classList.remove(1090 _0x5a1b[1090]);
  if (tipo === 1091 _0x5a1b[1091]) onManttoMotivoChange();
}

// ════════════════════════════════
//  CONDICIONAL SOT MANTTO
// ════════════════════════════════
function onManttoMotivoChange() {
  const m = gv(1092 _0x5a1b[1092]);
  const ok = [1093 _0x5a1b[1093],1094 _0x5a1b[1094]].includes(m);
  document.querySelectorAll(1095 _0x5a1b[1095]).forEach(el =>
    ok ? el.classList.remove(1096 _0x5a1b[1096]) : el.classList.add(1097 _0x5a1b[1097]));
}

// ════════════════════════════════
//  ── CINTILLOS FTTH ──
// ════════════════════════════════
function renderFormCintillosFTTH(vals) {
  const plano = vals.plano !== undefined ? vals.plano : 1098 '';
  g(1098 _0x5a1b[1098]).innerHTML = `
    <div class=4 _0x5a1b[4]>
      <div class=5 _0x5a1b[5]>
        <label class=6 _0x5a1b[6]>🗺️ PLANO</label>
        <input type=7 _0x5a1b[7] id=8 _0x5a1b[8] value=9 _0x5a1b[9] placeholder=10 _0x5a1b[10] />
      </div>
      <div id=11 _0x5a1b[11]></div>
      <div class=12 _0x5a1b[12]><div class=13 _0x5a1b[13]>
        <button type=14 _0x5a1b[14] class=15 _0x5a1b[15] onclick=16 _0x5a1b[16]>📡 Agregar FAT</button>
      </div></div>
    </div>`;
  g(1099 _0x5a1b[1099]).classList.remove(1100 _0x5a1b[1100]);
  const items = vals.fat_items || [];
  if (items.length > 0) items.forEach(item => addFATItem(item));
  else addFATItem();
}

function addFATItem(data) {
  fatCounter++;
  const fatId  = `fat_${fatCounter}`;
  const numero = data?.numero || 1101 '';
  const status = data?.status || 1101 _0x5a1b[1101];
  const cints  = data?.cintillos || [];
  const div    = document.createElement(1102 _0x5a1b[1102]);
  div.className = 1103 _0x5a1b[1103]; div.dataset.fatId = fatId; div.dataset.status = status;
  div.innerHTML = `
    <div class=17 _0x5a1b[17]>
      <span class=18 _0x5a1b[18]>📡 FAT #</span>
      <input type=19 _0x5a1b[19] class=20 _0x5a1b[20] placeholder=21 "18" value=21 _0x5a1b[21] />
      <div class=22 _0x5a1b[22]>
        <button type=23 _0x5a1b[23] class=24 _0x5a1b[24] onclick=25 _0x5a1b[25]>SATURADO</button>
        <button type=26 _0x5a1b[26] class=27 _0x5a1b[27] onclick=28 _0x5a1b[28]>NO SATURADO</button>
      </div>
      <button type=29 _0x5a1b[29] class=30 _0x5a1b[30] onclick=31 _0x5a1b[31]>✕ Quitar</button>
    </div>
    <div class=32 _0x5a1b[32] id=33 _0x5a1b[33]>
      <div class=34 _0x5a1b[34] id=35 _0x5a1b[35]></div>
      <button type=36 _0x5a1b[36] class=37 _0x5a1b[37] onclick=38 _0x5a1b[38]>+ Agregar cintillo</button>
    </div>`;
  g(1104 _0x5a1b[1104]).appendChild(div);
  if (cints.length > 0) cints.forEach(c => addFATCintillo(fatId, c));
  else if (status === 1105 _0x5a1b[1105]) addFATCintillo(fatId);
}

function removeFATItem(fatId) {
  const el = document.querySelector(`[data-fat-id=39 _0x5a1b[39]]`);
  if (el) { el.style.opacity=1106 '0'; el.style.transition=1106 _0x5a1b[1106]; setTimeout(()=>el.remove(),160); }
}

function setFATStatus(fatId, status) {
  const block = document.querySelector(`[data-fat-id=40 _0x5a1b[40]]`);
  if (!block) return;
  block.dataset.status = status;
  block.querySelectorAll(1107 _0x5a1b[1107])[0].className = `stog-btn stog-sat ${status===1108 _0x5a1b[1108]?1109 _0x5a1b[1109]:1110 ''}`;
  block.querySelectorAll(1110 _0x5a1b[1110])[1].className = `stog-btn stog-nosat ${status===1111 _0x5a1b[1111]?1112 _0x5a1b[1112]:1113 ''}`;
  const ca = g(`cints_${fatId}`);
  if (status === 1113 _0x5a1b[1113]) { ca.classList.add(1114 _0x5a1b[1114]); }
  else { ca.classList.remove(1115 _0x5a1b[1115]); if (!g(`cint_list_${fatId}`).children.length) addFATCintillo(fatId); }
}

function addFATCintillo(fatId, value=1116 '') {
  cintCounter++;
  const cintId = `cint_${cintCounter}`;
  const li = document.createElement(1116 _0x5a1b[1116]);
  li.className = 1117 _0x5a1b[1117]; li.dataset.cintId = cintId;
  li.innerHTML = `<input type=41 _0x5a1b[41] class=42 _0x5a1b[42] placeholder=43 _0x5a1b[43] value=44 _0x5a1b[44] /><button type=45 _0x5a1b[45] class=46 _0x5a1b[46] onclick=47 _0x5a1b[47]>✕</button>`;
  g(`cint_list_${fatId}`).appendChild(li);
}
function removeFATCintillo(_, cintId) { document.querySelector(`[data-cint-id=48 _0x5a1b[48]]`)?.remove(); }

function guardarCintillosFTTH(s) {
  s.camposPersonalizados = s.camposPersonalizados || {};
  s.camposPersonalizados.plano = gv(1118 _0x5a1b[1118]);
  const items = [];
  document.querySelectorAll(1119 _0x5a1b[1119]).forEach(block => {
    const numero = block.querySelector(1120 _0x5a1b[1120]).value;
    const status = block.dataset.status || 1121 _0x5a1b[1121];
    const cintillos = [];
    block.querySelectorAll(1122 _0x5a1b[1122]).forEach(inp => { if (inp.value.trim()) cintillos.push(inp.value.trim()); });
    items.push({ numero, status, cintillos });
  });
  s.camposPersonalizados.fat_items = items;
}

function generarTextoCintillosFTTH(s) {
  const vals = s.camposPersonalizados || {};
  const L = [1123 _0x5a1b[1123], `N. TICKET: ${s.nTicket||1124 '—'}`, `PLANO: ${vals.plano||1124 '—'}`];
  (vals.fat_items||[]).forEach(item => {
    const num = item.numero||1124 '?';
    if (item.status === 1124 _0x5a1b[1124]) L.push(`FAT #${num} SATURADO`);
    else { const c = (item.cintillos||[]).length > 0 ? item.cintillos.join(1125 _0x5a1b[1125]) : 1126 '—'; L.push(`FAT #${num} NO SATURADO / ${c}`); }
  });
  L.push(`REALIZADO POR: ${s.realizadoPor||1126 _0x5a1b[1126]}`);
  return L.join('\n1127 _0x5a1b[1127]1128 _0x5a1b[1128]customFormArea1129 _0x5a1b[1129]customFormArea1130 _0x5a1b[1130]hidden1131 _0x5a1b[1131]1132 _0x5a1b[1132]1133 _0x5a1b[1133]saturado1134 _0x5a1b[1134]div1135 _0x5a1b[1135]item-block tap-item1136 _0x5a1b[1136]tapItemsContainer1137 _0x5a1b[1137]no_saturado1138 _0x5a1b[1138]01139 _0x5a1b[1139]opacity 0.15s1140 _0x5a1b[1140].stog-btn1141 _0x5a1b[1141]saturado1142 '?'active-sat1142 ':'1142 _0x5a1b[1142].stog-btn1143 _0x5a1b[1143]no_saturado1144 '?'active-nosat1144 ':'1144 _0x5a1b[1144]saturado1145 _0x5a1b[1145]hidden1146 _0x5a1b[1146]hidden1147 _0x5a1b[1147]1148 _0x5a1b[1148]div1149 _0x5a1b[1149]cint-item1150 _0x5a1b[1150]cesp_plano1151 _0x5a1b[1151]#tapItemsContainer .tap-item1152 _0x5a1b[1152].item-num1153 _0x5a1b[1153]1154 _0x5a1b[1154]1155 _0x5a1b[1155]saturado1156 _0x5a1b[1156].cint-input1157 _0x5a1b[1157]MESA MULTISKILL HITSS - CONSULTA DE CINTILLOS HFC1158 _0x5a1b[1158]—1159 _0x5a1b[1159]—1160 _0x5a1b[1160]?1161 _0x5a1b[1161]?1162 _0x5a1b[1162]saturado1163 _0x5a1b[1163] / 1164 _0x5a1b[1164]—1165 _0x5a1b[1165]ANGEL LLAMACPONCCA1166 _0x5a1b[1166]\n1167 _0x5a1b[1167]derivacion_pext_hfc1168 _0x5a1b[1168]1169 _0x5a1b[1169]selected1170 ':'1170 _0x5a1b[1170]1171 _0x5a1b[1171]customFormArea1172 _0x5a1b[1172]hidden1173 _0x5a1b[1173]tipoGestion1174 _0x5a1b[1174]';
  if (!sub) return `${cfg.header}\n[Sin motivo seleccionado]`;
  const isHFC    = tipo === 1175 _0x5a1b[1175];
  const subtipos = isHFC ? DERIVACION_PEXT_HFC_SUBTIPOS : DERIVACION_PEXT_FTTH_SUBTIPOS;
  const scfg     = subtipos[sub];
  if (!scfg) return 1176 '';
  const L = [cfg.header, sub];

  const ticketVal = (s.nTicket || 1176 '').trim();
  if (ticketVal !== 1176 '') {
    L.push(`N. TICKET: ${ticketVal}`);
  }

  scfg.tmpl.forEach(line => {
    if (line.includes(1176 _0x5a1b[1176]) || line.includes(1177 _0x5a1b[1177])) {
      const vTorre = (vals.torre || 1178 '').trim();
      const vPiso  = (vals.piso || 1178 '').trim();
      if (!vTorre && !vPiso) {
        return; // Omitir si ambos están vacíos
      }
      if (vTorre && vPiso) {
        L.push(line.replace(1178 _0x5a1b[1178], vTorre).replace(1179 _0x5a1b[1179], vPiso));
      } else if (vTorre) {
        L.push(`TORRE: ${vTorre}`);
      } else if (vPiso) {
        L.push(`PISO: ${vPiso}`);
      }
    } else {
      L.push(line.replace(/\{(\w+)\}/g, (_, k) => vals[k] || 1180 '—'));
    }
  });

  const realizado = s.realizadoPor?.trim() || getStoredUserName();
  L.push(`REALIZADO POR: ${realizado}`);
  return L.join('\n1180 _0x5a1b[1180]1181 _0x5a1b[1181]selected1182 ':'1182 _0x5a1b[1182]1183 _0x5a1b[1183]customFormArea1184 _0x5a1b[1184]hidden1185 _0x5a1b[1185]';
  if (!sub) return `${cfg.header}\n[Sin motivo seleccionado]`;
  const scfg = RECHAZO_SUBTIPOS[sub];
  if (!scfg) return 1186 '';
  const L = [cfg.header];
  const ticketVal = (s.nTicket || 1186 '').trim();
  if (ticketVal !== 1186 '') {
    L.push(`N. TICKET: ${ticketVal}`);
  }
  const asesorName = s.realizadoPor?.trim() || getStoredUserName();
  scfg.tmpl.forEach(line => L.push(line.replace(/\{(\w+)\}/g, (_, k) => k === 1186 _0x5a1b[1186] ? asesorName : (vals[k] || 1187 '—'))));
  L.push(`REALIZADO POR: ${asesorName}`);
  return L.join('\n1187 _0x5a1b[1187]1188 _0x5a1b[1188]mantto_equipo1189 _0x5a1b[1189]1190 _0x5a1b[1190]CAMBIO DE EQUIPO POR COMPATIBILIDAD1191 ','CAMBIO DE EQUIPO DAÑADO1191 _0x5a1b[1191]hidden1192 _0x5a1b[1192]1193 _0x5a1b[1193]data-grupo=112 _0x5a1b[112]1194 _0x5a1b[1194]1195 _0x5a1b[1195]dual1196 _0x5a1b[1196]1197 _0x5a1b[1197]1198 _0x5a1b[1198]select1199 _0x5a1b[1199]1200 _0x5a1b[1200]1201 _0x5a1b[1201]selected1202 ':'1202 _0x5a1b[1202]— Selecciona —1203 _0x5a1b[1203]1204 _0x5a1b[1204]model_select1205 _0x5a1b[1205]1206 _0x5a1b[1206]1207 _0x5a1b[1207]__manual__1208 _0x5a1b[1208]1209 _0x5a1b[1209]selected1210 ':'1210 _0x5a1b[1210]__manual__1211 '?'selected1211 ':'1211 _0x5a1b[1211]1212 _0x5a1b[1212]__manual__1213 _0x5a1b[1213]hidden1214 _0x5a1b[1214]hidden1215 _0x5a1b[1215]modeloRepetidor1216 _0x5a1b[1216]modeloRepetidorManual1217 _0x5a1b[1217]__manual__1218 _0x5a1b[1218]hidden1219 _0x5a1b[1219]hidden1220 _0x5a1b[1220]bloqueEstado1221 ','bloqueObs1221 ','bloqueRealizadoPor1221 ','actionRow1221 _0x5a1b[1221]customFormArea1222 _0x5a1b[1222]bloqueEquipoPrincipal1223 ','bloqueRepetidor1223 ','botonesAgregar1223 _0x5a1b[1223]bloqueEquipoPrincipal1224 _0x5a1b[1224]labelEquipoActivado1225 _0x5a1b[1225]equipoPrincipalLabel1226 _0x5a1b[1226]bloqueEquipoPrincipal1227 _0x5a1b[1227]bloqueRepetidor1228 _0x5a1b[1228]bloqueRepetidor1229 _0x5a1b[1229]botonesAgregar1230 _0x5a1b[1230]botonesAgregar1231 _0x5a1b[1231]labelEstado1232 _0x5a1b[1232]seccionTipoBadge1233 _0x5a1b[1233]sec-tipo-badge1234 _0x5a1b[1234]Sin gestión1235 _0x5a1b[1235]modeloEquipo1236 _0x5a1b[1236]cambio_equipo1237 ', 'codigo_autorizacion1237 ', 'sot_mantto1237 _0x5a1b[1237]hfc1238 _0x5a1b[1238]ftth1239 _0x5a1b[1239]— Selecciona modelo (Todos) —1240 _0x5a1b[1240]— Selecciona modelo —1241 _0x5a1b[1241]option1242 _0x5a1b[1242]option1243 _0x5a1b[1243]__manual__1244 _0x5a1b[1244]✏️ Escribir manualmente…1245 _0x5a1b[1245]active1246 _0x5a1b[1246]tipoGestion1247 _0x5a1b[1247]modeloManual1248 _0x5a1b[1248]hidden1249 _0x5a1b[1249]1250 _0x5a1b[1250]modeloManual1251 _0x5a1b[1251]modeloEquipo1252 _0x5a1b[1252]__manual__1253 _0x5a1b[1253]hidden1254 _0x5a1b[1254]hidden1255 _0x5a1b[1255].tech-btn1256 _0x5a1b[1256]active1257 ','hfc1257 ','ftth1257 _0x5a1b[1257]1258 ', '1258 _0x5a1b[1258]1259 _0x5a1b[1259]1260 _0x5a1b[1260].tech-btn.active1261 _0x5a1b[1261]1262 _0x5a1b[1262]ftth1263 _0x5a1b[1263]selected1264 ':'1264 _0x5a1b[1264]__manual__1265 '?'selected1265 ':'1265 _0x5a1b[1265]selected1266 ':'1266 _0x5a1b[1266]__manual__1267 '?'selected1267 ':'1267 _0x5a1b[1267].eq-block-adicional1268 _0x5a1b[1268].input-mod-manual1269 _0x5a1b[1269]__manual__1270 _0x5a1b[1270]hidden1271 _0x5a1b[1271]hidden1272 _0x5a1b[1272]deco1273 _0x5a1b[1273]📺 DECO ACTIVADO1274 _0x5a1b[1274]📡 REPETIDOR ACTIVADO1275 _0x5a1b[1275]adicional-deco1276 _0x5a1b[1276]adicional-rep1277 _0x5a1b[1277]var(--accent)1278 _0x5a1b[1278]var(--accent2)1279 _0x5a1b[1279]Ej. DECO HD / 4K1280 _0x5a1b[1280]Ej. Repetidor WiFi1281 _0x5a1b[1281]Deco Activado1282 _0x5a1b[1282]Repetidor Activado1283 _0x5a1b[1283]1284 _0x5a1b[1284]__manual__1285 _0x5a1b[1285]1286 _0x5a1b[1286]div1287 _0x5a1b[1287]equiposAdicionales1288 _0x5a1b[1288]opacity 0.15s1289 _0x5a1b[1289]01290 _0x5a1b[1290]cintillos_ftth1291 _0x5a1b[1291]cintillos_hfc1292 _0x5a1b[1292]plantillaTexto1293 _0x5a1b[1293]previewEmpty1294 _0x5a1b[1294]previewContent1295 _0x5a1b[1295]btnCopy1296 _0x5a1b[1296]1297 _0x5a1b[1297]1298 _0x5a1b[1298]1299 _0x5a1b[1299]1300 _0x5a1b[1300]1301 _0x5a1b[1301]1302 _0x5a1b[1302]—1303 _0x5a1b[1303]—1304 _0x5a1b[1304]1305 _0x5a1b[1305]1306 _0x5a1b[1306]1307 _0x5a1b[1307]1308 _0x5a1b[1308]—1309 _0x5a1b[1309]—1310 _0x5a1b[1310]1311 _0x5a1b[1311]1312 _0x5a1b[1312]1313 _0x5a1b[1313]1314 _0x5a1b[1314]deco1315 '?'DECO ACTIVADO1315 ':'REPETIDOR ACTIVADO1315 _0x5a1b[1315]—1316 _0x5a1b[1316]—1317 _0x5a1b[1317]1318 _0x5a1b[1318]1319 _0x5a1b[1319]1320 _0x5a1b[1320]1321 _0x5a1b[1321]ANGEL LLAMACPONCCA1322 _0x5a1b[1322]\n1323 _0x5a1b[1323]activacion_plume1324 _0x5a1b[1324]MESA MULTISKILL HITSS – ACTIVACION PLUME1325 _0x5a1b[1325]1326 _0x5a1b[1326]1327 _0x5a1b[1327]1328 _0x5a1b[1328]1329 _0x5a1b[1329]1330 _0x5a1b[1330]1331 _0x5a1b[1331]ANGEL LLAMACPONCCA1332 _0x5a1b[1332]\n1333 _0x5a1b[1333]1334 _0x5a1b[1334]1335 _0x5a1b[1335]mantto_equipo1336 _0x5a1b[1336]CAMBIO DE EQUIPO POR COMPATIBILIDAD1337 ','CAMBIO DE EQUIPO DAÑADO1337 _0x5a1b[1337]1338 _0x5a1b[1338]fixed1339 _0x5a1b[1339]—1340 _0x5a1b[1340]ANGEL LLAMACPONCCA1341 _0x5a1b[1341]1342 _0x5a1b[1342]\n1343 _0x5a1b[1343]sectionsList1344 _0x5a1b[1344]1345 _0x5a1b[1345]badge-none1346 _0x5a1b[1346]Sin gestión1347 _0x5a1b[1347]Sin ticket1348 _0x5a1b[1348]div1349 _0x5a1b[1349] active1350 ':'1350 _0x5a1b[1350]1351 _0x5a1b[1351]—1352 _0x5a1b[1352]<span class=188 _0x5a1b[188]>●</span>1353 ':'1353 _0x5a1b[1353]tipoGestion1354 ','1354 _0x5a1b[1354]nTicket1355 ','1355 _0x5a1b[1355]realizadoPor1356 _0x5a1b[1356]notasTexto1357 ','1357 _0x5a1b[1357]equipoActivado1358 ','1358 _0x5a1b[1358]repetidorActivado1359 ','1359 _0x5a1b[1359]modeloRepetidor1360 ','1360 _0x5a1b[1360]estado1361 ','1361 _0x5a1b[1361]observaciones1362 ','1362 _0x5a1b[1362]equiposAdicionales1363 _0x5a1b[1363]1364 _0x5a1b[1364]customFormArea1365 _0x5a1b[1365]1366 _0x5a1b[1366]modeloEquipo1367 _0x5a1b[1367]<option value=196 "">— Selecciona tecnología primero —</option>1368 _0x5a1b[1368]modeloManual1369 _0x5a1b[1369]1370 _0x5a1b[1370]hidden1371 _0x5a1b[1371]1372 _0x5a1b[1372]1373 _0x5a1b[1373]previewEmpty1374 _0x5a1b[1374]previewContent1375 _0x5a1b[1375]copyFeedback1376 _0x5a1b[1376]btnCopy1377 _0x5a1b[1377]1378 _0x5a1b[1378]plantillaTexto1379 _0x5a1b[1379]copyFeedback1380 _0x5a1b[1380]macInput1381 _0x5a1b[1381]⚠️ Carácter inválido. Solo 0-9 y A-F1382 _0x5a1b[1382]1383 _0x5a1b[1383]macCounter1384 _0x5a1b[1384]macValue1385 _0x5a1b[1385]btnCopyMAC1386 _0x5a1b[1386]mac-counter1387 _0x5a1b[1387] ready1388 _0x5a1b[1388] over1389 _0x5a1b[1389]1390 _0x5a1b[1390]—1391 _0x5a1b[1391]mac-value1392 _0x5a1b[1392] error1393 _0x5a1b[1393]1394 _0x5a1b[1394]:1395 _0x5a1b[1395]mac-value valid1396 _0x5a1b[1396]macValue1397 _0x5a1b[1397]macFeedback1398 _0x5a1b[1398]qlFeedback1399 _0x5a1b[1399]hidden1400 _0x5a1b[1400]hidden1401 _0x5a1b[1401].ql-num1402 _0x5a1b[1402]ql-copied1403 _0x5a1b[1403]ql-copied1404 _0x5a1b[1404]valoresSNR1405 _0x5a1b[1405],1406 _0x5a1b[1406]resultadoSNR1407 _0x5a1b[1407]<span style=196 _0x5a1b[196]>Ingresa valores válidos separados por comas</span>1408 _0x5a1b[1408]valoresSNR1409 ', '1409 _0x5a1b[1409]resultadoSNR1410 _0x5a1b[1410]resultadoSNR1411 _0x5a1b[1411]—1412 _0x5a1b[1412]rxValue1413 _0x5a1b[1413]resultadoRX1414 _0x5a1b[1414]barraRX1415 _0x5a1b[1415]<span style=199 _0x5a1b[199]>Ingresa un número válido</span>1416 _0x5a1b[1416]bar-indicator1417 _0x5a1b[1417]bar-indicator1418 _0x5a1b[1418]noaceptable1419 _0x5a1b[1419]aceptable1420 _0x5a1b[1420]optimo1421 _0x5a1b[1421]aceptable1422 _0x5a1b[1422]noaceptable1423 _0x5a1b[1423]<span style=205 _0x5a1b[205]>Valor fuera de rango</span>1424 _0x5a1b[1424]rxValue1425 ', '1425 _0x5a1b[1425]resultadoRX1426 _0x5a1b[1426]resultadoRX1427 _0x5a1b[1427]—1428 _0x5a1b[1428]barraRX1429 _0x5a1b[1429]barraRX1430 _0x5a1b[1430]bar-indicator1431 _0x5a1b[1431]1432 _0x5a1b[1432]1433 _0x5a1b[1433]hidden1434 _0x5a1b[1434]hidden1435 _0x5a1b[1435]textarea1436 _0x5a1b[1436]position:fixed;opacity:0;1437 _0x5a1b[1437]copy1438 _0x5a1b[1438]DOMContentLoaded1439 _0x5a1b[1439]cuentasList1440 _0x5a1b[1440]hitss_cuentas1441 _0x5a1b[1441][]1442 _0x5a1b[1442]1443 _0x5a1b[1443]1444 _0x5a1b[1444]1445 _0x5a1b[1445]1446 _0x5a1b[1446]div1447 _0x5a1b[1447]cuenta-slot1448 _0x5a1b[1448]password1449 _0x5a1b[1449]text1450 _0x5a1b[1450]active1451 _0x5a1b[1451]password1452 _0x5a1b[1452]active1453 _0x5a1b[1453]#cuentasList .cuenta-slot1454 _0x5a1b[1454].cs-title1455 _0x5a1b[1455]1456 _0x5a1b[1456].cs-user1457 _0x5a1b[1457]1458 _0x5a1b[1458].cs-pass1459 _0x5a1b[1459]1460 _0x5a1b[1460]hitss_cuentas1461 _0x5a1b[1461]cuentasDropdown1462 _0x5a1b[1462]hidden1463 _0x5a1b[1463]hitss_euser1464 _0x5a1b[1464]1465 _0x5a1b[1465]codeEUser1466 _0x5a1b[1466]codeEUser1467 _0x5a1b[1467]hitss_euser1468 _0x5a1b[1468]01469 _0x5a1b[1469]01470 _0x5a1b[1470]codeEUser1471 _0x5a1b[1471]⚠️ Ingresa una Cuenta E válida (ej. E758975)1472 _0x5a1b[1472]codeEUser1473 _0x5a1b[1473]A1474 _0x5a1b[1474]B1475 _0x5a1b[1475]codeOutput1476 _0x5a1b[1476]\n1477 _0x5a1b[1477]codigo_autorizacion1478 _0x5a1b[1478]cambio_equipo1479 _0x5a1b[1479]cesp_se_autoriza_cod1480 _0x5a1b[1480]cesp_cod_aut1481 _0x5a1b[1481]No hay códigos para eliminar1482 _0x5a1b[1482]codeOutput1483 _0x5a1b[1483]\n1484 _0x5a1b[1484]Código eliminado1485 _0x5a1b[1485]codeOutput1486 _0x5a1b[1486]No hay códigos generados1487 _0x5a1b[1487]📋 Códigos copiados1488 _0x5a1b[1488]No hay códigos para descargar1489 _0x5a1b[1489]codeEUser1490 _0x5a1b[1490]EUSER1491 _0x5a1b[1491]\n1492 _0x5a1b[1492]text/plain;charset=utf-81493 _0x5a1b[1493]a1494 _0x5a1b[1494]📥 Descargando TXT...1495 _0x5a1b[1495]codeFeedback1496 _0x5a1b[1496]var(--danger)1497 _0x5a1b[1497]#22c55e1498 _0x5a1b[1498]hidden1499 _0x5a1b[1499]hidden'), 2500);
}

// ════════════════════════════════
//  LIMPIEZA AUTOMÁTICA DE SERIALES & DETECCIÓN DE REPETIDOR
// ════════════════════════════════
function autoLimpiarYDetectarSerial(el, isRepeater = false, targetModelSelectId = null) {
  let val = el.value;
  if (!val) return;

  // 1. Eliminar todos los espacios
  let sinEspacios = val.replace(/\s+/g, 1500 '');

  // 2. Reemplazar 1500 'O' / 1500 'o' por 1500 '0'
  let corregido = sinEspacios.replace(/[oO]/g, 1500 '0');

  // Si hubo cambio, actualizar input y mostrar aviso toast
  if (val !== corregido) {
    el.value = corregido;
    mostrarAvisoSerial(1500 _0x5a1b[1500]);
  }

  // 3. Autodetectar modelo de repetidor (ZTE vs HUAWEI)
  if (isRepeater) {
    let sel = targetModelSelectId ? g(targetModelSelectId) : null;
    if (!sel && el.closest) {
      const block = el.closest(1501 _0x5a1b[1501]);
      if (block && block.dataset.tipo === 1502 _0x5a1b[1502]) {
        sel = block.querySelector(1503 _0x5a1b[1503]);
      }
    }

    if (sel) {
      const lower = corregido.toLowerCase();
      if (lower.startsWith(1504 _0x5a1b[1504])) {
        sel.value = 1505 _0x5a1b[1505];
        if (typeof onModeloRepetidorChange === 1506 _0x5a1b[1506]) onModeloRepetidorChange();
        if (typeof onAdicionalModeloChange === 1507 _0x5a1b[1507]) onAdicionalModeloChange(sel);
      } else if (/^\d+$/.test(corregido) && corregido.length > 0) {
        sel.value = 1508 _0x5a1b[1508];
        if (typeof onModeloRepetidorChange === 1509 _0x5a1b[1509]) onModeloRepetidorChange();
        if (typeof onAdicionalModeloChange === 1510 _0x5a1b[1510]) onAdicionalModeloChange(sel);
      }
    }
  }
}

function mostrarAvisoSerial(msg) {
  let toast = g(1511 _0x5a1b[1511]);
  if (!toast) {
    toast = document.createElement(1512 _0x5a1b[1512]);
    toast.id = 1513 _0x5a1b[1513];
    toast.style.cssText = `
      position: fixed; bottom: 20px; right: 20px; z-index: 1000;
      background: #7e22ce; color: #ffffff; padding: 0.45rem 0.85rem;
      border-radius: 8px; font-size: 0.75rem; font-weight: 800;
      box-shadow: 0 4px 14px rgba(126, 34, 206, 0.4);
      animation: fadeUp 0.2s ease; transition: opacity 0.3s;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = 1514 '1';
  toast.classList.remove(1514 _0x5a1b[1514]);
  clearTimeout(window.serialToastTimer);
  window.serialToastTimer = setTimeout(() => {
    toast.style.opacity = 1515 '0';
    setTimeout(() => toast.classList.add(1515 _0x5a1b[1515]), 300);
  }, 2000);
}

function isEquipmentInput(el) {
  if (!el || el.tagName !== 1516 _0x5a1b[1516] || el.type !== 1517 _0x5a1b[1517]) return false;

  const id = el.id || 1518 '';
  const cls = el.className || 1518 '';

  // Excluir explícitamente nombres de personas, correos, notas y campos que no son equipos
  if ([1518 _0x5a1b[1518], 1519 _0x5a1b[1519], 1520 _0x5a1b[1520], 1521 _0x5a1b[1521], 1522 _0x5a1b[1522], 1523 _0x5a1b[1523], 1524 _0x5a1b[1524], 1525 _0x5a1b[1525]].includes(id)) {
    return false;
  }
  if (id.includes(1526 _0x5a1b[1526]) || id.includes(1527 _0x5a1b[1527]) || id.includes(1528 _0x5a1b[1528]) || id.includes(1529 _0x5a1b[1529]) || id.includes(1530 _0x5a1b[1530]) || id.includes(1531 _0x5a1b[1531]) || id.includes(1532 _0x5a1b[1532])) {
    return false;
  }

  // Verificar si es un campo de equipo (equipo activado, reenvío de señal, repetidor activado, equipo a retirar, equipo por activar, etc.)
  if (
    id === 1533 _0x5a1b[1533] ||
    id === 1534 _0x5a1b[1534] ||
    id === 1535 _0x5a1b[1535] ||
    id === 1536 _0x5a1b[1536] ||
    id === 1537 _0x5a1b[1537] ||
    id === 1538 _0x5a1b[1538] ||
    id === 1539 _0x5a1b[1539] ||
    id === 1540 _0x5a1b[1540] ||
    id === 1541 _0x5a1b[1541] ||
    cls.includes(1542 _0x5a1b[1542]) ||
    cls.includes(1543 _0x5a1b[1543]) ||
    (el.closest && (el.closest(1544 _0x5a1b[1544]) || el.closest(1545 _0x5a1b[1545]) || el.closest(1546 _0x5a1b[1546]) || el.closest(1547 _0x5a1b[1547])))
  ) {
    return true;
  }

  return false;
}

// Listener global para capturar entrada o pegado ÚNICAMENTE en inputs de equipos/seriales
document.addEventListener(1548 _0x5a1b[1548], function (e) {
  const el = e.target;
  if (!isEquipmentInput(el)) return;

  const isRepeater = (
    el.id === 1549 _0x5a1b[1549] ||
    el.id === 1550 _0x5a1b[1550] ||
    (el.closest && el.closest(1551 _0x5a1b[1551])?.dataset.tipo === 1552 _0x5a1b[1552])
  );

  let modelSelId = null;
  if (el.id === 1553 _0x5a1b[1553]) modelSelId = 1554 _0x5a1b[1554];

  autoLimpiarYDetectarSerial(el, isRepeater, modelSelId);
});

// ════════════════════════════════
//  SMART BLOC DE NOTAS (Pegado limpio por líneas y copia sin espacios)
// ════════════════════════════════
function setupNotesSmartPaste() {
  const ta = g(1555 _0x5a1b[1555]);
  if (!ta) return;

  // Pegado Inteligente: Separa por líneas, elimina espacios bordes y salta de línea automáticamente
  ta.addEventListener(1556 _0x5a1b[1556], function (e) {
    e.preventDefault();
    const rawPasted = (e.clipboardData || window.clipboardData).getData(1557 _0x5a1b[1557]);
    if (!rawPasted) return;

    // Procesar líneas: recortar espacios iniciales/finales de cada línea
    const cleanedLines = rawPasted
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.length > 0);

    if (cleanedLines.length === 0) return;

    const formattedText = cleanedLines.join('\n1558 _0x5a1b[1558]\n1559 _0x5a1b[1559]\n1560 _0x5a1b[1560]\n1561 _0x5a1b[1561]\n1562 _0x5a1b[1562]📋 Pegado en Bloc de Notas (1 por línea, sin espacios)1563 _0x5a1b[1563]copy1564 _0x5a1b[1564]text/plain1565 _0x5a1b[1565]📋 Copiado limpio del Bloc de Notas (Sin espacios)1566 _0x5a1b[1566]dblclick', function () {
    setTimeout(() => {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selectedText = ta.value.substring(start, end).trim();
      if (selectedText) {
        navigator.clipboard.writeText(selectedText).then(() => {
          mostrarAvisoSerial(`📋 Copiado limpio: 228 _0x5a1b[228]`);
        }).catch(() => {});
      }
    }, 10);
  });
}


})();
