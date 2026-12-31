// Content and photographs from the Gondwana Engineering company profile
// supplied by the company (21-page profile PDF). Facts not given in the
// profile — email, slogan, social links and product prices — are
// omitted rather than invented. Phone and fax numbers were confirmed
// by the company contact on 31 December 2026.

import headOffice from '../assets/head-office.jpg'
import headOfficeCompound from '../assets/head-office-compound.jpg'
import designDepartment from '../assets/design-supervision-department.jpg'
import geotechnicalDepartment from '../assets/geotechnical-department.jpg'
import laboratoryDepartment from '../assets/laboratory-department.jpg'
import laboratoryEquipment from '../assets/laboratory-equipment.jpg'
import laboratoryTesting from '../assets/laboratory-testing.jpg'
import workshop from '../assets/workshop.jpg'
import workshopMachines from '../assets/workshop-machines.jpg'
import drillingRig from '../assets/drilling-rig.jpg'
import bridgeFoundation from '../assets/bridge-foundation-investigation.jpg'
import waterWellDrilling from '../assets/water-well-drilling.jpg'
import gpsSurvey from '../assets/gps-survey.jpg'
import terrainEvaluation from '../assets/terrain-evaluation.jpg'
import slopeStability from '../assets/slope-stability.jpg'
import siteDrilling from '../assets/site-investigation-drilling.jpg'
import trailerRig from '../assets/trailer-drilling-rig.jpg'

export const site = {
  name: 'Gondwana Engineering',
  fullName: 'Gondwana Engineering Private Limited Company (PLC)',
  description: 'Highway and bridge design and supervision, geotechnical investigation, laboratory testing, workshop production and water well drilling.',
  address: 'Near Saris Telecommunication, Nifas Silk Lafto Subcity, House No. 096, Addis Ababa, Ethiopia',
  postalAddress: 'P.O. Box 23976 Code 1000, Addis Ababa, Ethiopia',
  addressShort: 'Near Saris Telecommunication, Addis Ababa',
  phone: '+251-114-407-468 / +251-911-202-223',
  phonePrimary: '+251-911-202-223',
  fax: '+251-114-407-469',
  category: 'Category I Highway and Bridge Consulting Firm',
  established: 'Established in 1998'
}

export const images = {
  hero: drillingRig,
  heroAlt: 'Gondwana Engineering crawler-mounted drilling rig during site investigation',
  introduction: headOffice,
  introductionAlt: 'Gondwana Engineering head office in Addis Ababa',
  showcase: waterWellDrilling,
  showcaseAlt: 'High-capacity Gondwana drilling rig working on a water well in Sarbet, Addis Ababa',
  aboutMain: headOffice,
  aboutMainAlt: 'Gondwana Engineering head office in Addis Ababa',
  aboutSecondary: laboratoryDepartment,
  aboutSecondaryAlt: 'Gondwana Engineering laboratory department',
  aboutHero: headOfficeCompound,
  aboutHeroAlt: 'Gondwana Engineering head office compound with drilling equipment',
  servicesHero: siteDrilling,
  servicesHeroAlt: 'Gondwana Engineering drilling rig during bridge foundation investigation',
  productsHero: workshop,
  productsHeroAlt: 'Gondwana Engineering workshop machines',
  contactHero: headOffice,
  contactHeroAlt: 'Gondwana Engineering head office in Addis Ababa',
  projectsHero: terrainEvaluation,
  projectsHeroAlt: 'Terrain evaluation during Gondwana Engineering field investigation'
}

export const company = {
  overview:
    'Gondwana Engineering is a licensed private limited company in Ethiopia specialising in a broad range of civil engineering services. It was established in 1998 as Gondwana Consulting Engineers and changed its name to Gondwana Engineering in 2000. The firm is registered and licensed as a Category I Highway and Bridge Consulting Firm.',
  history:
    'From its head office near Saris Telecommunication in Addis Ababa, on a 1,300 square metre plot with a design studio, laboratory, workshop, display room and administrative offices, the firm serves individuals, non-governmental organisations and governmental institutions.',
  vision:
    'Gondwana Engineering aspires to be recognised as a consultant of choice and the most prestigious civil engineering company, particularly in design and supervision of highways, roads and geotechnical services in the continent, and to grow in an innovative and environmentally friendly way.',
  mission:
    'To provide superior services in highway design and supervision, laboratory testing, production of testing appliances, ground investigation and water well drilling and development that meet or exceed our customers’ expectations.',
  goals: [
    'Participate in complex highway design and supervision projects and geotechnical services, working towards regional and international recognition.',
    'Increase production of soil laboratory testing equipment and accessories in quality and volume, creating a one-stop facility for end users.',
    'Upgrade water well drilling and development services to meet the growing demand in the water sector.',
    'Diversify into related services such as hydrogeological investigation and mineral exploration.'
  ],
  team:
    'The firm brings together engineers, geologists, materials, software and GIS experts, and a hydrologist.',
  facilities:
    'The head office is equipped with a design studio, a well-established soil laboratory, its own workshop and display room, drilling rigs, surveying equipment, hand-held GPS units and vehicles.'
}

