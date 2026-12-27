const iarc = 'https://github.com/IARCbioinfo/';
export const tools = {
  viewer: 'https://iarcbioinfo.github.io/histology-multiomics-explorer/',
  viewerCode: iarc + 'histology-multiomics-explorer',
  wsi: iarc + 'WSIPreprocessing',
  barlow: iarc + 'LNENBarlowTwins',
  pipelines: iarc + 'IARC-nf',
  lung: iarc + 'MS_lungNENomics',
  drMetrics: iarc + 'DRMetrics',
  lungNotebook: iarc + 'DRMetrics/blob/NextJournalH/a-molecular-map-of-lung-neuroendocrine-neoplasms.nextjournal.ipynb',
  needlestack: iarc + 'needlestack',
  mesomics: iarc + 'MESOMICS_data',
  notebook: iarc + 'MESOMICS_data/blob/main/phenotypic_map/MESOMICS/PhenotypicMap_MESOMICS.md',
  pacmos: iarc + 'PACMOS',
  halo: iarc + 'HaloAE',
  bayescan: 'https://github.com/mfoll/BayeScan',
  wfabc: 'https://github.com/mfoll/WFABC',
  hierarchical: 'https://github.com/mfoll/BayeScanHierachical',
  fastsimcoal: 'https://cmpg.unibe.ch/software/fastsimcoal2/',
};
export const data = {
  lnet: 'https://doi.org/10.5281/zenodo.19366761',
  lnetImages: 'https://doi.org/10.6019/S-BIAD3143',
  lnetSpatial: 'https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-17055',
  lnetSeq: 'https://ega-archive.org/studies/EGAS00001005979',
  lnet2019: 'https://ega-archive.org/studies/EGAS00001003699',
  lungMap: 'https://doi.org/10.5524/100781',
  meso: tools.mesomics + '/tree/main/phenotypic_map/MESOMICS',
  mesoSeq: 'https://ega-archive.org/studies/EGAS00001004812',
};

export const doi = {
  lung: '10.1186/s12943-026-02721-7', lungData: '10.1038/s41597-026-08173-4',
  lungMap: '10.1093/gigascience/giaa112',
  grade: '10.1016/j.esmoop.2024.103591', alcala: '10.1038/s41467-019-11276-9',
  meso: '10.1038/s41588-023-01321-1', mesoMap: '10.1093/gigascience/giac128',
  needle: '10.1093/nargab/lqaa021', pacmos: '10.64898/2026.07.01.735542',
  bayescan: '10.1534/genetics.108.092221', wfabc: '10.1111/1755-0998.12280',
  halo: '10.5220/0011865900003417', altitude: '10.1016/j.ajhg.2014.09.002',
};
export const paperUrl = (id:string) => 'https://doi.org/' + id;
// Names a visitor may know from the studies, even when absent from the title.
export const aliases: Record<string, string> = {
  [doi.lung]: 'lungNENomics lung NET pathology AI EGAS00001005979 EGAS00001003699',
  [doi.lungData]: 'lungNENomics lung NET dataset EGAS00001005979 S-BIAD3143 E-MTAB-17055',
  [doi.alcala]: 'lungNENomics lung NET EGAS00001003699',
  [doi.lungMap]: 'lungNENomics lung NET EGAS00001003699 10.5524/100781',
  [doi.grade]: 'lungNENomics lung NET',
  [doi.meso]: 'MESOMICS',
  [doi.mesoMap]: 'MESOMICS',
};
// Open copies of journal articles, separate from links to earlier preprints.
export const repositories: Record<string,string> = {
  '10.1126/science.aav3824': 'https://www.barrettlab.ca/wp-content/uploads/2021/03/10.112640science.aav3824.pdf',
  '10.1093/bioinformatics/btq579': 'https://boris.unibe.ch/5280/',
};
export const preprintLinks: Record<string,string> = {
  [doi.wfabc]: paperUrl('10.1101/009696'),
  '10.1111/evo.13041': paperUrl('10.1101/048934'),
  '10.1016/j.tig.2014.09.010': paperUrl('10.1101/009654'),
};
export const related: Record<string, Array<[string,string]>> = {
  '10.1016/j.eururo.2017.07.015': [['Correction',paperUrl('10.1016/j.eururo.2018.05.017')]],
  '10.1371/journal.pone.0121394': [['Correction',paperUrl('10.1371/journal.pone.0127134')]],
  '10.1093/bioinformatics/btr124': [['fastsimcoal',tools.fastsimcoal]],
  '10.1371/journal.pgen.1003905': [['fastsimcoal2',tools.fastsimcoal]],
  '10.1126/science.aav3824': [['Field data',paperUrl('10.5061/dryad.60mk699')],['Capture–recapture code',paperUrl('10.5281/zenodo.1758243')]],
  [doi.altitude]: [['Hierarchical BayeScan 1.1+', tools.hierarchical]],
  [doi.lung]: [['Code',tools.lung],['Data','/resources/#lung']],
  [doi.lungData]: [['Processed data', data.lnet],['Images',data.lnetImages],['Spatial data',data.lnetSpatial],['Controlled data',data.lnetSeq]],
  [doi.alcala]: [['Controlled data',data.lnet2019],['Molecular map',data.lungMap]],
  [doi.lungMap]: [['DRMetrics',tools.drMetrics],['Notebook',tools.lungNotebook],['GigaDB',data.lungMap],['Controlled data',data.lnet2019]],
  [doi.meso]: [['Notebook',tools.notebook],['Data',data.meso]],
  [doi.mesoMap]: [['Processed data',data.meso],['GigaDB',paperUrl('10.5524/102342')]],
  '10.1016/j.ccell.2023.11.007': [['Organoid analysis',iarc+'MS_panNEN_organoids'],['GigaDB',paperUrl('10.5524/102494')]],
  '10.1093/gigascience/giae008': [['Organoid analysis',iarc+'MS_panNEN_organoids'],['GigaDB',paperUrl('10.5524/102494')]],
  [doi.needle]: [['Needlestack',tools.needlestack]],
  [doi.pacmos]: [['PACMOS',tools.pacmos]],
  [doi.bayescan]: [['BayeScan 2.3+',tools.bayescan]],
  [doi.wfabc]: [['WFABC',tools.wfabc]],
  [doi.halo]: [['HaloAE', tools.halo]],
};
