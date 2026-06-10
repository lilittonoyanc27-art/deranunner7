export interface PronounExample {
  spanish: string;
  armenian: string;
  explanation?: string;
}

export interface TheorySection {
  id: number;
  title: string;
  titleEs?: string;
  description: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  examples: PronounExample[];
  extraText?: string;
}

export const theorySections: TheorySection[] = [
  {
    id: 1,
    title: "Իսպաներեն դերանուններ",
    titleEs: "Pronombres",
    description: "Իսպաներենում դերանունները փոխարինում են մարդկանց, առարկաներին կամ ամբողջ մտքին։",
    examples: [
      {
        spanish: "Carlos compra el libro.",
        armenian: "Կառլոսը գնում է գիրքը։"
      },
      {
        spanish: "Él lo compra.",
        armenian: "Նա այն գնում է։",
        explanation: "Այստեղ՝ Él = Carlos, lo = el libro"
      }
    ]
  },
  {
    id: 2,
    title: "1. Ենթակա դերանուններ",
    titleEs: "Pronombres de sujeto",
    description: "Սրանք ցույց են տալիս, թե ով է կատարում գործողությունը (ով է անում գործողությունը)։",
    table: {
      headers: ["Իսպաներեն", "Հայերեն"],
      rows: [
        ["yo", "ես"],
        ["tú", "դու"],
        ["él", "նա՝ արական"],
        ["ella", "նա՝ իգական"],
        ["usted", "Դուք՝ հարգանքով"],
        ["nosotros/as", "մենք"],
        ["vosotros/as", "դուք՝ Իսպանիա"],
        ["ellos", "նրանք՝ արական կամ խառը"],
        ["ellas", "նրանք՝ իգական"],
        ["ustedes", "դուք / Դուք՝ հոգնակի"]
      ]
    },
    examples: [
      {
        spanish: "Yo estudio español.",
        armenian: "Ես իսպաներեն եմ սովորում։"
      },
      {
        spanish: "Tú hablas rápido.",
        armenian: "Դու արագ ես խոսում։"
      },
      {
        spanish: "Ella vive en Madrid.",
        armenian: "Նա ապրում է Մադրիդում։"
      },
      {
        spanish: "Nosotros viajamos a España.",
        armenian: "Մենք ճանապարհորդում ենք Իսպանիա։"
      }
    ],
    extraText: "Իսպաներենում ենթակա դերանունը հաճախ կարելի է բաց թողնել, որովհետև բայի վերջավորությունից արդեն պարզ է՝ ով է անում։\n\nՕրինակ՝ Yo estudio español. կամ պարզապես՝ Estudio español. (Ես իսպաներեն եմ սովորում։)"
  },
  {
    id: 3,
    title: "2. Ուղիղ լրացման դերանուններ",
    titleEs: "Objeto directo",
    description: "Սրանք պատասխանում են հարցին՝ ո՞ւմ / ի՞նչ։ Իսպաներեն` pronombres de objeto directo։",
    table: {
      headers: ["Դերանուն", "Հայերեն"],
      rows: [
        ["me", "ինձ"],
        ["te", "քեզ"],
        ["lo", "նրան / այն / դա՝ արական եզակի"],
        ["la", "նրան / այն / դա՝ իգական եզակի"],
        ["nos", "մեզ"],
        ["os", "ձեզ՝ Իսպանիա"],
        ["los", "նրանց / դրանք՝ արական կամ խառը հոգնակի"],
        ["las", "նրանց / դրանք՝ իգական հոգնակի"]
      ]
    },
    examples: [
      {
        spanish: "Veo a Carlos. -> Lo veo.",
        armenian: "Ես տեսնում եմ Կառլոսին։ -> Ես նրան տեսնում եմ։"
      },
      {
        spanish: "Veo a Lucía. -> La veo.",
        armenian: "Ես տեսնում եմ Լուսիային։ -> Ես նրան տեսնում եմ։"
      },
      {
        spanish: "Compro el libro. -> Lo compro.",
        armenian: "Ես գնում եմ գիրքը։ -> Ես այն գնում եմ։"
      },
      {
        spanish: "Compro la camisa. -> La compro.",
        armenian: "Ես գնում եմ վերնաշապիկը։ -> Ես այն գնում եմ։"
      }
    ]
  },
  {
    id: 4,
    title: "3. Lo / la / los / las մանրամասն",
    titleEs: "Lo / La / Los / Las en detalle",
    description: "Դիտարկենք ուղիղ լրացման դերանուններն ըստ սեռի և թվի.",
    examples: [
      {
        spanish: "Tengo el pasaporte. -> Lo tengo.",
        armenian: "Ես ունեմ անձնագիրը։ -> Ես այն ունեմ։",
        explanation: "el pasaporte (արական եզակի) -> lo. can be: coche, teléfono, libro."
      },
      {
        spanish: "Compro el teléfono. -> Lo compro.",
        armenian: "Ես գնում եմ հեռախոսը։ -> Ես այն գնում եմ։"
      },
      {
        spanish: "Preparo la maleta. -> La preparo.",
        armenian: "Ես պատրաստում եմ ճամպրուկը։ -> Ես այն պատրաստում եմ։",
        explanation: "la maleta (իգական եզակի) -> la. can be: casa, camisa, mesa."
      },
      {
        spanish: "Veo la casa. -> La veo.",
        armenian: "Ես տեսնում եմ տունը։ -> Ես այն տեսնում եմ։"
      },
      {
        spanish: "Compro los libros. -> Los compro.",
        armenian: "Ես գնում եմ գրքերը։ -> Ես դրանք գնում եմ։",
        explanation: "los libros (արական հոգնակի) -> los. can be: teléfonos, pasaportes, amigos."
      },
      {
        spanish: "Veo a los chicos. -> Los veo.",
        armenian: "Ես տեսնում եմ տղաներին։ -> Ես նրանց տեսնում եմ։"
      },
      {
        spanish: "Preparo las maletas. -> Las preparo.",
        armenian: "Ես պատրաստում եմ ճամպրուկները։ -> Ես դրանք պատրաստում եմ։",
        explanation: "las maletas (իգական հոգնակի) -> las. can be: flores, camisas, amigas."
      },
      {
        spanish: "Veo a las chicas. -> Las veo.",
        armenian: "Ես տեսնում եմ աղջիկներին։ -> Ես նրանց տեսնում եմ։"
      }
    ]
  },
  {
    id: 5,
    title: "4. Ուղիղ դերանունների տեղը նախադասության մեջ",
    titleEs: "Posición de pronombres directos",
    description: "Սովորական խոնարհված բայի հետ դերանունը միշտ գալիս է բայից առաջ (նախադասության մեջ դերանուն + բայ կառուցվածքով)։",
    examples: [
      {
        spanish: "Lo compro.",
        armenian: "Ես այն գնում եմ։"
      },
      {
        spanish: "La veo.",
        armenian: "Ես նրան / այն տեսնում եմ։"
      },
      {
        spanish: "Los necesito.",
        armenian: "Ինձ դրանք պետք են։"
      },
      {
        spanish: "Las quiero.",
        armenian: "Ես դրանք ուզում եմ։"
      }
    ]
  },
  {
    id: 6,
    title: "5. Անուղղակի լրացման դերանուններ",
    titleEs: "Objeto indirecto",
    description: "Սրանք պատասխանում են հարցին՝ ո՞ւմ / ում համար։ Իսպաներեն` pronombres de objeto indirecto։",
    table: {
      headers: ["Դերանուն", "Հայերեն"],
      rows: [
        ["me", "ինձ / ինձ համար"],
        ["te", "քեզ / քեզ համար"],
        ["le", "նրան / Ձեզ (հարգական եզակի) / նրա համար"],
        ["nos", "մեզ / մեզ համար"],
        ["os", "ձեզ՝ Իսպանիա / ձեզ համար"],
        ["les", "նրանց / Ձեզ (հոգնակի) / նրանց համար"]
      ]
    },
    examples: [
      {
        spanish: "Doy el libro a Carlos. -> Le doy el libro.",
        armenian: "Ես գիրքը տալիս եմ Կառլոսին։ -> Ես նրան տալիս եմ գիրքը։"
      },
      {
        spanish: "Escribo a mi madre. -> Le escribo.",
        armenian: "Ես գրում եմ մայրիկիս։ -> Ես նրան գրում եմ։"
      },
      {
        spanish: "Compramos regalos a los niños. -> Les compramos regalos.",
        armenian: "Մեզ մոտ՝ Մենք նվերներ ենք գնում երեխաների համար։ -> Մենք նրանց համար նվերներ ենք գնում։"
      }
    ]
  },
  {
    id: 7,
    title: "6. Ուղիղ և անուղղակի դերանունների տարբերությունը",
    titleEs: "Diferencia entre directo e indirecto",
    description: "Շատ կարևոր է տարբերակել, թե որ դեպքում է ուղիղ և որ դեպքում անուղղակի։",
    examples: [
      {
        spanish: "Veo a Carlos. -> Lo veo.",
        armenian: "Ես տեսնում եմ Կառլոսին։ -> Ես նրան տեսնում եմ։",
        explanation: "Ուղիղ լրացում (հարցը՝ ո՞ւմ / ի՞նչ)։ Կառլոսը ուղղակիորեն գործողության առարկան է։"
      },
      {
        spanish: "Doy un libro a Carlos. -> Le doy un libro.",
        armenian: "Ես գիրք եմ տալիս Կառլոսին։ -> Ես նրան գիրք եմ տալիս։",
        explanation: "Անուղղակի լրացում (հարցը՝ ո՞ւմ / ում համար)։ Այստեղ Կառլոսը ոչ թե «ինչն եմ տալիս» է (այսինքն` գիրքը), այլ՝ ումն եմ տալիս։"
      }
    ]
  },
  {
    id: 8,
    title: "7. Երկու դերանուն միասին",
    titleEs: "Dos pronombres juntos",
    description: "Եթե մեկ նախադասության մեջ ունենք երկու դերանուն, հերթականությունը միշտ այսպես է՝ ԱՆՈՒՂՂԱԿԻ + ՈՒՂԻՂ (այսինքն՝ ում + ինչ)։",
    table: {
      headers: ["Կառուցվածք", "Հայերեն"],
      rows: [
        ["me lo", "ինձ դա (արական)"],
        ["te lo", "քեզ դա (արական)"],
        ["se lo", "նրան / նրանց դա (արական)"],
        ["nos lo", "մեզ դա (արական)"],
        ["os lo", "ձեզ դա (արական)"],
        ["se los", "նրան / նրանց դրանք (արական)"]
      ]
    },
    examples: [
      {
        spanish: "Doy el libro a Carlos. -> Se lo doy.",
        armenian: "Ես գիրքը տալիս եմ Կառլոսին։ -> Ես այն նրան տալիս եմ։",
        explanation: "Այստեղ՝ se = Carlos-ին / նրան, lo = el libro / այն"
      }
    ]
  },
  {
    id: 9,
    title: "8. Ինչու le / les դառնում է se",
    titleEs: "Cambio de le/les a se",
    description: "Իսպաներենում չի կարելի կողք-կողքի ասել երկու 'լ' տառով սկսվող դերանուն, օրինակ՝ le lo, le la, les los, les las ❌։ Սլայդի երգեցիկության համար le/les-ը դառնում է se ✅։",
    table: {
      headers: ["Սխալ տարբերակ ❌", "Ճիշտ տարբերակ ✅"],
      rows: [
        ["le lo / le la", "se lo / se la"],
        ["les los / les las", "se los / se las"]
      ]
    },
    examples: [
      {
        spanish: "Le doy el libro. -> Se lo doy.",
        armenian: "Ես նրան տալիս եմ գիրքը։ -> Ես այն նրան տալիս եմ։ (le -> se և el libro -> lo)"
      }
    ]
  },
  {
    id: 10,
    title: "9. Երկու դերանուններով օրինակներ",
    titleEs: "Ejemplos con dos pronombres",
    description: "Ահա երկու դերանունների համակցությամբ խոսակցական հաճախ հանդիպող օրինակներ.",
    examples: [
      {
        spanish: "Te lo digo.",
        armenian: "Ես դա քեզ ասում եմ։"
      },
      {
        spanish: "Me lo das.",
        armenian: "Դու դա ինձ տալիս ես։"
      },
      {
        spanish: "Se lo compro.",
        armenian: "Ես դա նրա համար գնում եմ։"
      },
      {
        spanish: "Nos la envían.",
        armenian: "Նրանք այն մեզ ուղարկում են։"
      },
      {
        spanish: "Se las explico.",
        armenian: "Ես դրանք նրան / նրանց բացատրում եմ։"
      }
    ]
  },
  {
    id: 11,
    title: "10. Դերանունները infinitivo-ի հետ",
    titleEs: "Pronombres con infinitivos",
    description: "Եթե նախադասության մեջ կա անորոշ դերբայ (infinitivo), դերանունը կարող է դրվել երկու տարբեր դիրքերում.",
    examples: [
      {
        spanish: "Lo voy a comprar. (Տարբերակ 1՝ խոնարհված բայից առաջ)",
        armenian: "Ես այն պատրաստվում եմ գնել։"
      },
      {
        spanish: "Voy a comprarlo. (Տարբերակ 2՝ infinitivo-ի վերջին կպած)",
        armenian: "Ես պատրաստվում եմ այն գնել։",
        explanation: "Երկու տարբերակներն էլ դեմ առ դեմ լիովին ճիշտ են և համարժեք։"
      },
      {
        spanish: "La quiero ver. / Quiero verla.",
        armenian: "Ես ուզում եմ նրան / այն տեսնել։"
      },
      {
        spanish: "Te voy a llamar. / Voy a llamarte.",
        armenian: "Ես պատրաստվում եմ քեզ զանգել։"
      }
    ]
  },
  {
    id: 12,
    title: "11. Դերանունները gerundio-ի հետ",
    titleEs: "Pronombres con gerundios",
    description: "Gerundio-ի (-ando, -iendo վերջավորություններով) դեպքում նույնպես ունենք երկու տարբերակ.",
    examples: [
      {
        spanish: "Lo estoy leyendo. (Տարբերակ 1՝ բայից առաջ)",
        armenian: "Ես այն կարդում եմ։"
      },
      {
        spanish: "Estoy leyéndolo. (Տարբերակ 2՝ gerundio-ին կպած հետևից)",
        armenian: "Ես այն կարդում եմ։",
        explanation: "Ուշադրություն․ երբ դերանունը կպչում է gerundio-ի վերջին, լեզվական շեշտը պահպանելու համար դրվում է գրավոր շեշտ նշան (tilde): leyendo + lo -> leyéndolo, esperando + la -> esperándola։"
      },
      {
        spanish: "La estoy esperando. / Estoy esperándola.",
        armenian: "Ես նրան սպասում եմ։"
      },
      {
        spanish: "Te estoy escuchando. / Estoy escuchándote.",
        armenian: "Ես քեզ լսում եմ։"
      }
    ]
  },
  {
    id: 13,
    title: "12. Դերանունները Imperativo-ի հետ",
    titleEs: "Pronombres con imperativo",
    description: "Հրամայական եղանակի դեպքում կանոնները խիստ են՝ կախված նրանից հրամանը դրական է, թե ժխտական.",
    examples: [
      {
        spanish: "Dime. (Դրական՝ դերանունը կպչում է բայի վերջին)",
        armenian: "Ասա ինձ։"
      },
      {
        spanish: "Dímelo. (Դրական՝ երկու դերանուններն էլ կպած են վերջում)",
        armenian: "Ասա դա ինձ։"
      },
      {
        spanish: "Ayúdame. / Cómpralo. / Míralo.",
        armenian: "Օգնիր ինձ։ / Գնիր դա։ / Նայիր դրան / նրան։"
      },
      {
        spanish: "No me digas. (Ժխտական՝ դերանունը գալիս է բայից առաջ)",
        armenian: "Ինձ մի ասա։"
      },
      {
        spanish: "No me lo digas.",
        armenian: "Մի ասա դա ինձ։"
      },
      {
        spanish: "No lo compres. / No la mires.",
        armenian: "Մի գնիր դա։ / Մի նայիր նրան / դրան։"
      }
    ]
  },
  {
    id: 14,
    title: "13. Վերադարձական դերանուններ",
    titleEs: "Pronombres reflexivos",
    description: "Օգտագործվում են վերադարձական բայերի հետ (օրինակ՝ levantarse - վեր կենալ, ducharse - ցնցուղ ընդունել, vestirse - հագնվել, acostarse - պառկել/քնել գնալ)։",
    table: {
      headers: ["Անձ", "Դերանուն", "Օրինակ"],
      rows: [
        ["yo", "me", "me levanto (ես վեր եմ կենում)"],
        ["tú", "te", "te levantas (դու վեր ես կենում)"],
        ["él / ella / usted", "se", "se levanta (նա վեր է կենում)"],
        ["nosotros/as", "nos", "nos levantamos (մենք վեր ենք կենում)"],
        ["vosotros/as", "os", "os levantáis (դուք վեր եք կենում)"],
        ["ellos / ellas / ustedes", "se", "se levantan (նրանք վեր են կենում)"]
      ]
    },
    examples: [
      {
        spanish: "Me levanto a las siete.",
        armenian: "Ես վեր եմ կենում ժամը յոթին։"
      },
      {
        spanish: "Te duchas por la mañana.",
        armenian: "Դու առավոտյան ցնցուղ ես ընդունում։"
      },
      {
        spanish: "Ella se viste rápido.",
        armenian: "Նա արագ հագնվում է։"
      },
      {
        spanish: "Nos acostamos tarde.",
        armenian: "Մենք ուշ ենք պառկում։"
      }
    ]
  },
  {
    id: 15,
    title: "14. Վերադարձական դերանունները infinitivo-ի հետ",
    titleEs: "Reflexivos con infinitivos",
    description: "Անորոշ դերբայի (infinitivo) հետ վերադարձական դերանունների համար նույնպես երկու դիրքն էլ ճիշտ է.",
    examples: [
      {
        spanish: "Me voy a levantar. (Տարբերակ 1՝ բայից առաջ)",
        armenian: "Ես պատրաստվում եմ վեր կենալ։"
      },
      {
        spanish: "Voy a levantarme. (Տարբերակ 2՝ infinitivo-ին կպած հետևից)",
        armenian: "Ես պատրաստվում եմ վեր կենալ։"
      },
      {
        spanish: "Nos vamos a preparar. / Vamos a prepararnos.",
        armenian: "Մենք պատրաստվում ենք պատրաստվել։"
      }
    ]
  },
  {
    id: 16,
    title: "15. Վերադարձական դերանունները Imperativo-ում",
    titleEs: "Reflexivos con imperativo",
    description: "Դրական և ժխտական հրամայականներում վերադարձական դերանունները տեղադրվում են հետևյալ կերպ.",
    examples: [
      {
        spanish: "Levántate. (Դրական՝ կպնում է վերջից)",
        armenian: "Վեր կաց։"
      },
      {
        spanish: "Dúchate. / Siéntate.",
        armenian: "Ցնցուղ ընդունիր։ / Նստիր։"
      },
      {
        spanish: "Preparémonos.",
        armenian: "Եկեք պատրաստվենք։"
      },
      {
        spanish: "No te levantes. (Ժխտական՝ գալիս է բայից առաջ)",
        armenian: "Վեր մի կաց։"
      },
      {
        spanish: "No te duches. / No te sientes aquí.",
        armenian: "Ցնցուղ մի ընդունիր։ / Այստեղ մի նստիր։"
      },
      {
        spanish: "No nos preparemos todavía.",
        armenian: "Եկեք դեռ չպատրաստվենք։"
      }
    ]
  },
  {
    id: 17,
    title: "16. Նախդիրներից հետո դերանուններ",
    titleEs: "Pronombres después de preposiciones",
    description: "Նախդիրներից հետո (para - համար, de - մասին/-ից, a - դեպի/-ին, sin - առանց, por - համար/պատճառով, sobre - մասին/վրա) օգտագործում ենք տվյալ դերանունների հատուկ շեշտված ձևերը.",
    table: {
      headers: ["Սովորական", "Նախդիրից հետո", "Հայերեն թարգմանություն"],
      rows: [
        ["yo", "mí", "ինձ / ինձ համար (para mí)"],
        ["tú", "ti", "քեզ / քեզ համար (para ti)"],
        ["él", "él", "նրա / առանց նրա (sin él)"],
        ["ella", "ella", "նրա / նրանից (de ella)"],
        ["usted", "usted", "Ձեզ՝ հարգանքով"],
        ["nosotros/as", "nosotros/as", "մեր / մեր մասին (sobre nosotros)"],
        ["vosotros/as", "vosotros/as", "ձեր"],
        ["ellos/as", "ellos/as", "նրանց"],
        ["ustedes", "ustedes", "Ձեզ՝ հոգնակի"]
      ]
    },
    examples: [
      {
        spanish: "para mí / para ti",
        armenian: "ինձ համար / քեզ համար"
      },
      {
        spanish: "sin él / de ella",
        armenian: "առանց նրա / նրա մասին (կամ նրանից)"
      },
      {
        spanish: "sobre nosotros",
        armenian: "մեր մասին (կամ մեր վրա)"
      }
    ]
  },
  {
    id: 18,
    title: "17. Con-ի հետ հատուկ ձևեր",
    titleEs: "Formas especiales con con",
    description: "'con' նախդիրը նշանակում է 'հետ'։ Սակայն yo և tú դերանունների հետ միաձուլվելիս ստեղծում է հատուկ միակցված բառեր, իսկ մնացած դեպքերում մնում է սովորական.",
    table: {
      headers: ["Սխալ ձև ❌", "Ճիշտ ձև ✅", "Հայերեն"],
      rows: [
        ["con mí", "conmigo", "ինձ հետ"],
        ["con ti", "contigo", "քեզ հետ"],
        ["con él / con nosotros", "con él / con nosotros", "նրա հետ / մեզ հետ"]
      ]
    },
    examples: [
      {
        spanish: "Ven conmigo.",
        armenian: "Արի ինձ հետ։"
      },
      {
        spanish: "Quiero hablar contigo.",
        armenian: "Ուզում եմ խոսել քեզ հետ։"
      },
      {
        spanish: "Voy con él.",
        armenian: "Ես գնում եմ նրա հետ։"
      },
      {
        spanish: "Ella viaja con nosotros.",
        armenian: "Նա ճանապարհորդում է մեզ հետ։"
      }
    ]
  },
  {
    id: 19,
    title: "18. Սեփականության դերանուններ",
    titleEs: "Pronombres posesivos",
    description: "Սրանք ցույց են տալիս՝ ում է պատկանում առարկան։ Ունենք կարճ (բայից/առարկայից առաջ դրվող) և երկար (առարկայից հետո կամ ինքնուրույն դրվող) ձևեր.",
    table: {
      headers: ["Կարճ ձևեր (բառից առաջ)", "Երկար ձևեր (ետևից/մենակ)", "Հայերեն թարգմանություն"],
      rows: [
        ["mi / mis", "mío / mía / míos / mías", "իմ / իմը"],
        ["tu / tus", "tuyo / tuya / tuyos / tuyas", "քո / քոնը"],
        ["su / sus", "suyo / suya / suyos / suyas", "նրա / նրանը / Ձերը / նրանցը"],
        ["nuestro/a/os/as", "nuestro/a/os/as", "մեր / մերը"],
        ["vuestro/a/os/as", "vuestro/a/os/as", "ձեր / ձերը (Իսպանիա)"],
        ["su / sus", "suyo / suya / suyos / suyas", "նրանց / իրենցը / Ձերը (հոգնակի)"]
      ]
    },
    examples: [
      {
        spanish: "mi casa / mis libros",
        armenian: "իմ տունը / իմ գրքերը"
      },
      {
        spanish: "tu amigo / sus padres",
        armenian: "քո ընկերը / նրա (կամ իրենց, Ձեր) ծնողները"
      },
      {
        spanish: "nuestra clase",
        armenian: "մեր դասը"
      },
      {
        spanish: "Este libro es mío.",
        armenian: "Այս գիրքը իմն է։"
      },
      {
        spanish: "La casa es nuestra. / Estos zapatos son tuyos.",
        armenian: "Տունը մերն է։ / Այս կոշիկները քոնն են։"
      }
    ]
  },
  {
    id: 20,
    title: "19. Ցուցական դերանուններ",
    titleEs: "Pronombres demostrativos",
    description: "Ցույց են տալիս առարկայի հեռավորությունը խոսողից (այս, այդ, այն)։ Կան նաև չեզոք ձևեր (esto, eso, aquello)՝ անորոշ երևույթների համար.",
    table: {
      headers: ["Մոտ (Այս)", "Ավելի հեռու (Այդ)", "Շատ հեռու (Այն)"],
      rows: [
        ["este (արական եզակի)", "ese", "aquel"],
        ["esta (իգական եզակի)", "esa", "aquella"],
        ["estos (արական հոգնակի)", "esos", "aquellos"],
        ["estas (իգական հոգնակի)", "esas", "aquellas"],
        ["esto (չեզոք - սա)", "eso (չեզոք - դա)", "aquello (չեզոք - այն)"]
      ]
    },
    examples: [
      {
        spanish: "este libro",
        armenian: "այս գիրքը"
      },
      {
        spanish: "esa casa",
        armenian: "այդ տունը"
      },
      {
        spanish: "aquel hotel",
        armenian: "այն հյուրանոցը"
      },
      {
        spanish: "Esto es interesante. / Eso es verdad.",
        armenian: "Սա հետաքրքիր է։ / Դա ճիշտ է։"
      }
    ]
  },
  {
    id: 21,
    title: "20. Հարցական դերանուններ",
    titleEs: "Pronombres interrogativos",
    description: "Հարցական նախադասություններում օգտագործվող դերանունները, որոնք միշտ կրում են գրավոր շեշտ (accento):",
    table: {
      headers: ["Իսպաներեն", "Հայերեն"],
      rows: [
        ["qué", "ինչ"],
        ["quién / quiénes", "ով / ովքեր"],
        ["cuál / cuáles", "որը / որոնք"],
        ["cuánto/a/os/as", "որքան / քանի"],
        ["dónde", "որտեղ"],
        ["cuándo", "երբ"],
        ["cómo", "ինչպես"],
        ["por qué", "ինչու"]
      ]
    },
    examples: [
      {
        spanish: "¿Qué haces?",
        armenian: "Ի՞նչ ես անում։"
      },
      {
        spanish: "¿Quién es ella?",
        armenian: "Ո՞վ է նա։"
      },
      {
        spanish: "¿Cuál prefieres?",
        armenian: "Ո՞րն ես նախընտրում։"
      },
      {
        spanish: "¿Dónde vives?",
        armenian: "Որտե՞ղ ես ապրում։"
      },
      {
        spanish: "¿Por qué estudias español?",
        armenian: "Ինչո՞ւ ես իսպաներեն սովորում։"
      }
    ]
  },
  {
    id: 22,
    title: "21. Անորոշ դերանուններ",
    titleEs: "Pronombres indefinidos",
    description: "Օգտագործվում են անորոշ, ոչ կոնկրետ անձանց կամ առարկաների մասին խոսելիս.",
    table: {
      headers: ["Իսպաներեն", "Հայերեն"],
      rows: [
        ["alguien", "ինչ-որ մեկը"],
        ["nadie", "ոչ ոք"],
        ["algo", "ինչ-որ բան"],
        ["nada", "ոչինչ"],
        ["alguno/a", "ինչ-որ մեկը / որևէ մեկը"],
        ["algunos/as", "մի քանի / որոշ"],
        ["ninguno/a", "ոչ մեկը / ոչ մի"],
        ["todo/a/os/as", "ամեն ինչ / բոլոր"],
        ["otro/a/os/as", "ուրիշ"]
      ]
    },
    examples: [
      {
        spanish: "Alguien llama.",
        armenian: "Ինչ-որ մեկը զանգում է։"
      },
      {
        spanish: "No veo a nadie. / No quiero nada.",
        armenian: "Ես ոչ ոքի չեմ տեսնում։ / Ես ոչինչ չեմ ուզում։"
      },
      {
        spanish: "Quiero algo frío.",
        armenian: "Ես ինչ-որ սառը բան եմ ուզում։"
      },
      {
        spanish: "¿Tienes alguna pregunta? -> No tengo ninguna pregunta.",
        armenian: "Որևէ հարց ունե՞ս։ -> Ոչ մի հարց չունեմ։"
      }
    ]
  },
  {
    id: 23,
    title: "22. Հարաբերական դերանուններ",
    titleEs: "Pronombres relativos",
    description: "Սրանք կապում են նախադասության զանազան մասերը միմյանց հետ.",
    table: {
      headers: ["Իսպաներեն", "Հայերեն"],
      rows: [
        ["que", "որը / ով / ինչ"],
        ["quien / quienes", "ով / ովքեր"],
        ["el que / la que", "այն, որը"],
        ["el cual / la cual", "որը՝ պաշտոնական"],
        ["cuyo/a/os/as", "որի"]
      ]
    },
    examples: [
      {
        spanish: "El chico que habla es Carlos.",
        armenian: "Տղան, որը խոսում է, Կառլոսն է։"
      },
      {
        spanish: "La casa que compré es grande.",
        armenian: "Տունը, որը գնեցի, մեծ է։"
      },
      {
        spanish: "La profesora, quien vive aquí, enseña español.",
        armenian: "Ուսուցչուհին, ով այստեղ է ապրում, իսպաներեն է դասավանդում։"
      }
    ]
  },
  {
    id: 24,
    title: "23. Կարճ ամփոփում",
    titleEs: "Resumen rápido",
    description: "Ամենակարևորը հիշելու համար Quick Reference Cheat Sheet:",
    table: {
      headers: ["Տեսակ", "Օրինակներ"],
      rows: [
        ["Ենթակա", "yo, tú, él, ella, nosotros..."],
        ["Ուղիղ լրացում", "me, te, lo, la, los, las"],
        ["Անուղղակի լրացում", "me, te, le, les, nos, os, les"],
        ["Վերադարձական", "me, te, se, nos, os, se"],
        ["Նախդիրից հետո", "mí, ti, él, ella, nosotros..."],
        ["Սեփականության", "mi, tu, su, mío, tuyo, suyo..."],
        ["Ցուցական", "este, ese, aquel, esto, eso..."],
        ["Հարցական", "qué, quién, cuál, dónde, cómo..."],
        ["Անորոշ", "alguien, nadie, algo, nada, ninguno..."],
        ["Հարաբերական", "que, quien, el que, cuyo..."]
      ]
    },
    examples: [],
    extraText: "💡 Հիշե՛ք ամենակարևոր կանոնները.\n\n" +
      "1. lo / la / los / las = ուղիղ լրացում, «ինչ / ում»։\n" +
      "2. le / les = անուղղակի լրացում, «ում / ում համար»։\n" +
      "3. Me, te, se, nos, os, se = վերադարձական բայերի հետ։\n" +
      "4. Mí / ti = նախդիրներից հետո (para mí, sin ti)։\n" +
      "5. Conmigo / contigo = ինձ հետ / քեզ հետ (ոչ թե con mí / con ti)։\n" +
      "6. Le/les + lo/la/los/las կողք-կողքի լինելիս դառնում է se lo / se la / se los / se las (Le doy el libro -> Se lo doy):"
  }
];