export const departments = [
  {
    id: 'design-supervision',
    name: 'Design and Supervision Department',
    description: 'Road and bridge design from planning through completion and maintenance, including contract administration and construction supervision.',
    image: designDepartment,
    imageAlt: 'Gondwana Engineering Design and Supervision Department office'
  },
  {
    id: 'geotechnical',
    name: 'Geotechnical Department',
    description: 'Soil survey and sampling, bridge foundation investigation, slope stability analysis and site investigation for hydro, drinking water and irrigation dams.',
    image: geotechnicalDepartment,
    imageAlt: 'Gondwana Engineering Geotechnical Department office'
  },
  {
    id: 'laboratory',
    name: 'Laboratory Department',
    description: 'Testing of construction materials, analysis and interpretation of results in the company’s own soil laboratory.',
    image: laboratoryDepartment,
    imageAlt: 'Gondwana Engineering Laboratory Department'
  },
  {
    id: 'workshop',
    name: 'Workshop',
    description: 'Production of bridge steel bearings and laboratory equipment such as compaction and CBR molds, rammers, extruders, laboratory ovens, soaking tanks and water baths.',
    image: workshop,
    imageAlt: 'Gondwana Engineering workshop machines'
  }
]

export const services = [
  {
    id: 'land-survey-gis',
    title: 'Land Survey and GIS',
    short: 'Route location, topographic surveys, cadastral mapping and Geographic Information Systems.',
    detail: 'Efficient and advanced equipment and facilities for route location, topographic surveys and data processing, with GIS applied to different sectors.',
    image: gpsSurvey,
    imageAlt: 'GPS observation during Gondwana Engineering land survey work',
    includes: ['Land survey', 'Route location and topographic surveys', 'Cadastral mapping', 'GIS services']
  },
  {
    id: 'road-design',
    title: 'Road Design',
    short: 'Highways, rural and feeder roads, and urban and compound roads.',
    detail: 'Professional road design services from planning through completion and maintenance, including inspection and evaluation of existing roads and pavement rehabilitation and re-strengthening.',
    image: terrainEvaluation,
    imageAlt: 'Terrain evaluation during Gondwana Engineering road investigation',
    includes: ['Highways', 'Rural and feeder roads', 'Urban and compound roads', 'Inspection and evaluation of existing roads']
  },
  {
    id: 'bridge-design',
    title: 'Bridge Design',
    short: 'Design of all kinds of highway bridges, with inspection and condition surveys.',
    detail: 'Design of all kinds of highway bridges, bridge inspection and condition surveys, and bridge maintenance and management administration.',
    image: bridgeFoundation,
    imageAlt: 'Bridge foundation investigation through trenching by Gondwana Engineering',
    includes: ['Highway bridge design', 'Bridge inspection and condition surveys', 'Bridge maintenance and management']
  },
  {
    id: 'supervision-contract-administration',
    title: 'Construction Supervision and Contract Administration',
    short: 'Contract administration and construction supervision for road and bridge works.',
    detail: 'Contract administration and construction supervision, supporting highway and bridge projects through construction in all types of terrain.',
    image: designDepartment,
    imageAlt: 'Gondwana Engineering Design and Supervision Department office',
    includes: ['Contract administration', 'Construction supervision', 'Road and bridge works supervision']
  },
  {
    id: 'geotechnical-investigation',
    title: 'Geotechnical and Site Investigation',
    short: 'Soil survey, bridge foundation investigation, slope stability and dam site investigation.',
    detail: 'Soil survey and sampling for new, upgrading and rehabilitation road projects; bridge foundation investigation and bearing capacity calculation through test pitting and rotary drilling; site investigation for hydro, drinking water and irrigation dams; and slope stability analysis with remedial measures.',
    image: drillingRig,
    imageAlt: 'Gondwana Engineering crawler-mounted drilling rig during site investigation',
    includes: ['Soil survey and sampling', 'Bridge foundation investigation', 'Site investigation for dams', 'Slope stability analysis']
  },
  {
    id: 'pavement-materials-investigation',
    title: 'Pavement and Construction Materials Investigation',
    short: 'Pavement condition surveys, thickness design and construction material investigation.',
    detail: 'Construction material investigation and location, pavement condition survey and evaluation using modern techniques, and pavement thickness design for new, upgrading, rehabilitation and airfield projects.',
    image: slopeStability,
    imageAlt: 'Slope stability analysis by Gondwana Engineering',
    includes: ['Construction material investigation and location', 'Pavement condition survey and evaluation', 'Pavement thickness design, including airfields']
  },
  {
    id: 'materials-testing-laboratory',
    title: 'Materials Testing Laboratory',
    short: 'Testing of construction materials, with analysis and interpretation of results.',
    detail: 'A well-established soil laboratory furnished with modern equipment for tests related to civil construction, including interpreting and recommending tests on engineering construction materials.',
    image: laboratoryEquipment,
    imageAlt: 'Testing equipment in the Gondwana Engineering laboratory',
    includes: ['Testing of construction materials', 'Analysis and interpretation of results', 'Recommending tests on engineering materials']
  },
  {
    id: 'water-well-drilling',
    title: 'Hydrogeology and Water Well Drilling',
    short: 'Hydrogeological and hydraulic designs, water well drilling and development.',
    detail: 'Hydrogeological and hydraulic designs, together with water well drilling and development using the company’s own drilling rigs.',
    image: waterWellDrilling,
    imageAlt: 'High-capacity Gondwana drilling rig working on a water well in Sarbet, Addis Ababa',
    includes: ['Hydrogeological designs', 'Hydraulic designs', 'Water well drilling and development']
  },
  {
    id: 'workshop-production',
    title: 'Workshop Production',
    short: 'Bridge steel bearings and laboratory testing equipment produced in our own workshop.',
    detail: 'The company workshop produces steel bearings for bridges and laboratory equipment such as compaction and CBR molds, rammers, extruders, laboratory ovens, soaking tanks and water baths.',
    image: workshopMachines,
    imageAlt: 'Milling, drilling and other machines in the Gondwana Engineering workshop',
    includes: ['Bridge steel bearings', 'Compaction and CBR molds', 'Laboratory ovens, soaking tanks and water baths', 'Rammers and extruders']
  }
]

