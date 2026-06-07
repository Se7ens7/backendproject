import type { PrismaClient } from '@/generated/prisma/client'
import {hashPassword} from '@/lib/passwordUtils'

export const seedDev = async (prisma: PrismaClient) => {
  // -------------------- NationTypes --------------------
  await prisma.nationType.createMany({
    data: [
      { name: 'Empire', description: 'A state ruled by an emperor' },
      { name: 'Kingdom', description: 'A state ruled by a king' },
      { name: 'Duchy', description: 'A territory ruled by a duke or duchess' },
      { name: 'Grand Duchy', description: 'A larger territory ruled by a duke or duchess' },
      { name: 'Principality', description: 'A territory ruled by a prince or princess' },
      { name: 'Republic', description: 'A state governed without a monarch' },
      { name: 'Electorate', description: 'A state ruled by an Elector of the Holy Roman Empire' },
      { name: 'Confederation', description: 'A union of semi-independent states' },
      { name: 'Free City', description: 'An autonomous self-governing city-state' },
      { name: 'Protectorate', description: 'A nominally independent state under the protection of a stronger power' },
    ],
    skipDuplicates: true,
  })

  const empire = await prisma.nationType.findUnique({ where: { name: 'Empire' } })
  const kingdom = await prisma.nationType.findUnique({ where: { name: 'Kingdom' } })
  const duchy = await prisma.nationType.findUnique({ where: { name: 'Duchy' } })

  // -------------------- Nations --------------------
  await prisma.nation.createMany({
    data: [
      { name: 'French Empire', leader: 'Napoleon Bonaparte',imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Flag_of_the_First_French_Empire_%281804-1815%29_with_coat_of_arms.webp/960px-Flag_of_the_First_French_Empire_%281804-1815%29_with_coat_of_arms.webp.png" ,capital: "Paris" , major: true,nationTypeId: empire!.id },
      { name: 'Austrian Empire', leader: 'Francis II',imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Flag_of_the_Habsburg_Monarchy.svg/1200px-Flag_of_the_Habsburg_Monarchy.svg.png",capital: "Vienna", major: true , nationTypeId: empire!.id },
      { name: 'Russian Empire', leader: 'Alexander I',imageURL: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f3/Flag_of_Russia.svg/1200px-Flag_of_Russia.svg.png",capital: "St. Petersburg", major: true, nationTypeId: empire!.id },
      { name: 'United Kingdom', leader: 'George III', imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Flag_of_the_United_Kingdom_%283-5%29.svg/1280px-Flag_of_the_United_Kingdom_%283-5%29.svg.png",capital: "London", major: true,nationTypeId: kingdom!.id },
      { name: 'Kingdom of Bavaria', leader: 'Maximilian I Joseph', imageURL: "https://upload.wikimedia.org/wikipedia/commons/1/16/Flag_of_Bavaria_%28striped%29.svg",capital: "Munich", major: false, nationTypeId: kingdom!.id },
      { name: 'Kingdom of Prussia', leader: 'Frederick William III',imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Flag_of_Prussia_%281892-1918%29.svg/1024px-Flag_of_Prussia_%281892-1918%29.svg.png",capital: "Berlin", major: true, nationTypeId: kingdom!.id },
      { name: 'Kingdom of Denmark-Norway', leader: 'Frederick VI',imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Flag_of_Denmark.svg/1016px-Flag_of_Denmark.svg.png",capital: "Copenhagen", major: false, nationTypeId: kingdom!.id },
      { name: 'Kingdom of Saxony', leader: 'Frederick Augustus I of Saxony', imageURL: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Flagge_K%C3%B6nigreich_Sachsen_%281815-1918%29.svg",capital: "Dresden", major: false, nationTypeId: duchy!.id },
      { name: 'Duchy of Nassau', leader: 'Frederick Augustus', imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Flagge_Herzogtum_Nassau_%281806-1866%29.svg/1200px-Flagge_Herzogtum_Nassau_%281806-1866%29.svg.png",capital: "Weilburg", major: false, nationTypeId: duchy!.id },
      { name: 'Duchy of Warsaw', leader: 'Frederick Augustus I of Saxony',imageURL: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Flag_of_the_Duchy_of_Warsaw.svg/1200px-Flag_of_the_Duchy_of_Warsaw.svg.png",capital: "Warsaw", major: false, nationTypeId: duchy!.id },
    ],
    skipDuplicates: true,
  })

  const france = await prisma.nation.findUnique({ where: { name: 'French Empire' } })
  const britain = await prisma.nation.findUnique({ where: { name: 'United Kingdom' } })
  const prussia = await prisma.nation.findUnique({ where: { name: 'Kingdom of Prussia' } })
  const russia = await prisma.nation.findUnique({ where: { name: 'Russian Empire' } })
  const warsaw = await prisma.nation.findUnique({ where: { name: 'Duchy of Warsaw' } })
  const austria = await prisma.nation.findUnique({ where: { name: 'Austrian Empire' } })
  const bavaria = await prisma.nation.findUnique({ where: { name: 'Kingdom of Bavaria' } })
  const denmark = await prisma.nation.findUnique({ where: { name: 'Kingdom of Denmark-Norway' } })
  const saxony = await prisma.nation.findUnique({ where: { name: 'Kingdom of Saxony' } })
  const nassau = await prisma.nation.findUnique({ where: { name: 'Duchy of Nassau' } })

  // -------------------- Users --------------------
  await prisma.user.createMany({
    data: [
      { email: 'admin@example.com', username: 'admin', password: hashPassword('admin123'), role: 'Admin' },
      { email: 'user1@example.com', username: 'user1', password: hashPassword('password123'), role: 'User' },
      { email: 'editor1@example.com', username: 'editor1', password: hashPassword('editor123'), role: 'Editor' },
      { email: 'HeadAdmin@example.com', username: 'Bigbossman', password: hashPassword('headadmin123'), role: 'HeadAdmin'},
    ],
    skipDuplicates: true,
  })

  const user1 = await prisma.user.findUnique({ where: { email: 'user1@example.com' } })
  const admin = await prisma.user.findUnique({where: {email: 'admin@example.com'}})

  // -------------------- Equipment --------------------
  await prisma.equipment.createMany({
    data: [
      { name: 'Charleville Musket Model 1777', description: 'Standard-issue French musket', type: 'Firearm' },
      { name: 'Long Land Pattern Brown Bess', description: 'Standard-issue British musket', type: 'Firearm' },
      { name: 'Prussian Model 1809 Musket', description: 'Standard-issue Prussian musket', type: 'Firearm' },
      { name: 'Austrian Model 1798/1805 Musket', description: 'Standard-issue Austrian musket', type: 'Firearm' },
      { name: 'Russian Model 1808 Musket', description: 'Standard-issue Russian musket', type: 'Firearm' },
      { name: 'Danish Model 1760/89 Musket', description: 'Standard-issue Danish musket', type: 'Firearm' },
      { name: 'Socket Bayonet', description: 'Spike that fits over the muzzle of a musket for close combat', type: 'Spike' },
      { name: 'Sword', description: 'Light sword used for close combat, mainly used by officers', type: 'Sword' },
      { name: 'Sabre', description: 'Curved sword used for close combat', type: 'Sword' },
      { name: 'Pike', description: 'Very long polearm primarily used against cavalry', type: 'Spike' },
      { name: 'Lance', description: 'Long spear used by cavalry units', type: 'Spike' },
      { name: 'Sapper Axe', description: 'Heavy axe used by sappers to clear obstacles', type: 'Tool' },
      { name: 'Canon de campagne 8 livres', description: 'french 8-Pounder cannon', type: 'HeavyWeaponry'},
      { name: 'Roundshot', description: 'Cannonball used by artillery regiments', type: 'Munition'},
      { name: 'Paper cartridge pouch', description: 'pouch containing ~60 paper cartridges', type: 'Munition'},


    ],
    skipDuplicates: true,
  })

  // -------------------- Equipment lookup --------------------
  const charleville = await prisma.equipment.findUnique({
    where: { name: 'Charleville Musket Model 1777' },
  })
  const brownBess = await prisma.equipment.findUnique({
    where: { name: 'Long Land Pattern Brown Bess' },
  })
  const prussianMusket = await prisma.equipment.findUnique({
    where: { name: 'Prussian Model 1809 Musket' },
  })
  const austrianMusket = await prisma.equipment.findUnique({
    where: { name: 'Austrian Model 1798/1805 Musket' },
  })
  const russianMusket = await prisma.equipment.findUnique({
    where: { name: 'Russian Model 1808 Musket' },
  })
  const danishMusket = await prisma.equipment.findUnique({
    where: { name: 'Danish Model 1760/89 Musket' },
  })

  const bayonet = await prisma.equipment.findUnique({
    where: { name: 'Socket Bayonet' },
  })
  const cartridge = await prisma.equipment.findUnique({
    where: { name: 'Paper cartridge pouch' },
  })

  const sabre = await prisma.equipment.findUnique({
    where: { name: 'Sabre' },
  })

  const lance = await prisma.equipment.findUnique({
    where: { name: 'Lance' },
  })


  // -------------------- Regiments --------------------
  await prisma.regiment.createMany({
    data: [
      {
        name: '1er Régiment de Grenadiers de la garde',
        nickname: 'La Vieille Garde',
        yearFormed: new Date('1804-01-01'),
        manPower: 1300,
        type: 'LineInfantry',
        description: 'Napoleon\'s elite imperial guard',
        nationId: france!.id,
        imageURL: "https://i0.wp.com/www.jemimafawr.co.uk/wp-content/uploads/2019/06/French-Old-Guard-Painting-1.jpg?resize=640%2C466&ssl=1",
        imageCOA: "https://i.namu.wiki/i/CcF5KW4jEwbAXmUJkTSw3Y4iqJOnriTSk2NbgcncKkBj95K120jiSsfdiMWVphI3Of1yaQGJzA_JX6W_ueUA1g.webp",
      },
      {
        name: '42nd Regiment of Foot',
        nickname: 'Black Watch',
        yearFormed: new Date('1739-01-01'),
        manPower: 1000,
        type: 'LineInfantry',
        description: 'Elite highland infantry',
        nationId: britain!.id,
        imageURL: "https://www.super-hobby.co.uk/zdjecia/6/6/9/2382_rd.jpg",
        imageCOA: "https://mrflag.com/wp-content/uploads/2024/02/mrflag_42ndFoot-RegCol_120_120.jpg",
      },
      {
        name: '1. Leib-Garde-Regiment zu Fuß',
        yearFormed: new Date('1688-01-01'),
        manPower: 1200,
        type: 'LineInfantry',
        description: 'Elite prussian life guards',
        nationId: prussia!.id,
        imageURL: "https://upload.wikimedia.org/wikipedia/commons/5/51/1812_Regiment_Garde_zu_Fuss.jpg",
        imageCOA: "https://img263.imagevenue.com/loc96/th_120760454_prussia_battlecopie_122_96lo.jpg",
      },
      {
        name: 'Pavlovskiy Grenadiers Regiment',
        yearFormed: new Date('1796-01-01'),
        manPower: 2000,
        type: 'LineInfantry',
        description: 'highly respected elite Russian grenadiers',
        nationId: russia!.id,
        imageURL: "https://i.pinimg.com/originals/c9/73/25/c97325a1da5442395a7c149d312073dd.jpg",
        imageCOA: "https://www.crwflags.com/fotw/images/r/ru%5E830lc.gif",
      },
      {
        name: '1er Regiment de Lanciers Polonais de la Garde Impériale',
        nickname: 'Vistula lancers',
        yearFormed: new Date('1807-01-01'),
        manPower: 600,
        type: 'Cavalry',
        description: 'Famous elite polish cavalry of the Duchy of Warsaw',
        nationId: warsaw!.id,
        imageURL: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbhpUUH7BeZL7Z_p35-6w1MRu02O0zXjW4XKfjxaDOMujF8nYLa4xNZvGvi30wsSYQyv9Q8LBbRRFJyhtwmi1tP7DSd3e46qHzUgJAJh2CuBtkGTAa2tHdI5hNcomWrsPdfCE3g_uEB0Tu/s1600/charge.jpg",
        imageCOA: "https://preview.redd.it/digitized-version-of-the-polish-legions-flag-napoleonic-v0-zb6n4zntglfa1.jpg?width=1024&format=pjpg&auto=webp&s=794683d83677604ded542e97a6245a21ecd65cf9",
      },
      {
        name: 'Ungarisches Infanterie-Regiment Nr. 12',
        nickname: '12th Hungarian Infantry',
        yearFormed: new Date('1702-01-01'),
        manPower: 3500,
        type: 'LineInfantry',
        description: 'Austrian line infantry regiment of the Habsburg Army during the Napoleonic Wars',
        nationId: austria!.id,
        imageURL: "https://i.pinimg.com/736x/ab/95/b7/ab95b702edd8bae51592c8298256e145.jpg",
        imageCOA: "https://i.redd.it/qbgygptkyfv21.jpg",
      },
      {
        name: 'Leichtes Infanterie-Bataillon Nr. 1',
        yearFormed: new Date('1803-01-01'),
        manPower: 1200,
        type: 'LightInfantry',
        description: 'Bavarian light infantry. While Bavarian line infantry typically wore blue, the light infantry wore green.',
        nationId: bavaria!.id,
        imageURL: "https://i0.wp.com/www.jemimafawr.co.uk/wp-content/uploads/2025/10/Bavarian-3rd-Light-Bn.jpg?resize=536%2C644&ssl=1",
        imageCOA: "https://static.wikia.nocookie.net/empire-francais/images/e/e1/2._Linien-Inf.-Regt._%27Kronprinz%27.webp/revision/latest/thumbnail/width/360/height/360?cb=20250507062813",
      },
      {
        name: 'Københavns Infanteriregiment',
        yearFormed: new Date('1808-01-01'),
        manPower: 1000,
        type: 'LineInfantry',
        description: 'Standard line infantry regiment of the Denmark–Norway army during the Napoleonic Wars',
        nationId: denmark!.id,
        imageCOA: "https://upload.wikimedia.org/wikipedia/commons/3/33/Regimental_flag_of_Copenhagen_Infantry_Regiment.svg",
        imageURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTffWbZGmDbaS_qmYCI0SvrSB40zcfUjpJZrA&s",
      },
      {
        name: 'Linien-Infanterie-Regiment König',
        nickname: 'King’s Saxon Infantry',
        yearFormed: new Date('1764-01-01'),
        manPower: 2000,
        type: 'LineInfantry',
        description: 'Standard line infantry regiment of the Kingdom of Saxony, served with Saxon and later French Allied armies in the Napoleonic Wars',
        nationId: saxony!.id,
        imageURL: "https://befreiungskriege.wordpress.com/wp-content/uploads/2007/09/knoe07_55.jpg",
        imageCOA: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Flagge_des_s%C3%A4chsischen_Landtages.svg/330px-Flagge_des_s%C3%A4chsischen_Landtages.svg.png",
      },
      {
        name: '1. Nassauisches Infanterie-Regiment',
        yearFormed: new Date('1809-01-01'),
        manPower: 1200,
        type: 'LineInfantry',
        description: 'Line infantry regiment of the Duchy of Nassau that served during the Napoleonic Wars, wearing distinctive green uniforms',
        nationId: nassau!.id,
        imageURL: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZdIEi_hKroQfTPCDM4lTxcofBQJXko4X9WlxSiWjoy2msNOcrIOC1HvFTqd6bJjAKD5zkat8P9tTRtXzvKjbb1g8Zwn07Qza9K5q3I6gSYPwGcJzBjI6T2pqy9v2T355GTNtx4iS0K9hB/s1600/Nassau+Infantry+Bosiellier.jpg",
        imageCOA: "https://i.pinimg.com/736x/57/14/fc/5714fc2eb8e57283175fb47e66b9baec.jpg",
      },
    ],
    skipDuplicates: true,
  })

// -------------------- Regiment lookup --------------------
  const oldGuard = await prisma.regiment.findUnique({
    where: { name: '1er Régiment de Grenadiers de la garde' },
  })

  const blackWatch = await prisma.regiment.findUnique({
    where: { name: '42nd Regiment of Foot' },
  })

  const prussianGuard = await prisma.regiment.findUnique({
    where: { name: '1. Leib-Garde-Regiment zu Fuß' },
  })

  const pavlov = await prisma.regiment.findUnique({
    where: { name: 'Pavlovskiy Grenadiers Regiment' },
  })

  const polishLancers = await prisma.regiment.findUnique({
    where: { name: '1er Regiment de Lanciers Polonais de la Garde Impériale' },
  })

  const hungarianInf = await prisma.regiment.findUnique({
    where: { name: 'Ungarisches Infanterie-Regiment Nr. 12' },
  })

  const bavarianLight = await prisma.regiment.findUnique({
    where: { name: 'Leichtes Infanterie-Bataillon Nr. 1' },
  })

  const danishInf = await prisma.regiment.findUnique({
    where: { name: 'Københavns Infanteriregiment' },
  })

  const saxonInf = await prisma.regiment.findUnique({
    where: { name: 'Linien-Infanterie-Regiment König' },
  })

  const nassauInf = await prisma.regiment.findUnique({
    where: { name: '1. Nassauisches Infanterie-Regiment' },
  })


  // -------------------- Connect Equipment to Regiments --------------------
  await prisma.regiment.update({
    where: { id: oldGuard!.id },
    data: { equipment: { connect: [{ id: charleville!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: blackWatch!.id },
    data: { equipment: { connect: [{ id: brownBess!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: prussianGuard!.id },
    data: { equipment: { connect: [{ id: prussianMusket!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: pavlov!.id },
    data: { equipment: { connect: [{ id: russianMusket!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: polishLancers!.id },
    data: { equipment: { connect: [{ id: lance!.id }, { id: sabre!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: hungarianInf!.id },
    data: { equipment: { connect: [{ id: austrianMusket!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: bavarianLight!.id },
    data: { equipment: { connect: [{ id: charleville!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: danishInf!.id },
    data: { equipment: { connect: [{ id: danishMusket!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: saxonInf!.id },
    data: { equipment: { connect: [{ id: charleville!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })

  await prisma.regiment.update({
    where: { id: nassauInf!.id },
    data: { equipment: { connect: [{ id: charleville!.id }, { id: bayonet!.id }, { id: cartridge!.id }] } },
  })


  // -------------------- Users Favorites --------------------
  await prisma.user.update({
    where: { id: user1!.id },
    data: {
      favorites: {
        connect: [
          { id: oldGuard!.id },
          { id: blackWatch!.id },
          { id: pavlov!.id },
          { id: polishLancers!.id }
        ]
      }
    },
  })

  await prisma.user.update({
    where: { id: admin!.id },
    data: {
      favorites: {
        connect: [
          { id: nassauInf!.id },
        ]
      }
    },
  })

// -------------------- Campaigns --------------------
  await prisma.campaign.create({
    data: {
      name: 'Italian Campaign 1800–1801',
      description: 'Napoleon leads French forces in Northern Italy',
      descriptionLong: 'A key theatre of the War of the Second Coalition. After seizing political power in France, Napoleon Bonaparte led the newly formed Army of Reserve across the Alps into northern Italy to relieve French forces besieged by the Austrians. Through a daring Alpine crossing and strategic maneuvering Napoleon cut Austrian supply lines, forced the surrender of Genoa, and defeated the main Austrian army at the Battle of Marengo. The campaign secured French dominance in northern Italy and strengthened France’s bargaining position in peace negotiations, culminating in the Treaty of Lunéville in 1801.',
      startDate: new Date('1800-04-01'),
      endDate: new Date('1801-02-01'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: austria!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: pavlov!.id }] },
      imageURL: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Entr%C3%A9e_de_l%E2%80%99Arm%C3%A9e_fran%C3%A7aise_%C3%A0_Rome_-_Hippolyte_Lecomte.png",
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'War of the Third Coalition 1805',
      description: 'France against Austria, Russia, UK and allies',
      descriptionLong: 'Part of the Napoleonic Wars, this conflict saw France clash with a European coalition led by Austria, Russia, and Great Britain. Napoleon’s Grande Armée executed a rapid campaign in Germany and Italy, culminating in decisive victories at Ulm and Austerlitz. On the seas, the Royal Navy under Admiral Nelson destroyed the combined French and Spanish fleet at Trafalgar, solidifying British naval supremacy. The conflict reshaped the European balance of power and ended with the Treaty of Pressburg, confirming French supremacy on the continent. ',
      startDate: new Date('1805-08-01'),
      endDate: new Date('1805-12-02'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: austria!.id }, { id: russia!.id }, { id: britain!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: blackWatch!.id }] },
      imageURL: "https://www.worldhistory.org/img/r/p/750x750/17579.jpg?v=1705567149-1688638788"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'War of the Fourth Coalition 1806–1807',
      description: 'France against Prussia, Russia, Saxony, and allies',
      descriptionLong: 'A renewed coalition of European powers — led by Prussia and Russia — challenged Napoleon’s France. The French struck quickly, crushing Prussian forces at Jena–Auerstedt and seizing Berlin. After hard fighting against Russian armies at Eylau and Friedland, Napoleon forced a truce, leading to the Treaties of Tilsit in 1807. These agreements reorganised much of central Europe, diminished Prussian influence, and briefly secured peace between France and Russia.',
      startDate: new Date('1806-10-01'),
      endDate: new Date('1807-07-07'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: prussia!.id }, { id: russia!.id }, { id: saxony!.id }] },
      regiments: { connect: [{ id: prussianGuard!.id }, { id: pavlov!.id }] },
      imageURL: "https://upload.wikimedia.org/wikipedia/commons/6/63/Charles_Meynier_-_Napoleon_in_Berlin.png"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'Peninsular War 1807–1814',
      description: 'French invasion of Spain and Portugal',
      descriptionLong: 'A prolonged conflict on the Iberian Peninsula in which France’s attempts to enforce the Continental System and dominate Spain and Portugal triggered widespread popular resistance and the intervention of British forces under Arthur Wellesley (later the Duke of Wellington). After initial French occupation and the installation of Napoleon’s brother as King of Spain, fierce Spanish and Portuguese guerrilla warfare, combined with regular Allied victories, eventually pushed French forces out. The Peninsular War drained French military resources and contributed significantly to Napoleon’s ultimate downfall. ',
      startDate: new Date('1807-07-01'),
      endDate: new Date('1814-04-17'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: britain!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: blackWatch!.id }] },
      imageURL: "https://www.nam.ac.uk/sites/default/files/styles/slice_lg/public/2020-01/140957_slice.jpg.webp?itok=hrDaWGVo"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'War of the Fifth Coalition 1809',
      description: 'France against Austria and allies',
      descriptionLong: 'Austria once again challenged French hegemony in Europe with limited support from Britain. A series of battles in Central Europe saw fierce fighting, including engagements at Aspern–Essling and Wagram. Napoleon ultimately defeated the Austrian forces, forcing them to sue for peace and reaffirming French dominance in Central Europe. The war further demonstrated Napoleon’s military skill but also the rising cost of constant warfare.',
      startDate: new Date('1809-04-01'),
      endDate: new Date('1809-11-14'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: austria!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: hungarianInf!.id }] },
      imageURL: "https://www.worldhistory.org/img/r/p/1500x1500/17726.jpg"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'Russian Campaign 1812',
      description: 'Napoleon invades Russia',
      descriptionLong: 'Napoleon launched a massive invasion of Russia with one of the largest armies ever assembled, hoping to compel Tsar Alexander I to remain aligned with the Continental System. Initial advances reached Moscow, but the city was abandoned and largely burned by the retreating Russians. With winter approaching and supplies exhausted, the Grande Armée’s retreat became a disaster; thousands died from starvation, disease, cold, and constant Russian attacks. The campaign shattered Napoleon’s army and encouraged other European powers to rise against him.',
      startDate: new Date('1812-06-24'),
      endDate: new Date('1812-12-14'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: russia!.id }] },
      regiments: {
        connect: [
          { id: oldGuard!.id },
          { id: blackWatch!.id },
          { id: pavlov!.id },
          { id: polishLancers!.id },
          { id: hungarianInf!.id },
        ],
      },
      imageURL: "https://warfarehistorynetwork.com/wp-content/uploads/Napoleon-Bonaparte-during-the-Russian-Campaign-or-Patriotic-War-of-1812.jpg"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'War of the Sixth Coalition 1813–1814',
      description: 'Coalition forces push Napoleon back to France',
      descriptionLong: 'After the French defeat in Russia, a wide coalition — including Austria, Prussia, Russia, Britain, Spain, Portugal, and others — mobilised against Napoleon’s weakened forces. Despite some early French victories, the Allies won a decisive engagement at Leipzig and pushed into France, ultimately capturing Paris in March 1814. Napoleon abdicated and was exiled to Elba, marking the end of the First French Empire.',
      startDate: new Date('1813-03-01'),
      endDate: new Date('1814-04-11'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: austria!.id }, { id: prussia!.id }, { id: russia!.id }, { id: britain!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: blackWatch!.id }, { id: prussianGuard!.id }] },
      imageURL: "https://www.worldhistory.org/img/c/p/1600x900/17867.jpg"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'Hundred Days 1815',
      description: 'Napoleon returns from Elba, ends with Waterloo',
      descriptionLong: 'Following his exile on Elba, Napoleon escaped and returned to France in March 1815, raising a new army and briefly regaining the French throne. European powers quickly formed the Seventh Coalition to stop him. The campaign ended in June 1815 with Napoleon’s final defeat at the Battle of Waterloo, after which he was exiled to Saint Helena and the Napoleonic Wars came to a close.',
      startDate: new Date('1815-03-20'),
      endDate: new Date('1815-06-18'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: britain!.id }, { id: prussia!.id },] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: blackWatch!.id }] },
      imageURL: "https://www.worldhistory.org/img/c/p/1600x900/17974.jpg"
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'War of the Second Coalition 1798–1802',
      description: 'European coalition attempts to roll back French Revolutionary gains',
      descriptionLong:
      'The second major European alliance formed against Revolutionary France, composed chiefly of Britain, Austria, Russia, and other monarchies. The coalition initially made gains in Italy, Germany, and Holland, but French forces counterattacked decisively under generals such as Napoleon and Moreau. Fighting concluded with several treaties, including the Treaty of Lunéville and the Treaty of Amiens, that preserved much of France’s territorial gains and momentarily paused the broader conflict in Europe.',
      startDate: new Date('1798-11-01'),
      endDate: new Date('1802-03-25'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: {
        connect: [
          { id: austria!.id },
          { id: russia!.id },
          { id: britain!.id },
        ],
      },
      regiments: {
        connect: [
          { id: oldGuard!.id },
          { id: pavlov!.id },
          { id: blackWatch!.id },
          { id: hungarianInf!.id },
        ],
      },
      imageURL: 'https://www.worldhistory.org/img/r/p/500x600/17384.jpg?v=1683749119-1683796146',
    },
  });

  await prisma.campaign.create({
    data: {
      name: 'Egyptian Campaign 1798–1801',
      description: 'French expedition to Egypt against Ottoman and British interests',
      descriptionLong: 'A major expedition by French forces under Napoleon aimed at undermining British access to India and establishing French influence in the eastern Mediterranean. Despite early successes, including the Battle of the Pyramids, the campaign bogged down. The British navy destroyed the French fleet at the Battle of the Nile, isolating the army. French troops eventually surrendered after prolonged fighting against Ottoman, British, and local forces, and withdrew from Egypt.',
      startDate: new Date('1798-07-01'),
      endDate: new Date('1801-09-02'),
      attackers: { connect: [{ id: france!.id }] },
      defenders: { connect: [{ id: britain!.id }] },
      regiments: { connect: [{ id: oldGuard!.id }, { id: blackWatch!.id }] },
      imageURL: "https://i.natgeofe.com/n/07d46d3f-2142-4889-b033-7a0f4a3d2789/battle-pyramids-mamluk.jpg"
    },
  });

  // -------------------- Campaign lookups --------------------
  const italianCampaign1800 = await prisma.campaign.findUnique({
    where: { name: 'Italian Campaign 1800–1801' },
  });

  const warOfThirdCoalition = await prisma.campaign.findUnique({
    where: { name: 'War of the Third Coalition 1805' },
  });

  const warFourthCoalition = await prisma.campaign.findUnique({
    where: { name: 'War of the Fourth Coalition 1806–1807' },
  });

  const peninsularWar = await prisma.campaign.findUnique({
    where: { name: 'Peninsular War 1807–1814' },
  });

  const warFifthCoalition = await prisma.campaign.findUnique({
    where: { name: 'War of the Fifth Coalition 1809' },
  });

  const russianCampaign = await prisma.campaign.findUnique({
    where: { name: 'Russian Campaign 1812' },
  });

  const warSixthCoalition = await prisma.campaign.findUnique({
    where: { name: 'War of the Sixth Coalition 1813–1814' },
  });


  // -------------------- Battles --------------------
  await prisma.battle.create({
    data: {
      name: 'Battle of Borodino',
      description: 'Major battle in the Russian Campaign',
      startDate: new Date('1812-09-07'),
      attackerVictory: true,
      casualtiesAttackers: 30000,
      casualtiesDefenders: 45000,
      campaign: { connect: { id: russianCampaign!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: pavlov!.id }, { id: hungarianInf!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Austerlitz',
      description: 'Decisive victory for Napoleon against Austria and Russia',
      startDate: new Date('1805-12-02'),
      attackerVictory: true,
      casualtiesAttackers: 9000,
      casualtiesDefenders: 36000,
      campaign: { connect: { id: warOfThirdCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: pavlov!.id }, { id: prussianGuard!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Trafalgar',
      description: 'Naval battle where Britain defeated the French and Spanish fleets',
      startDate: new Date('1805-10-21'),
      attackerVictory: false,
      casualtiesAttackers: 4500,
      casualtiesDefenders: 1500,
      campaign: { connect: { id: warOfThirdCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: blackWatch!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Leipzig',
      description: 'The Battle of Nations, Napoleon defeated by coalition',
      startDate: new Date('1813-10-16'),
      attackerVictory: false,
      casualtiesAttackers: 58000,
      casualtiesDefenders: 54000,
      campaign: { connect: { id: warSixthCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: {
        connect: [
          { id: prussianGuard!.id },
          { id: hungarianInf!.id },
          { id: pavlov!.id },
        ],
      },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Jena–Auerstedt',
      description: 'Napoleon defeats the Prussians decisively',
      startDate: new Date('1806-10-14'),
      attackerVictory: true,
      casualtiesAttackers: 14000,
      casualtiesDefenders: 27000,
      campaign: { connect: { id: warFourthCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: prussianGuard!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Wagram',
      description: 'Napoleon defeats the Austrian army near Vienna',
      startDate: new Date('1809-07-05'),
      attackerVictory: true,
      casualtiesAttackers: 34000,
      casualtiesDefenders: 40000,
      campaign: { connect: { id: warFifthCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: pavlov!.id }, { id: hungarianInf!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Copenhagen',
      description: 'British attack the Danish fleet to prevent Napoleon from using it',
      startDate: new Date('1807-09-02'),
      attackerVictory: true,
      casualtiesAttackers: 600,
      casualtiesDefenders: 2000,
      campaign: { connect: { id: peninsularWar!.id } },
      attackerRegiments: { connect: [{ id: blackWatch!.id }] },
      defenderRegiments: { connect: [{ id: danishInf!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Lützen',
      description: 'Napoleon defeats the combined Russian and Prussian forces',
      startDate: new Date('1813-05-02'),
      attackerVictory: true,
      casualtiesAttackers: 16000,
      casualtiesDefenders: 21000,
      campaign: { connect: { id: warSixthCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: prussianGuard!.id }, { id: pavlov!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Bautzen',
      description: 'Napoleon defeats the Russian and Prussian forces',
      startDate: new Date('1813-05-20'),
      attackerVictory: true,
      casualtiesAttackers: 13000,
      casualtiesDefenders: 20000,
      campaign: { connect: { id: warSixthCoalition!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: prussianGuard!.id }, { id: pavlov!.id }] },
    },
  });

  await prisma.battle.create({
    data: {
      name: 'Battle of Marengo',
      description: 'Napoleon defeats the Austrians in Northern Italy',
      startDate: new Date('1800-06-14'),
      attackerVictory: true,
      casualtiesAttackers: 12000,
      casualtiesDefenders: 15000,
      campaign: { connect: { id: italianCampaign1800!.id } },
      attackerRegiments: { connect: [{ id: oldGuard!.id }] },
      defenderRegiments: { connect: [{ id: hungarianInf!.id }] },
    },
  });
}