// --- 6 Games Configuration ---

export interface MatchingPair {
  id: string;
  left: string; // Spanish version
  right: string; // Armenian translation
}

export interface SentenceGameQuestion {
  id: number;
  sentenceWithBlank: string;
  options: string[];
  correctAnswer: string;
  fullTranslation: string;
  contextHint: string;
  explanation: string;
}

export interface ClassificationItem {
  id: number;
  text: string;
  category: "Direct" | "Indirect";
  pronounUsed: string;
  meaning: string;
  explanation: string;
}

export interface TransformerQuestion {
  id: number;
  inputPhrase: string; // "Doy el libro a Carlos"
  clue: string; // "le + lo"
  correctAnswer: string; // "Se lo doy"
  armenian: string; // "Ես այն տալիս եմ նրան"
  explanation: string;
}

export interface ReflexivePlacementQuestion {
  id: number;
  options: string[];
  correctAnswers: string[]; // multi-option support where appropriate, e.g. ["Me voy a levantar", "Voy a levantarme"]
  armenian: string;
  clue: string;
  explanation: string;
}

export interface FlashcardItem {
  id: number;
  type: string;
  spanish: string;
  armenian: string;
  example: string;
  exampleTranslation: string;
}

// GAME 1 Data: Matching Pairs
export const matchingPairsData: MatchingPair[] = [
  { id: "p1", left: "yo", right: "ես" },
  { id: "p2", left: "tú", right: "դու" },
  { id: "p3", left: "nosotros", right: "մենք" },
  { id: "p4", left: "conmigo", right: "ինձ հետ" },
  { id: "p5", left: "contigo", right: "քեզ հետ" },
  { id: "p6", left: "para mí", right: "ինձ համար" },
  { id: "p7", left: "lo", right: "նրան/այն (արական)" },
  { id: "p8", left: "la", right: "նրան/այն (իգական)" },
  { id: "p9", left: "se", right: "նրան/նրանց (երբ հաջորդում է lo/la)" },
  { id: "p10", left: "este", right: "այս (արական)" }
];

