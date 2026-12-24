(function () {
  'use strict';

  const STORAGE_KEY_V2 = 'pwh_tee_protocols_v2';
  const LEGACY_STORAGE_KEY_V1 = 'pwh_complete_tee_v1';

  const COMPLETE_STEPS = [
    {
      id: 'v1',
      code: '1',
      zone: 'TG',
      kind: '2d',
      title: 'Deep TG LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image1.png', label: 'Deep TG LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Pen', sub: 'Penetration' }
      ],
      measurements: [
        { primary: 'AV Colour', qual: '' },
        { primary: 'LVOT PW + AV CW-Doppler', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v2',
      code: '2',
      zone: 'TG',
      kind: '2d',
      title: 'TG Mid SAX / TG Two-Chamber',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image2.png', label: 'TG Mid SAX', is3d: false },
        { key: 'image3.png', label: 'TG Two-Chamber', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'LV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'v3',
      code: '3',
      zone: 'TG',
      kind: '2d',
      title: 'TG LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image4.png', label: 'TG LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Pen', sub: 'Penetration' }
      ],
      measurements: [
        { primary: 'AV Colour', qual: '' },
        { primary: 'LVOT PW + AV CW-Doppler', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v4',
      code: '4',
      zone: 'TG',
      kind: '2d',
      title: 'TG RV Inflow',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image5.png', label: 'TG RV Inflow', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'TV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'v5a',
      code: '5a',
      zone: 'ME',
      kind: '2d',
      title: 'ME Four-Chamber',
      subtitle: '(RV-focused)',
      parent: '',
      images: [
        { key: 'image7.png', label: 'ME 4C (RV-focused)', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'TV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'AM-Mode TAPSE', qual: '' },
        { primary: 'TV Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v5b',
      code: '5b',
      zone: 'ME',
      kind: '2d',
      title: 'ME Four-Chamber',
      subtitle: '(LV-focused)',
      parent: '',
      images: [
        { key: 'image7.png', label: 'ME Four-Chamber', is3d: false },
        { key: 'image10.png', label: 'X-plane (ME 2C)', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'MV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'X-plane · MV Colour', qual: '' },
        { primary: 'MV PW/CW · Annular TDI', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v5b_lv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'LV 3D',
      subtitle: '',
      parent: '5b. ME Four-Chamber (LV-focused)',
      images: [
        { key: 'image9.png', label: 'LV 3D Full Volume', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: 'Full Volume', sub: '' },
        { label: 'Volume Rate', value: '> 10 Hz', sub: '' }
      ],
      measurements: [
        { primary: 'Full volume: > 10 Hz', qual: 'Include MV annulus & LV apex in both planes' }
      ],
      optional: false
    },
    {
      id: 'v5b_rv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'RV 3D',
      subtitle: '',
      parent: '5b. ME Four-Chamber (LV-focused)',
      images: [
        { key: 'image8.png', label: 'RV 3D Full Volume', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: 'Full Volume', sub: '' },
        { label: 'Volume Rate', value: '> 10 Hz', sub: '' }
      ],
      measurements: [
        { primary: 'Full volume: > 10 Hz', qual: 'Include TV annulus & PV' }
      ],
      optional: false
    },
    {
      id: 'v6',
      code: '6',
      zone: 'ME',
      kind: '2d',
      title: 'ME Mitral Commissural / ME LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image12.png', label: 'ME Mitral Commissural', is3d: false },
        { key: 'image11.png', label: 'ME LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'MV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'MV Colour', qual: '' },
        { primary: 'X-plane M–L sweep', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v6_mv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'Mitral Valve – 3D En-Face View',
      subtitle: '',
      parent: '6. ME Mitral Commissural / ME LAX',
      images: [
        { key: 'image13.png', label: 'MV 3D En-Face', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: '3D Zoom · 3D Colour', sub: '' },
        { label: 'Optimisation', value: 'Nyquist 70 cm/s · > 20 Hz', sub: '' }
      ],
      measurements: [
        { primary: '3D Zoom MV · 3D Colour', qual: 'Nyquist limit 70 cm/s, > 20 Hz' }
      ],
      optional: false
    },
    {
      id: 'v7',
      code: '7',
      zone: 'ME',
      kind: '2d',
      title: 'ME Two-Chamber',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image10.png', label: 'ME Two-Chamber', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'MV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'LAA: PW, X-plane, 3D', qual: '' },
        { primary: 'LUPV: PW', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v8',
      code: '8',
      zone: 'ME',
      kind: '2d',
      title: 'ME Bicaval',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image14.png', label: 'ME Bicaval', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'IAS', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'IAS Colour', qual: '' },
        { primary: 'RUPV PW-Doppler', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v9',
      code: '9',
      zone: 'ME',
      kind: '2d',
      title: 'ME LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image11.png', label: 'ME LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'AV Colour', qual: '' },
        { primary: 'X-plane AV', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v10',
      code: '10',
      zone: 'ME',
      kind: '2d',
      title: 'ME Aortic Valve SAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image18.png', label: 'ME Aortic Valve SAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'AV Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v10_av3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'Aortic Valve – 3D',
      subtitle: '',
      parent: '10. ME Aortic Valve SAX',
      images: [
        { key: 'image19.png', label: 'AV 3D', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: '3D Zoom', sub: '' },
        { label: 'Acquisition', value: '3D Colour', sub: '' }
      ],
      measurements: [
        { primary: '3D Zoom · 3D Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v11',
      code: '11',
      zone: 'ME',
      kind: '2d',
      title: 'ME RV Inflow–Outflow',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image15.png', label: 'ME RV Inflow–Outflow', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'TV', sub: '' },
        { label: 'Freq', value: 'Pen', sub: 'Penetration' }
      ],
      measurements: [
        { primary: 'TV + PV Colour', qual: '' },
        { primary: 'TV Inflow PW + TR CW-Doppler', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v11_tv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'Tricuspid Valve – 3D En-Face View',
      subtitle: '',
      parent: '11. ME RV Inflow–Outflow',
      images: [
        { key: 'image16.png', label: 'TV 3D En-Face', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: '3D Zoom', sub: '' },
        { label: 'Acquisition', value: '3D Colour', sub: '' }
      ],
      measurements: [
        { primary: '3D Zoom · 3D Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v12',
      code: '12',
      zone: 'ME',
      kind: '2d',
      title: 'Descending Aorta – SAX / LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image23.png', label: 'SAX', is3d: false },
        { key: 'image22.png', label: 'LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Aorta', sub: '' },
        { label: 'Freq', value: 'Res', sub: 'Resolution' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'v13',
      code: '13',
      zone: 'UE',
      kind: '2d',
      title: 'UE Aortic Arch – LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image24.png', label: 'UE Aortic Arch LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Aortic Arch', sub: '' },
        { label: 'Freq', value: 'Res', sub: 'Resolution' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'v14',
      code: '14',
      zone: 'ME',
      kind: '2d',
      title: 'ME Ascending Aorta – SAX / LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image25.png', label: 'SAX', is3d: false },
        { key: 'image26.png', label: 'LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Ascending Aorta', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'PA PW-Doppler', qual: '' }
      ],
      optional: false
    },
    {
      id: 'v15',
      code: '15',
      zone: 'ME',
      kind: '2d',
      title: 'Modified from ME AV LAX: Visualisation of the LCx',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image27.png', label: 'Modified ME AV LAX (LCx)', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'LCx Colour', qual: 'Nyquist limit 20 cm/s' }
      ],
      optional: false
    },
    {
      id: 'v_opt',
      code: '+',
      zone: 'Optional',
      kind: 'optional',
      title: 'Additionally, when clinically indicated',
      subtitle: '',
      parent: '',
      images: [],
      opt: [
        { label: 'Type', value: 'Targeted Add-On', sub: '' },
        { label: 'Trigger', value: 'As Indicated', sub: '' }
      ],
      optionalGroups: [
        {
          heading: 'Specific Pathologies',
          items: [
            { lead: 'TR:', text: 'Hepatic vein PW-Doppler' },
            { lead: 'AR:', text: 'Descending aorta LAX PW-Doppler' }
          ]
        },
        {
          heading: 'Quantitative Regurgitation Assessment',
          items: [
            { lead: 'Valvular regurgitation:', text: 'PISA, 3D VCA' },
            { lead: 'Valvular regurgitation:', text: 'CW regurgitant jet' }
          ]
        }
      ],
      measurements: [],
      optional: true
    }
  ];

  const FOCUSED_STEPS = [
    {
      id: 'f1',
      code: '1',
      zone: 'TG',
      kind: '2d',
      title: 'TG Mid SAX / TG Two-Chamber',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image2.png', label: 'TG Mid SAX', is3d: false },
        { key: 'image3.png', label: 'TG Two-Chamber', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'LV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'f2',
      code: '2',
      zone: 'TG',
      kind: '2d',
      title: 'TG LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image4.png', label: 'TG LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Pen', sub: 'Penetration' }
      ],
      measurements: [
        { primary: 'LVOT PW-Doppler', qual: 'VTI for CO' }
      ],
      optional: false
    },
    {
      id: 'f3a',
      code: '3a',
      zone: 'ME',
      kind: '2d',
      title: 'ME Four-Chamber',
      subtitle: '(RV-focused)',
      parent: '',
      images: [
        { key: 'image7.png', label: 'ME 4C (RV-focused)', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'TV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'TV Colour', qual: '' },
        { primary: 'AMM TAPSE', qual: '' }
      ],
      optional: false
    },
    {
      id: 'f3b',
      code: '3b',
      zone: 'ME',
      kind: '2d',
      title: 'ME Four-Chamber',
      subtitle: '(LV-focused)',
      parent: '',
      images: [
        { key: 'image7.png', label: 'ME Four-Chamber', is3d: false },
        { key: 'image10.png', label: 'X-plane (ME 2C)', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'MV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'MV Colour', qual: '' },
        { primary: 'X-plane LV', qual: '' }
      ],
      optional: false
    },
    {
      id: 'f3b_lv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'LV 3D',
      subtitle: '',
      parent: '3b. ME Four-Chamber (LV-focused)',
      images: [
        { key: 'image9.png', label: 'LV 3D Full Volume', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: 'Full Volume', sub: '' },
        { label: 'Volume Rate', value: '> 10 Hz', sub: '' }
      ],
      measurements: [
        { primary: 'Full volume: > 10 Hz', qual: 'X-plane: Include MV annulus & LV apex in both planes' }
      ],
      optional: false
    },
    {
      id: 'f3b_rv3d',
      code: '3D',
      zone: 'ME',
      kind: '3d',
      title: 'RV 3D',
      subtitle: '',
      parent: '3b. ME Four-Chamber (LV-focused)',
      images: [
        { key: 'f_image5.png', label: 'RV 3D Full Volume', is3d: true }
      ],
      opt: [
        { label: '3D Mode', value: 'Full Volume', sub: '' },
        { label: 'Volume Rate', value: '> 10 Hz', sub: '' }
      ],
      measurements: [
        { primary: 'Full volume: > 10 Hz', qual: 'X-plane: Include TV annulus & PV' }
      ],
      optional: false
    },
    {
      id: 'f4',
      code: '4',
      zone: 'ME',
      kind: '2d',
      title: 'ME LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image11.png', label: 'ME LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'MV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'MV / AV Colour', qual: '' },
        { primary: 'X-plane AV', qual: '' }
      ],
      optional: false
    },
    {
      id: 'f5',
      code: '5',
      zone: 'ME',
      kind: '2d',
      title: 'ME RV Inflow–Outflow',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image15.png', label: 'ME RV Inflow–Outflow', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'TV', sub: '' },
        { label: 'Freq', value: 'Pen', sub: 'Penetration' }
      ],
      measurements: [
        { primary: 'TV + PV Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'f6',
      code: '6',
      zone: 'ME',
      kind: '2d',
      title: 'ME Bicaval',
      subtitle: '',
      parent: '',
      images: [
        { key: 'f_image9.png', label: 'ME Bicaval', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'IAS', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'IAS Colour', qual: 'Nyquist limit 20 cm/s' }
      ],
      optional: false
    },
    {
      id: 'f7',
      code: '7',
      zone: 'ME',
      kind: '2d',
      title: 'ME AV SAX / LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'image18.png', label: 'ME AV SAX', is3d: false },
        { key: 'f_image12_uncropped.png', label: 'ME AV LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'AV', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [
        { primary: 'AV Colour', qual: '' }
      ],
      optional: false
    },
    {
      id: 'f8',
      code: '8',
      zone: 'ME',
      kind: '2d',
      title: 'Descending Aorta – SAX / LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'f_image13.png', label: 'SAX', is3d: false },
        { key: 'f_image14.png', label: 'LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Aorta', sub: '' },
        { label: 'Freq', value: 'Res', sub: 'Resolution' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'f9',
      code: '9',
      zone: 'UE',
      kind: '2d',
      title: 'UE Aortic Arch – LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'f_image15.png', label: 'UE Aortic Arch LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Aortic Arch', sub: '' },
        { label: 'Freq', value: 'Res', sub: 'Resolution' }
      ],
      measurements: [],
      optional: false
    },
    {
      id: 'f10',
      code: '10',
      zone: 'ME',
      kind: '2d',
      title: 'ME Ascending Aorta – SAX / LAX',
      subtitle: '',
      parent: '',
      images: [
        { key: 'f_image16.png', label: 'SAX', is3d: false },
        { key: 'f_image17.png', label: 'LAX', is3d: false }
      ],
      opt: [
        { label: 'Focus', value: 'Ascending Aorta', sub: '' },
        { label: 'Freq', value: 'Gen', sub: 'General' }
      ],
      measurements: [],
      optional: false
    }
  ];

  const COMPLETE_ABBREVIATIONS = [
    ['Colour', 'Colour Flow Doppler'],
    ['AM-Mode', 'Anatomical M-Mode'],
    ['TDI', 'Tissue Doppler Imaging'],
    ['Hz', 'Hertz (3D volume rate)'],
    ['M–L', 'Medial to lateral'],
    ['IAS', 'Interatrial septum'],
    ['RUPV / LUPV', 'Right / Left upper pulmonary vein'],
    ['LAA', 'Left atrial appendage'],
    ['LCx', 'Left circumflex artery'],
    ['Freq: Pen', 'Penetration frequency'],
    ['Freq: Gen', 'General frequency'],
    ['Freq: Res', 'Resolution frequency']
  ];

  const FOCUSED_ABBREVIATIONS = [
    ['Colour', 'Colour Flow Doppler'],
    ['PW', 'Pulsed-wave'],
    ['LVOT VTI', 'Left ventricular outflow tract velocity–time integral'],
    ['CO', 'Cardiac output'],
    ['AMM', 'Anatomical M-Mode'],
    ['TAPSE', 'Tricuspid annular plane systolic excursion'],
    ['Hz', 'Hertz (3D volume rate)'],
    ['IAS', 'Interatrial septum'],
    ['Freq: Pen', 'Penetration frequency'],
    ['Freq: Gen', 'General frequency'],
    ['Freq: Res', 'Resolution frequency']
  ];

  const PROTOCOLS = {
    complete: {
      key: 'complete',
      name: 'Complete TEE',
      fullTitle: 'PWH Complete TEE Protocol',
      shortBadge: 'COMPLETE TEE',
      cardBadge: 'Complete TEE',
      pillClass: 'is-complete-proto',
      steps: COMPLETE_STEPS,
      coreSteps: COMPLETE_STEPS.filter(function (s) { return !s.optional; }),
      abbreviations: COMPLETE_ABBREVIATIONS
    },
    focused: {
      key: 'focused',
      name: 'Focused TEE',
      fullTitle: 'PWH Focused TEE Protocol',
      shortBadge: 'FOCUSED TEE',
      cardBadge: 'Focused TEE',
      pillClass: 'is-focused-proto',
      steps: FOCUSED_STEPS,
      coreSteps: FOCUSED_STEPS.filter(function (s) { return !s.optional; }),
      abbreviations: FOCUSED_ABBREVIATIONS
    }
  };

  // Persistent App State
  let appState = {
    theme: 'dark',
    protocols: {
      complete: { currentIndex: 0, doneMap: {} },
      focused: { currentIndex: 0, doneMap: {} }
    }
  };

  // Session UI State (always starts on Protocol Chooser when opened)
  let activeProtocolKey = null;
  let activeFilter = 'all';

  let lastSwipeTime = 0;
  let touchStartX = null;
  let touchStartY = null;
  let resetTimer = null;
  let autoAdvanceTimer = null;
  let isConfirmingReset = false;
  let homeResetTimer = null;
  let homeResetDoneTimer = null;
  let isConfirmingHomeReset = false;
  let justResetHome = false;

  // DOM References
  const elHtml = document.documentElement;
  const elMetaTheme = document.getElementById('meta-theme-color');

  const elHomeScreen = document.getElementById('home-screen');
  const elHomeLogoImg = document.getElementById('home-logo-img');
  const elBtnChooseFocused = document.getElementById('btn-choose-focused');
  const elBtnChooseComplete = document.getElementById('btn-choose-complete');
  const elChooserProgressFocused = document.getElementById('chooser-progress-focused');
  const elChooserFillFocused = document.getElementById('chooser-fill-focused');
  const elChooserStatusFocused = document.getElementById('chooser-status-focused');
  const elChooserProgressComplete = document.getElementById('chooser-progress-complete');
  const elChooserFillComplete = document.getElementById('chooser-fill-complete');
  const elChooserStatusComplete = document.getElementById('chooser-status-complete');
  const elBtnNewPatient = document.getElementById('btn-new-patient');
  const elNewPatientLabel = document.getElementById('new-patient-label');

  const elProcedureScreen = document.getElementById('procedure-screen');
  const elBtnSwitchProtocol = document.getElementById('btn-switch-protocol');
  const elProtocolModePill = document.getElementById('protocol-mode-pill');
  const elProgressBadge = document.getElementById('progress-badge');
  const elSegmentStrip = document.getElementById('segment-strip');
  const elStepStage = document.getElementById('step-stage');
  const elStepCard = document.getElementById('step-card');
  const elFlashLeft = document.getElementById('tap-flash-left');
  const elFlashRight = document.getElementById('tap-flash-right');

  const elBtnPrev = document.getElementById('btn-prev');
  const elBtnDone = document.getElementById('btn-done');
  const elDockDoneIcon = document.getElementById('dock-done-icon');
  const elDockDoneLabel = document.getElementById('dock-done-label');
  const elBtnNext = document.getElementById('btn-next');
  const elDockNextLabel = document.getElementById('dock-next-label');
  const elDockNextArrow = document.getElementById('dock-next-arrow');

  const elBtnAllViews = document.getElementById('btn-all-views');
  const elThemeButtons = document.querySelectorAll('[data-theme-toggle]');
  const elInfoButtons = document.querySelectorAll('[data-open-info]');

  const elModalOverview = document.getElementById('modal-overview');
  const elOverviewTitle = document.getElementById('overview-title');
  const elOverviewProtocolPill = document.getElementById('overview-protocol-pill');
  const elOverviewProgressText = document.getElementById('overview-progress-text');
  const elOverviewProgressFill = document.getElementById('overview-progress-fill');
  const elOverviewList = document.getElementById('overview-list');
  const elFilterAll = document.getElementById('filter-all');
  const elFilterTodo = document.getElementById('filter-todo');
  const elFilterDone = document.getElementById('filter-done');
  const elBtnNextUndone = document.getElementById('btn-next-undone');
  const elBtnResetCase = document.getElementById('btn-reset-case');

  const elModalInfo = document.getElementById('modal-info');
  const elInfoBody = document.getElementById('info-body');

  const elModalZoom = document.getElementById('modal-zoom');
  const elZoomTitle = document.getElementById('zoom-title');
  const elLightboxImages = document.getElementById('lightbox-images');

  function getActiveProtocol() {
    return activeProtocolKey ? PROTOCOLS[activeProtocolKey] : null;
  }

  function getProtoState(key) {
    return appState.protocols[key];
  }

  function getActiveState() {
    return getProtoState(activeProtocolKey);
  }

  function clampIndex(idx, maxLen) {
    if (typeof idx !== 'number' || !Number.isFinite(idx) || idx < 0) return 0;
    if (idx >= maxLen) return maxLen - 1;
    return Math.floor(idx);
  }

  function loadState() {
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (parsed && typeof parsed === 'object') {
          if (parsed.theme === 'light' || parsed.theme === 'dark') {
            appState.theme = parsed.theme;
          }
          if (parsed.protocols && typeof parsed.protocols === 'object') {
            ['complete', 'focused'].forEach(function (key) {
              const p = parsed.protocols[key];
              if (p && typeof p === 'object') {
                if (p.doneMap && typeof p.doneMap === 'object') {
                  appState.protocols[key].doneMap = p.doneMap;
                }
                appState.protocols[key].currentIndex = clampIndex(
                  p.currentIndex,
                  PROTOCOLS[key].steps.length
                );
              }
            });
          }
        }
        return;
      }

      // Migrate legacy v1 Complete TEE state if present
      const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY_V1);
      if (rawV1) {
        const parsedV1 = JSON.parse(rawV1);
        if (parsedV1 && typeof parsedV1 === 'object') {
          if (parsedV1.theme === 'light' || parsedV1.theme === 'dark') {
            appState.theme = parsedV1.theme;
          }
          if (parsedV1.doneMap && typeof parsedV1.doneMap === 'object') {
            appState.protocols.complete.doneMap = parsedV1.doneMap;
          }
          appState.protocols.complete.currentIndex = clampIndex(
            parsedV1.currentIndex,
            PROTOCOLS.complete.steps.length
          );
          saveState();
        }
      }
    } catch (_) {
      // Ignore storage errors (e.g., restricted file:// sandbox)
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(appState));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function applyTheme(theme) {
    appState.theme = theme;
    elHtml.setAttribute('data-theme', theme);
    if (elMetaTheme) {
      elMetaTheme.setAttribute('content', theme === 'dark' ? '#0B1319' : '#FFFFFF');
    }
    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    elThemeButtons.forEach(function (btn) {
      btn.setAttribute('aria-label', label);
    });
  }

  function getCoreDoneCount(protocolKey) {
    const proto = PROTOCOLS[protocolKey];
    const doneMap = getProtoState(protocolKey).doneMap;
    let count = 0;
    for (let i = 0; i < proto.coreSteps.length; i++) {
      if (doneMap[proto.coreSteps[i].id]) count++;
    }
    return count;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getStepDisplayNumber(step) {
    if (step.optional) return '+';
    if (step.kind === '3d') return '↳ 3D';
    return step.code;
  }

  function getOverviewTitle(step) {
    if (step.optional) return step.title;
    if (step.kind === '3d') return '↳ ' + step.title;
    return step.code + '. ' + step.title + (step.subtitle ? ' ' + step.subtitle : '');
  }

  function getMeasurementsSummary(step) {
    if (step.optional) return 'TR / AR / PISA / 3D VCA / CW jet';
    if (!step.measurements || step.measurements.length === 0) return '2D Cine Acquisition';
    return step.measurements.map(function (m) { return m.primary; }).join(' · ');
  }

  function applyProtocolPill(el, proto, text) {
    el.classList.remove('is-complete-proto', 'is-focused-proto');
    el.classList.add(proto.pillClass);
    el.textContent = text;
  }

  function hasAnySavedProgress() {
    return ['complete', 'focused'].some(function (key) {
      const pState = getProtoState(key);
      return Object.keys(pState.doneMap).length > 0 || pState.currentIndex > 0;
    });
  }

  function clearHomeResetConfirm() {
    isConfirmingHomeReset = false;
    if (homeResetTimer) {
      clearTimeout(homeResetTimer);
      homeResetTimer = null;
    }
    elBtnNewPatient.classList.remove('is-confirming');
    if (hasAnySavedProgress()) {
      elNewPatientLabel.textContent = 'Start New Patient';
    }
  }

  function renderHomeChooser() {
    if (elHomeLogoImg && ASSETS['logo_pwh.png'] && !elHomeLogoImg.getAttribute('src')) {
      elHomeLogoImg.src = ASSETS['logo_pwh.png'];
    }

    const configs = [
      {
        key: 'complete',
        wrap: elChooserProgressComplete,
        fill: elChooserFillComplete,
        status: elChooserStatusComplete
      },
      {
        key: 'focused',
        wrap: elChooserProgressFocused,
        fill: elChooserFillFocused,
        status: elChooserStatusFocused
      }
    ];

    configs.forEach(function (cfg) {
      const proto = PROTOCOLS[cfg.key];
      const pState = getProtoState(cfg.key);
      const total = proto.coreSteps.length;
      const done = getCoreDoneCount(cfg.key);
      const started = Object.keys(pState.doneMap).length > 0 || pState.currentIndex > 0;
      const ctaEl = cfg.status.parentElement;

      if (started) {
        const pct = Math.round((done / total) * 100);
        cfg.wrap.hidden = false;
        cfg.fill.style.width = pct + '%';
        cfg.status.textContent = done === total
          ? 'Completed · ' + done + ' / ' + total + ' Done'
          : 'Resume · ' + done + ' / ' + total + ' Done';
        ctaEl.classList.toggle('has-progress', done > 0);
      } else {
        cfg.wrap.hidden = true;
        cfg.fill.style.width = '0%';
        cfg.status.textContent = 'Start Protocol';
        ctaEl.classList.remove('has-progress');
      }
    });

    if (hasAnySavedProgress()) {
      elBtnNewPatient.disabled = false;
      elBtnNewPatient.classList.remove('is-just-reset');
      if (!isConfirmingHomeReset) {
        elBtnNewPatient.classList.remove('is-confirming');
        elNewPatientLabel.textContent = 'Start New Patient';
      }
    } else {
      elBtnNewPatient.disabled = true;
      elBtnNewPatient.classList.remove('is-confirming');
      if (justResetHome) {
        elBtnNewPatient.classList.add('is-just-reset');
        elNewPatientLabel.textContent = '✓ Cleared — Ready for New Patient';
      } else {
        elBtnNewPatient.classList.remove('is-just-reset');
        elNewPatientLabel.textContent = 'Ready for New Patient';
      }
    }
  }

  function clearAutoAdvance() {
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
  }

  function showHomeScreen() {
    clearAutoAdvance();
    closeModal(elModalZoom);
    closeModal(elModalInfo);
    closeModal(elModalOverview);
    activeProtocolKey = null;
    renderHomeChooser();
    elProcedureScreen.hidden = true;
    elHomeScreen.hidden = false;
  }

  function enterProtocol(protocolKey) {
    if (!PROTOCOLS[protocolKey]) return;
    clearAutoAdvance();
    clearHomeResetConfirm();
    closeModal(elModalZoom);
    closeModal(elModalInfo);
    closeModal(elModalOverview);

    activeProtocolKey = protocolKey;
    activeFilter = 'all';

    const proto = getActiveProtocol();
    applyProtocolPill(elProtocolModePill, proto, proto.shortBadge);
    buildSegments();
    elHomeScreen.hidden = true;
    elProcedureScreen.hidden = false;
    renderStep(null);
  }

  function buildSegments() {
    const proto = getActiveProtocol();
    if (!proto) return;
    let html = '';
    for (let i = 0; i < proto.coreSteps.length; i++) {
      html += '<span class="seg" data-seg-idx="' + i + '"></span>';
    }
    elSegmentStrip.innerHTML = html;
  }

  function updateProgressUI() {
    const proto = getActiveProtocol();
    if (!proto) return;
    const pState = getActiveState();
    const coreCount = proto.coreSteps.length;
    const doneCount = getCoreDoneCount(proto.key);

    elProgressBadge.textContent = doneCount + ' / ' + coreCount;
    elProgressBadge.classList.toggle('is-complete', doneCount === coreCount);

    const segs = elSegmentStrip.querySelectorAll('.seg');
    for (let i = 0; i < segs.length; i++) {
      const step = proto.coreSteps[i];
      const isDone = !!pState.doneMap[step.id];
      const isCurrent = proto.steps[pState.currentIndex].id === step.id;
      segs[i].classList.toggle('is-done', isDone);
      segs[i].classList.toggle('is-current', isCurrent);
    }
  }

  function triggerFlash(direction) {
    const el = direction === 'left' ? elFlashLeft : elFlashRight;
    el.classList.remove('is-flashing');
    void el.offsetWidth;
    el.classList.add('is-flashing');
  }

  function renderStep(animDir) {
    const proto = getActiveProtocol();
    if (!proto) return;
    const pState = getActiveState();
    const idx = pState.currentIndex;
    const step = proto.steps[idx];
    const coreCount = proto.coreSteps.length;
    const isDone = !!pState.doneMap[step.id];
    const isFirst = idx === 0;
    const isLast = idx === proto.steps.length - 1;

    elStepStage.classList.toggle('is-first', isFirst);
    elStepStage.classList.toggle('is-last', isLast);

    elStepCard.classList.remove('is-3d', 'is-optional', 'is-done', 'anim-next', 'anim-prev', 'bounce-left');
    if (step.kind === '3d') elStepCard.classList.add('is-3d');
    if (step.optional) elStepCard.classList.add('is-optional');
    if (isDone) elStepCard.classList.add('is-done');

    const stepCounterLabel = step.optional
      ? 'Add-on'
      : ('Step ' + (idx + 1) + ' / ' + coreCount);

    let html = '';

    // Top row: persistent protocol pill + view badges + status pill toggle
    html += '<div class="card-top-row">';
    html += '  <div class="card-meta-badges">';
    html += '    <span class="protocol-pill ' + proto.pillClass + '">' + escapeHtml(proto.cardBadge) + '</span>';
    html += '    <span class="badge-view-num">' + escapeHtml(getStepDisplayNumber(step)) + '</span>';
    html += '    <span class="badge-zone">' + escapeHtml(step.zone) + '</span>';
    html += '    <span class="badge-step-count">' + escapeHtml(stepCounterLabel) + '</span>';
    html += '  </div>';
    html += '  <button type="button" class="status-pill' + (isDone ? ' is-done' : '') + '" id="card-status-toggle" data-no-nav="true" aria-pressed="' + (isDone ? 'true' : 'false') + '" aria-label="' + (isDone ? 'Mark view as not done' : 'Mark view as done') + '">';
    if (isDone) {
      html += '    <span aria-hidden="true">✓</span><span>Done</span>';
    } else {
      html += '    <span class="status-circle" aria-hidden="true"></span><span>To Do</span>';
    }
    html += '  </button>';
    html += '</div>';

    // Title block
    html += '<div class="card-title-block">';
    if (step.parent) {
      html += '  <div class="parent-context">From ' + escapeHtml(step.parent) + '</div>';
    }
    html += '  <h1 class="view-title">' + escapeHtml(step.title) + '</h1>';
    if (step.subtitle) {
      html += '  <div class="view-subtitle">' + escapeHtml(step.subtitle) + '</div>';
    }
    html += '</div>';

    // Reference Image Stage (if any)
    if (step.images && step.images.length > 0) {
      const has3d = step.images.some(function (im) { return im.is3d; });
      const hasDual = step.images.length > 1;
      html += '<div class="image-stage' + (has3d ? ' is-3d-stage' : '') + (hasDual ? ' has-dual' : '') + '">';
      html += '  <button type="button" class="btn-zoom" id="btn-zoom-img" data-no-nav="true" aria-label="Zoom reference image" title="Enlarge image">';
      html += '    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>';
      html += '  </button>';
      for (let i = 0; i < step.images.length; i++) {
        const im = step.images[i];
        const src = ASSETS[im.key] || '';
        const cls = im.is3d ? 'echo-3d' : 'diagram-2d';
        html += '  <div class="image-slot">';
        html += '    <img class="' + cls + '" src="' + src + '" alt="' + escapeHtml(im.label) + ' reference image">';
        html += '    <span class="image-caption">' + escapeHtml(im.label) + '</span>';
        html += '  </div>';
      }
      html += '</div>';
    }

    // Focus & Frequency / Optimisation Strip
    if (step.opt && step.opt.length > 0) {
      html += '<div class="opt-grid">';
      for (let i = 0; i < step.opt.length; i++) {
        const o = step.opt[i];
        html += '  <div class="opt-cell">';
        html += '    <span class="opt-label">' + escapeHtml(o.label) + '</span>';
        html += '    <span class="opt-value">' + escapeHtml(o.value);
        if (o.sub) {
          html += ' <span class="opt-value-sub">(' + escapeHtml(o.sub) + ')</span>';
        }
        html += '</span>';
        html += '  </div>';
      }
      html += '</div>';
    }

    // Measurements or Optional Groups
    if (step.optional && step.optionalGroups) {
      html += '<div class="opt-groups">';
      for (let g = 0; g < step.optionalGroups.length; g++) {
        const grp = step.optionalGroups[g];
        html += '  <div class="opt-group">';
        html += '    <div class="opt-group-title">' + escapeHtml(grp.heading) + '</div>';
        for (let j = 0; j < grp.items.length; j++) {
          const it = grp.items[j];
          html += '    <div class="opt-row">';
          html += '      <span class="opt-row-lead">' + escapeHtml(it.lead) + '</span>';
          html += '      <span class="opt-row-val">' + escapeHtml(it.text) + '</span>';
          html += '    </div>';
        }
        html += '  </div>';
      }
      html += '</div>';
    } else {
      html += '<div class="meas-box">';
      html += '  <div class="meas-heading">Measurements &amp; Acquisition</div>';
      if (step.measurements && step.measurements.length > 0) {
        html += '  <ul class="meas-list">';
        for (let m = 0; m < step.measurements.length; m++) {
          const item = step.measurements[m];
          html += '    <li class="meas-item">';
          html += '      <span class="meas-primary">' + escapeHtml(item.primary) + '</span>';
          if (item.qual) {
            html += '      <span class="meas-qual">' + escapeHtml(item.qual) + '</span>';
          }
          html += '    </li>';
        }
        html += '  </ul>';
      } else {
        html += '  <div class="meas-empty">2D Cine Acquisition</div>';
      }
      html += '</div>';
    }

    html += '<div class="tap-hint-bar" aria-hidden="true">';
    html += isLast
      ? '‹ Tap left: Prev &nbsp;·&nbsp; Tap right: All Views ›'
      : '‹ Tap left: Prev &nbsp;·&nbsp; Tap right: Next ›';
    html += '</div>';

    elStepCard.innerHTML = html;

    if (animDir === 'next') {
      void elStepCard.offsetWidth;
      elStepCard.classList.add('anim-next');
    } else if (animDir === 'prev') {
      void elStepCard.offsetWidth;
      elStepCard.classList.add('anim-prev');
    }

    const cardToggle = document.getElementById('card-status-toggle');
    if (cardToggle) {
      cardToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleDone(step.id, { autoAdvance: true });
      });
    }

    const zoomBtn = document.getElementById('btn-zoom-img');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        openZoom(step);
      });
    }

    // Update Bottom Dock
    elBtnPrev.disabled = isFirst;
    elBtnDone.classList.toggle('is-done', isDone);
    elBtnDone.setAttribute('aria-pressed', isDone ? 'true' : 'false');
    elDockDoneIcon.textContent = isDone ? '✓' : '';
    elDockDoneLabel.textContent = isDone ? 'Done' : 'Mark Done';

    if (isLast) {
      elDockNextLabel.textContent = 'Overview';
      elDockNextArrow.textContent = '›';
      elBtnNext.setAttribute('aria-label', 'Open all views overview');
    } else {
      elDockNextLabel.textContent = 'Next';
      elDockNextArrow.textContent = '›';
      elBtnNext.setAttribute('aria-label', 'Next view');
    }

    elStepStage.scrollTop = 0;
    updateProgressUI();
  }

  function goToStep(index, animDir) {
    const proto = getActiveProtocol();
    if (!proto) return;
    clearAutoAdvance();
    if (index < 0) {
      elStepCard.classList.remove('bounce-left');
      void elStepCard.offsetWidth;
      elStepCard.classList.add('bounce-left');
      return;
    }
    if (index >= proto.steps.length) {
      openOverview();
      return;
    }
    getActiveState().currentIndex = index;
    saveState();
    renderStep(animDir);
  }

  function goNext() {
    const proto = getActiveProtocol();
    if (!proto) return;
    triggerFlash('right');
    if (getActiveState().currentIndex >= proto.steps.length - 1) {
      openOverview();
      return;
    }
    goToStep(getActiveState().currentIndex + 1, 'next');
  }

  function goPrev() {
    if (!getActiveProtocol()) return;
    triggerFlash('left');
    goToStep(getActiveState().currentIndex - 1, 'prev');
  }

  function toggleDone(stepId, options) {
    const proto = getActiveProtocol();
    if (!proto) return;
    const pState = getActiveState();
    clearAutoAdvance();

    const nextVal = !pState.doneMap[stepId];
    if (nextVal) {
      pState.doneMap[stepId] = true;
    } else {
      delete pState.doneMap[stepId];
    }
    try {
      if (navigator.vibrate) navigator.vibrate(15);
    } catch (_) {
      // Ignore if unsupported
    }
    saveState();

    if (proto.steps[pState.currentIndex].id === stepId) {
      renderStep(null);
    } else {
      updateProgressUI();
    }
    if (!elModalOverview.hidden) {
      renderOverview();
    }
    if (options && options.autoAdvance && nextVal && proto.steps[pState.currentIndex].id === stepId && elModalOverview.hidden) {
      autoAdvanceTimer = setTimeout(function () {
        autoAdvanceTimer = null;
        goNext();
      }, 180);
    }
  }

  function buildOverviewRow(step, stepIndex, proto, pState) {
    const isDone = !!pState.doneMap[step.id];
    const isCurrent = stepIndex === pState.currentIndex;
    const classes = ['overview-row'];
    if (step.kind === '3d') classes.push('is-3d');
    if (step.optional) classes.push('is-optional');
    if (isDone) classes.push('is-done');
    if (isCurrent) classes.push('is-current');

    let thumbHtml = '';
    if (step.images && step.images.length > 0) {
      const has3d = step.images.some(function (im) { return im.is3d; });
      thumbHtml = '<div class="ov-thumb-wrap' + (has3d ? ' is-3d-thumb' : '') + '">';
      for (let i = 0; i < step.images.length; i++) {
        const im = step.images[i];
        thumbHtml += '<img class="' + (im.is3d ? 'echo-3d' : 'diagram-2d') + '" src="' + (ASSETS[im.key] || '') + '" alt="">';
      }
      thumbHtml += '</div>';
    } else {
      thumbHtml = '<div class="ov-thumb-wrap ov-thumb-opt" aria-hidden="true">+</div>';
    }

    const metaText = step.opt.map(function (o) {
      return o.label === 'Focus' || o.label === 'Freq'
        ? o.label + ': ' + o.value
        : o.value;
    }).join(' · ');

    return (
      '<div class="' + classes.join(' ') + '" data-row-id="' + escapeHtml(step.id) + '">' +
        '<button type="button" class="ov-check-btn" data-toggle-id="' + escapeHtml(step.id) + '" aria-label="' + (isDone ? 'Mark ' : 'Tick ') + escapeHtml(getOverviewTitle(step)) + (isDone ? ' as not done' : ' as done') + '" aria-pressed="' + (isDone ? 'true' : 'false') + '">' +
          '<span class="ov-checkbox" aria-hidden="true">' + (isDone ? '✓' : '') + '</span>' +
        '</button>' +
        '<button type="button" class="ov-body-btn" data-jump-idx="' + stepIndex + '">' +
          thumbHtml +
          '<div class="ov-text">' +
            '<div class="ov-title-line">' +
              '<span class="ov-title">' + escapeHtml(getOverviewTitle(step)) + '</span>' +
              (isCurrent ? '<span class="ov-badge-current">Current</span>' : '') +
            '</div>' +
            '<div class="ov-meta">' + escapeHtml(metaText) + '</div>' +
            '<div class="ov-meas">' + escapeHtml(getMeasurementsSummary(step)) + '</div>' +
          '</div>' +
        '</button>' +
      '</div>'
    );
  }

  function renderOverview() {
    const proto = getActiveProtocol();
    if (!proto) return;
    const pState = getActiveState();
    const coreCount = proto.coreSteps.length;
    const doneCore = getCoreDoneCount(proto.key);
    const todoCore = coreCount - doneCore;
    const pct = Math.round((doneCore / coreCount) * 100);

    elOverviewTitle.textContent = proto.name + ' — All Views';
    applyProtocolPill(elOverviewProtocolPill, proto, proto.shortBadge);
    elOverviewProgressText.textContent = doneCore + ' / ' + coreCount + ' Core Views Completed (' + pct + '%)';
    elOverviewProgressFill.style.width = pct + '%';

    elFilterAll.textContent = 'All (' + coreCount + ')';
    elFilterTodo.textContent = 'To Do (' + todoCore + ')';
    elFilterDone.textContent = 'Done (' + doneCore + ')';

    [elFilterAll, elFilterTodo, elFilterDone].forEach(function (btn) {
      const active = btn.getAttribute('data-filter') === activeFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    let html = '';
    let shownCore = 0;

    for (let i = 0; i < proto.steps.length; i++) {
      const step = proto.steps[i];
      if (step.optional) continue;
      const isDone = !!pState.doneMap[step.id];
      if (activeFilter === 'todo' && isDone) continue;
      if (activeFilter === 'done' && !isDone) continue;
      html += buildOverviewRow(step, i, proto, pState);
      shownCore++;
    }

    if (shownCore === 0) {
      html += '<div class="overview-empty">';
      html += activeFilter === 'todo'
        ? 'All ' + coreCount + ' views are completed!'
        : 'No views ticked as done yet.';
      html += '</div>';
    }

    // Optional Clinical Indication Add-On Section (Complete TEE only)
    const optIdx = proto.steps.findIndex(function (s) { return s.optional; });
    if (optIdx >= 0) {
      const optStep = proto.steps[optIdx];
      const optDone = !!pState.doneMap[optStep.id];
      const showOpt = activeFilter === 'all' ||
        (activeFilter === 'todo' && !optDone) ||
        (activeFilter === 'done' && optDone);
      if (showOpt) {
        html += '<div class="overview-section-label">Optional Add-On</div>';
        html += buildOverviewRow(optStep, optIdx, proto, pState);
      }
    }

    elOverviewList.innerHTML = html;

    elOverviewList.querySelectorAll('[data-toggle-id]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleDone(btn.getAttribute('data-toggle-id'));
      });
    });

    elOverviewList.querySelectorAll('[data-jump-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetIdx = parseInt(btn.getAttribute('data-jump-idx'), 10);
        closeModal(elModalOverview);
        goToStep(targetIdx, targetIdx >= pState.currentIndex ? 'next' : 'prev');
      });
    });

    const firstUndoneIdx = proto.steps.findIndex(function (s) {
      return !s.optional && !pState.doneMap[s.id];
    });
    if (firstUndoneIdx === -1) {
      elBtnNextUndone.disabled = true;
      elBtnNextUndone.textContent = 'All ' + coreCount + ' Done ✓';
    } else {
      elBtnNextUndone.disabled = false;
      elBtnNextUndone.textContent = 'Next Undone';
      elBtnNextUndone.dataset.targetIdx = String(firstUndoneIdx);
    }
  }

  function renderAbbrTable(rows) {
    let html = '<table class="abbr-table">';
    for (let i = 0; i < rows.length; i++) {
      html += '<tr><td class="abbr-key">' + escapeHtml(rows[i][0]) + '</td><td class="abbr-val">' + escapeHtml(rows[i][1]) + '</td></tr>';
    }
    html += '</table>';
    return html;
  }

  function buildInfoContent() {
    const proto = getActiveProtocol();
    const logoSrc = ASSETS['logo_pwh.png'] || '';
    let html = '';

    html += '<div class="info-banner">';
    if (logoSrc) {
      html += '  <img src="' + logoSrc + '" alt="Prince of Wales Hospital Logo">';
    }
    html += '  <h3 class="info-banner-title">' + escapeHtml(proto ? proto.fullTitle : 'PWH Intraoperative TEE Protocol') + '</h3>';
    html += '  <p class="info-banner-sub">Adopted from Herzzentrum Leipzig by Prof. Joerg Ender</p>';
    html += '  <p class="info-banner-dept">PWH Department of Anaesthesia, Pain and Perioperative Medicine</p>';
    html += '</div>';

    html += '<div class="info-section">';
    html += '  <h3>How to Navigate</h3>';
    html += '  <ul class="nav-guide-list">';
    html += '    <li><strong>Tap ‹</strong> (top left) anytime to switch between <strong>Complete TEE</strong> and <strong>Focused TEE</strong>; each protocol keeps its own progress.</li>';
    html += '    <li><strong>Start New Patient</strong> on the Select Protocol screen clears saved progress for both protocols before starting a new case.</li>';
    html += '    <li><strong>Tap right side</strong> (or swipe left) to move to the next view.</li>';
    html += '    <li><strong>Tap left edge</strong> (or swipe right) to go back to the previous view.</li>';
    html += '    <li><strong>Mark Done</strong> turns the view emerald green, saves progress locally, and automatically advances to the next view (tap <strong>✓ Done</strong> to untick without advancing).</li>';
    html += '    <li><strong>All Views</strong> displays the full protocol list with completion filters and quick jump.</li>';
    html += '    <li><strong>⤢ Zoom</strong> enlarges the reference echo image(s) for closer inspection.</li>';
    html += '  </ul>';
    html += '</div>';

    if (proto) {
      html += '<div class="info-section">';
      html += '  <h3>Abbreviations (' + escapeHtml(proto.name) + ')</h3>';
      html += renderAbbrTable(proto.abbreviations);
      html += '</div>';
    } else {
      html += '<div class="info-section">';
      html += '  <h3>Complete TEE Abbreviations</h3>';
      html += renderAbbrTable(COMPLETE_ABBREVIATIONS);
      html += '</div>';
      html += '<div class="info-section">';
      html += '  <h3>Focused TEE Abbreviations</h3>';
      html += renderAbbrTable(FOCUSED_ABBREVIATIONS);
      html += '</div>';
    }

    elInfoBody.innerHTML = html;
  }

  function openModal(modal) {
    modal.hidden = false;
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (modal === elModalOverview) {
      clearResetConfirm();
    }
  }

  function openOverview() {
    if (!getActiveProtocol()) return;
    clearAutoAdvance();
    renderOverview();
    openModal(elModalOverview);
  }

  function openInfo() {
    buildInfoContent();
    openModal(elModalInfo);
  }

  function openZoom(step) {
    elZoomTitle.textContent = (step.optional ? '' : step.code + '. ') + step.title;
    let html = '';
    for (let i = 0; i < step.images.length; i++) {
      const im = step.images[i];
      html += '<div class="lightbox-img-card' + (im.is3d ? ' is-3d-lightbox' : '') + '">';
      html += '  <img class="' + (im.is3d ? 'echo-3d' : 'diagram-2d') + '" src="' + (ASSETS[im.key] || '') + '" alt="' + escapeHtml(im.label) + '">';
      html += '  <span class="lightbox-img-label">' + escapeHtml(im.label) + '</span>';
      html += '</div>';
    }
    elLightboxImages.innerHTML = html;
    openModal(elModalZoom);
  }

  function clearResetConfirm() {
    isConfirmingReset = false;
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
    elBtnResetCase.classList.remove('is-confirming');
    elBtnResetCase.textContent = 'New Case (Reset)';
  }

  function bindEvents() {
    // Home Protocol Chooser
    elBtnChooseFocused.addEventListener('click', function () {
      enterProtocol('focused');
    });
    elBtnChooseComplete.addEventListener('click', function () {
      enterProtocol('complete');
    });
    elBtnNewPatient.addEventListener('click', function () {
      if (!hasAnySavedProgress()) return;
      if (!isConfirmingHomeReset) {
        if (homeResetDoneTimer) {
          clearTimeout(homeResetDoneTimer);
          homeResetDoneTimer = null;
        }
        justResetHome = false;
        isConfirmingHomeReset = true;
        elBtnNewPatient.classList.add('is-confirming');
        elNewPatientLabel.textContent = 'Confirm New Patient? (Clears Progress)';
        homeResetTimer = setTimeout(clearHomeResetConfirm, 4000);
        return;
      }
      clearHomeResetConfirm();
      appState.protocols.complete = { currentIndex: 0, doneMap: {} };
      appState.protocols.focused = { currentIndex: 0, doneMap: {} };
      saveState();
      try {
        if (navigator.vibrate) navigator.vibrate(15);
      } catch (_) {
        // Ignore if unsupported
      }
      justResetHome = true;
      renderHomeChooser();
      if (homeResetDoneTimer) clearTimeout(homeResetDoneTimer);
      homeResetDoneTimer = setTimeout(function () {
        homeResetDoneTimer = null;
        justResetHome = false;
        if (activeProtocolKey === null) {
          renderHomeChooser();
        }
      }, 2200);
    });
    elBtnSwitchProtocol.addEventListener('click', showHomeScreen);

    // Stage single-click / tap navigation (left 28% = Prev, right 72% = Next)
    elStepStage.addEventListener('click', function (e) {
      if (!getActiveProtocol()) return;
      if (Date.now() - lastSwipeTime < 350) return;
      if (e.target.closest('button, a, input, [data-no-nav]')) return;
      const rect = elStepStage.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      if (relX < rect.width * 0.28) {
        goPrev();
      } else {
        goNext();
      }
    });

    // Touch swipe gestures
    elStepStage.addEventListener('touchstart', function (e) {
      if (!getActiveProtocol() || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    elStepStage.addEventListener('touchend', function (e) {
      if (!getActiveProtocol() || touchStartX === null || touchStartY === null) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;

      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        lastSwipeTime = Date.now();
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }, { passive: true });

    // Bottom Dock
    elBtnPrev.addEventListener('click', goPrev);
    elBtnNext.addEventListener('click', goNext);
    elBtnDone.addEventListener('click', function () {
      const proto = getActiveProtocol();
      if (!proto) return;
      toggleDone(proto.steps[getActiveState().currentIndex].id, { autoAdvance: true });
    });

    // Top Bar & Segment Strip
    elBtnAllViews.addEventListener('click', openOverview);
    elSegmentStrip.addEventListener('click', openOverview);
    elThemeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(appState.theme === 'dark' ? 'light' : 'dark');
        saveState();
      });
    });
    elInfoButtons.forEach(function (btn) {
      btn.addEventListener('click', openInfo);
    });

    // Overview Filter Pills
    [elFilterAll, elFilterTodo, elFilterDone].forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-filter');
        renderOverview();
      });
    });

    // Next Undone
    elBtnNextUndone.addEventListener('click', function () {
      const targetIdx = parseInt(elBtnNextUndone.dataset.targetIdx || '-1', 10);
      if (targetIdx >= 0) {
        closeModal(elModalOverview);
        goToStep(targetIdx, 'next');
      }
    });

    // Two-step Reset Case (resets ONLY the active protocol)
    elBtnResetCase.addEventListener('click', function () {
      const proto = getActiveProtocol();
      if (!proto) return;
      if (!isConfirmingReset) {
        isConfirmingReset = true;
        elBtnResetCase.classList.add('is-confirming');
        elBtnResetCase.textContent = 'Confirm Reset?';
        resetTimer = setTimeout(clearResetConfirm, 4000);
        return;
      }
      clearAutoAdvance();
      clearResetConfirm();
      const pState = getActiveState();
      pState.doneMap = {};
      pState.currentIndex = 0;
      activeFilter = 'all';
      saveState();
      closeModal(elModalOverview);
      renderStep('prev');
    });

    // Modal close buttons & backdrop dismissal
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const modal = document.getElementById(btn.getAttribute('data-close-modal'));
        if (modal) closeModal(modal);
      });
    });

    [elModalOverview, elModalInfo, elModalZoom].forEach(function (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || (modal === elModalZoom && e.target.id === 'lightbox-images')) {
          closeModal(modal);
        }
      });
    });

    // Keyboard shortcuts (active procedure only)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!elModalZoom.hidden) { closeModal(elModalZoom); return; }
        if (!elModalInfo.hidden) { closeModal(elModalInfo); return; }
        if (!elModalOverview.hidden) { closeModal(elModalOverview); return; }
        return;
      }
      if (!getActiveProtocol()) return;
      const anyModalOpen = !elModalZoom.hidden || !elModalInfo.hidden || !elModalOverview.hidden;
      if (anyModalOpen) {
        if (e.key.toLowerCase() === 'o' && !elModalOverview.hidden) {
          closeModal(elModalOverview);
        }
        return;
      }
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === ' ') {
        if (e.target && e.target.tagName === 'BUTTON') return;
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'd') {
        e.preventDefault();
        const proto = getActiveProtocol();
        toggleDone(proto.steps[getActiveState().currentIndex].id, { autoAdvance: true });
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        openOverview();
      }
    });
  }

  // Initialise: always show Protocol Chooser first
  loadState();
  applyTheme(appState.theme);
  renderHomeChooser();
  bindEvents();
})();