export const productCategories = [
  'All products',
  'Compaction and CBR',
  'Laboratory accessories',
  'Bridge bearings'
]

const workshopNote = 'Produced in the Gondwana Engineering workshop.'

export const products = [
  { id: 'cbr-molds', name: 'CBR Molds', category: 'Compaction and CBR', description: 'CBR molds for laboratory compaction and bearing ratio testing.', specification: workshopNote, image: laboratoryTesting, imageAlt: 'Laboratory testing equipment at Gondwana Engineering' },
  { id: 'compaction-molds', name: 'Compaction Molds', category: 'Compaction and CBR', description: 'Compaction molds for soil laboratory testing.', specification: workshopNote, image: laboratoryEquipment, imageAlt: 'Testing equipment in the Gondwana Engineering laboratory' },
  { id: 'rammers', name: 'Rammers', category: 'Compaction and CBR', description: 'Rammers for compaction testing in the soil laboratory.', specification: workshopNote, image: laboratoryDepartment, imageAlt: 'Gondwana Engineering Laboratory Department' },
  { id: 'soaking-tanks', name: 'Soaking Tanks', category: 'Laboratory accessories', description: 'Soaking tanks for laboratory testing.', specification: workshopNote, image: laboratoryTesting, imageAlt: 'Laboratory testing equipment at Gondwana Engineering' },
  { id: 'extruders', name: 'Extruders', category: 'Laboratory accessories', description: 'Sample extruders for laboratory soil testing.', specification: workshopNote, image: workshop, imageAlt: 'Gondwana Engineering workshop machines' },
  { id: 'laboratory-ovens', name: 'Laboratory Ovens', category: 'Laboratory accessories', description: 'Laboratory ovens for drying and preparing test samples.', specification: workshopNote, image: laboratoryEquipment, imageAlt: 'Testing equipment in the Gondwana Engineering laboratory' },
  { id: 'water-baths', name: 'Water Baths', category: 'Laboratory accessories', description: 'Water baths for laboratory testing work.', specification: workshopNote, image: laboratoryDepartment, imageAlt: 'Gondwana Engineering Laboratory Department' },
  { id: 'bridge-steel-bearings', name: 'Bridge Steel Bearings', category: 'Bridge bearings', description: 'Steel bearings for bridges, produced in the company workshop.', specification: workshopNote, image: workshopMachines, imageAlt: 'Machines in the Gondwana Engineering workshop' }
]

export const values = [
  { title: 'Consultant of choice', text: 'The company vision: to be recognised as a consultant of choice in highway, road and geotechnical services.' },
  { title: 'Customer expectations', text: 'The company mission: services that meet or exceed our customers’ expectations.' },
  { title: 'Innovative growth', text: 'Growth in an innovative and environmentally friendly way, as stated in the company vision.' },
  { title: 'Own laboratory and workshop', text: 'Design, testing and production supported by the company’s own laboratory, workshop and drilling equipment.' }
]