// GAME 2 Data: Fill-in-the-blank Sentence Quiz
export const sentenceQuestions: SentenceGameQuestion[] = [
  {
    id: 1,
    sentenceWithBlank: "Carlos compra el libro. Él _____ compra.",
    options: ["lo", "la", "le", "se"],
    correctAnswer: "lo",
    fullTranslation: "Կառլոսը գնում է գիրքը։ Նա այն գնում է։",
    contextHint: "el libro-ն արական եզակի է",
    explanation: "'el libro' բառը փոխարինվում է 'lo' ուղիղ դերանունով, քանի որ այն արական եզակի գոյական է:"
  },
  {
    id: 2,
    sentenceWithBlank: "Preparo la maleta. _____ preparo.",
    options: ["lo", "la", "las", "me"],
    correctAnswer: "la",
    fullTranslation: "Ես պատրաստում եմ ճամպրուկը։ Ես այն պատրաստում եմ։",
    contextHint: "la maleta-ն իգական եզակի է",
    explanation: "'la maleta' բաղադրիչը իգական եզակի է, ուստի ուղիղ լրացման դերանունը պետք է լինի 'la':"
  },
  {
    id: 3,
    sentenceWithBlank: "Escribo a mi madre. _____ escribo.",
    options: ["la", "le", "lo", "se"],
    correctAnswer: "le",
    fullTranslation: "Ես գրում եմ մայրիկիս։ Ես նրան գրում եմ։",
    contextHint: "հարցը՝ ո՞ւմ համար (անուղղակի լրացում)",
    explanation: "Մայրիկին գրելը (escribo a mi madre) պատասխանում է «ում» հարցին, հետևաբար օգտագործվում է անուղղակի 'le' դերանունը:"
  },
  {
    id: 4,
    sentenceWithBlank: "Compro los libros. _____ compro.",
    options: ["los", "las", "lo", "se"],
    correctAnswer: "los",
    fullTranslation: "Ես գնում եմ գրքերը։ Ես դրանք գնում եմ։",
    contextHint: "los libros-ը արական հոգնակի է",
    explanation: "'los libros' բառը հոգնակի արական է, ուստի ուղիղ լրացումը 'los' է:"
  },
  {
    id: 5,
    sentenceWithBlank: "Tú _____ hablas rápido.",
    options: ["nos", "me", "tú", "te"],
    correctAnswer: "tú",
    fullTranslation: "Դու արագ ես խոսում։",
    contextHint: "Ենթակա դերանուն (ով է խոսում)",
    explanation: "Այստեղ անհրաժեշտ է ենթակա դերանունը (tú), որը ցույց է տալիս գործողություն կատարողին:"
  }
];

// GAME 3 Data: Direct vs Indirect classification
export const classificationItems: ClassificationItem[] = [
  {
    id: 1,
    text: "Veo a Carlos (Lo veo)",
    category: "Direct",
    pronounUsed: "Lo",
    meaning: "Ես տեսնում եմ Կառլոսին",
    explanation: "Կառլոսը գործողության ուղղակի առարկան է (տեսնում եմ ո՞ւմ - Կառլոսին)։"
  },
  {
    id: 2,
    text: "Doy un libro a Carlos (Le doy un libro)",
    category: "Indirect",
    pronounUsed: "Le",
    meaning: "Ես Կառլոսին գիրք եմ տալիս",
    explanation: "Կառլոսը ստացողն է, անուղղակի լրացումը (տալիս եմ ի՞նչ - գիրքը, ո՞ւմ - Կառլոսին)։"
  },
  {
    id: 3,
    text: "Compro la camisa (La compro)",
    category: "Direct",
    pronounUsed: "La",
    meaning: "Ես գնում եմ վերնաշապիկը",
    explanation: "Վերնաշապիկը գործողության անմիջական առարկան է (գնում եմ ի՞նչ - վերնաշապիկը)։"
  },
  {
    id: 4,
    text: "Escribo a mi madre (Le escribo)",
    category: "Indirect",
    pronounUsed: "Le",
    meaning: "Ես գրում եմ մայրիկիս",
    explanation: "Մայրիկը նամակի հասցեատերն է՝ անուղղակի կողմ (գրում եմ ո՞ւմ - մայրիկիս)։"
  },
  {
    id: 5,
    text: "Tengo los pasaportes (Los tengo)",
    category: "Direct",
    pronounUsed: "Los",
    meaning: "Ես ունեմ անձնագրերը",
    explanation: "Անձնագրերը անմիջական առարկան են (ունեմ ի՞նչ - անձնագրերը)։"
  }
];

// GAME 4 Data: Le/Les to Se Magic Transformer
export const transformerQuestions: TransformerQuestion[] = [
  {
    id: 1,
    inputPhrase: "Le doy el libro (le + lo)",
    clue: "Արական եզակի գիրքը տալիս եմ նրան",
    correctAnswer: "Se lo doy",
    armenian: "Ես այն տալիս եմ նրան։",
    explanation: "le-ն դառնում է se, որովհետև նրան հաջորդում է lo դերանունը։ Չի կարելի ասել le lo ❌"
  },
  {
    id: 2,
    inputPhrase: "Les compro las camisas (les + las)",
    clue: "Իգական հոգնակի վերնաշապիկները գնում եմ նրանց համար",
    correctAnswer: "Se las compro",
    armenian: "Ես դրանք գնում եմ նրանց համար։",
    explanation: "les-ը դառնում է se, իսկ las-ը փոխարինում է camisas-ը։ Չի կարելի ասել les las ❌"
  },
  {
    id: 3,
    inputPhrase: "Doy el regalo a Carlos (le + lo)",
    clue: "Ես նվերը տալիս եմ Կառլոսին",
    correctAnswer: "Se lo doy",
    armenian: "Ես այն նրան տալիս եմ։",
    explanation: "Անուղղակի լրացումը le (Carlos-ին) + ուղիղ lo (el regalo/նվերը) միասին տալիս են Se lo doy:"
  },
  {
    id: 4,
    inputPhrase: "Explico las reglas a ellos (les + las)",
    clue: "Ես բացատրում եմ կանոնները նրանց",
    correctAnswer: "Se las explico",
    armenian: "Ես դրանք բացատրում եմ նրանց։",
    explanation: "les (ellos-ին) + las (las reglas/կանոնները) դառնում է Se las explico:"
  }
];

// GAME 5: Reflexive Placement Puzzle (Infinitives / Imperatives)
export const reflexiveQuestions: ReflexivePlacementQuestion[] = [
  {
    id: 1,
    options: ["Me voy a levantar", "Voy a levantarme", "Voy a me levantar"],
    correctAnswers: ["Me voy a levantar", "Voy a levantarme"],
    armenian: "Ես պատրաստվում եմ վեր կենալ։",
    clue: "Infinitivo-ի դեպքում դերանունը կարող է լինել բայից առաջ կամ կպած նրան",
    explanation: "Երկու տարբերակն էլ լիովին ճիշտ են: 'Voy a me levantar' տարբերակը սխալ է, քանի որ դերանունը չի կարող կիսել փակ բառակապակցությունը:"
  },
  {
    id: 2,
    options: ["No te levantes", "No levántate", "No te levantas"],
    correctAnswers: ["No te levantes"],
    armenian: "Վեր մի՛ կաց։",
    clue: "Ժխտական հրամայական (No + դերանուն + բայ)",
    explanation: "Ժխտական հրամայականում դերանունը միշտ բայից առաջ է և առանձին: Կպած տարբերակները միայն դրական հրամայականին են բնորոշ:"
  },
  {
    id: 3,
    options: ["Dímelo", "Me lo di", "Dímelolo"],
    correctAnswers: ["Dímelo"],
    armenian: "Ասա՛ դա ինձ։",
    clue: "Դրական հրամայական (Բայ + ում + ինչ միաձուլված)",
    explanation: "Դրական հրամայականում դերանունները կպչում են բայի վերջին՝ dime (ասա ինձ), dímelo (ասա դա ինձ)։"
  },
  {
    id: 4,
    options: ["Te estoy escuchando", "Estoy escuchándote", "Estoy te escuchando"],
    correctAnswers: ["Te estoy escuchando", "Estoy escuchándote"],
    armenian: "Ես լսում եմ քեզ։",
    clue: "Gerundio-ի հետ (-ando/-iendo) երկու տարբերակներն էլ",
    explanation: "Համարժեք են 'Te estoy escuchando' (բայից առաջ) և 'Estoy escuchándote' (gerundio-ին կպած՝ վերջինիս վրա շեշտադրմամբ tilde-ով):"
  }
];

// GAME 6: Flashcard items for self study & quiz
export const flashcardData: FlashcardItem[] = [
  {
    id: 1,
    type: "Սեփականության (Possessive)",
    spanish: "mi casa / mis libros",
    armenian: "իմ տունը / իմ գրքերը",
    example: "Mi casa es grande.",
    exampleTranslation: "Իմ տունը մեծ է։"
  },
  {
    id: 2,
    type: "Սեփականության Երկար ձև",
    spanish: "mío / mía / míos / mías",
    armenian: "իմը",
    example: "Este libro es mío.",
    exampleTranslation: "Այս գիրքը իմն է։"
  },
  {
    id: 3,
    type: "Ցուցական (Demostrativo)",
    spanish: "este libro",
    armenian: "այս գիրքը (մոտիկ)",
    example: "Este libro es interesante.",
    exampleTranslation: "Այս գիրքը հետաքրքիր է։"
  },
  {
    id: 4,
    type: "Ցուցական Չեզոք",
    spanish: "Eso / Esto",
    armenian: "դա / սա (չեզոք, անդեմ երևույթներ)",
    example: "Eso es verdad.",
    exampleTranslation: "Դա ճիշտ է։"
  },
  {
    id: 5,
    type: "Con-ի հետ հատուկ ձևեր",
    spanish: "conmigo / contigo",
    armenian: "ինձ հետ / քեզ հետ",
    example: "¿Quieres hablar conmigo?",
    exampleTranslation: "Ուզո՞ւմ ես խոսել ինձ հետ։"
  },
  {
    id: 6,
    type: "Անորոշ (Indefinido)",
    spanish: "alguien / nadie",
    armenian: "ինչ-որ մեկը / ոչ ոք",
    example: "No veo a nadie.",
    exampleTranslation: "Ես ոչ ոքի չեմ տեսնում։"
  }
];
