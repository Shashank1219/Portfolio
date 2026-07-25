/**
 * Structural data: URLs, keys for i18n, skill levels, nav ids.
 * All user-facing copy lives in `translations.js`.
 */

import imgP1 from '../assets/projects/imgP1.png'
import imgP2 from '../assets/projects/imgP2.png'
import imgP3 from '../assets/projects/imgP3.png'
import imgP4 from '../assets/projects/imgP4.png'
import imgP5 from '../assets/projects/imgP5.png'
import imgP6 from '../assets/projects/imgP6.png'

export const siteMeta = {
  fullName: 'Shashank Prakash',
  email: 'shashank.prakash1997@outlook.com',
}

export const navIds = ['home', 'about', 'experience', 'projects', 'skills', 'contact']

export const social = {
  github: 'https://github.com/Shashank1219',
  linkedin: 'https://www.linkedin.com/in/shashank-prakash/',
  email: 'mailto:shashank.prakash1997@outlook.com',
}

/** Copy value is the raw address shown + copied for email row */
export const socialCopyValues = {
  github: 'https://github.com/Shashank1219',
  linkedin: 'https://www.linkedin.com/in/shashank-prakash/',
  email: 'shashank.prakash1997@outlook.com',
}

export const projects = [
  {
    id: 'p2',
    githubUrl: 'https://github.com/Shashank1219/agentic-churn-platform',
    externalUrl: '',
    image: imgP2,
  },
  {
    id: 'p4',
    githubUrl: 'https://github.com/Shashank1219/gamepulse-analytics',
    externalUrl: '',
    image: imgP4,
  },
  {
    id: 'p6',
    githubUrl: 'https://github.com/Shashank1219/yfinance-ELT',
    externalUrl: '',
    image: imgP6,
  },
  {
    id: 'p5',
    githubUrl: 'https://github.com/Shashank1219/Pick-A-Pill',
    externalUrl: 'https://github.com/Shashank1219/Pick-A-Pill/releases/tag/v2.4.1',
    image: imgP5,
  },
  {
    id: 'p1',
    githubUrl: 'https://github.com/Shashank1219/resume-builder',
    externalUrl: '',
    image: imgP1,
  },
  {
    id: 'p3',
    githubUrl: 'https://github.com/Shashank1219/CMS',
    externalUrl: '',
    image: imgP3,
  },
]

export const skillCategories = {
  row1: [
    {
      categoryKey: 'programming',
      skills: [
        { key: 'sql', level: 5 },
        { key: 'python', level: 4 },
        { key: 'javascript', level: 3 },
        { key: 'react', level: 3 },
        { key: 'node', level: 3 },
      ],
    },
    {
      categoryKey: 'analytics_bi',
      skills: [
        { key: 'viz', level: 5 },
        { key: 'excel', level: 5 },
        { key: 'powerbi', level: 4 },
        { key: 'looker', level: 3 },
        { key: 'statistics', level: 3 },
      ],
    },
    {
      categoryKey: 'data_eng',
      skills: [
        { key: 'mssql_wh', level: 5 },
        { key: 'snowflake', level: 4 },
        { key: 'databricks', level: 4 },
        { key: 'delta_lake', level: 4 },
        { key: 'bigquery', level: 4 },
        { key: 'dbt', level: 3 },
        { key: 'pyspark', level: 3 },
        { key: 'airflow', level: 3 },
      ],
    },
  ],
  row2: [
    {
      categoryKey: 'rpa',
      skills: [
        { key: 'selenium', level: 5 },
        { key: 'uipath', level: 3 },
        { key: 'powerautomate', level: 3 },
      ],
    },
    {
      categoryKey: 'tools',
      skills: [
        { key: 'jupyter', level: 5 },
        { key: 'vscode', level: 5 },
        { key: 'mssql_tools', level: 4 },
        { key: 'mysql', level: 4 },
        { key: 'postgres', level: 4 },
        { key: 'mongo', level: 3 },
        { key: 'aws', level: 3 },
        { key: 'azure', level: 3 },
        { key: 'streamlit', level: 3 },
      ],
    },
  ],
}

export const languages = [
  { key: 'english', level: 5 },
  { key: 'kannada', level: 5 },
  { key: 'hindi', level: 4 },
  { key: 'german', level: 3 },
]

export const hobbyIds = ['guitar', 'badminton', 'cooking', 'travel']

export const certifications = [
  {
    key: 'ibm_de',
    url: 'https://www.coursera.org/account/accomplishments/specialization/OBEDMV7BFH1B',
  },
  {
    key: 'snow_adv',
    url: 'https://www.coursera.org/account/accomplishments/verify/01T8DFFC99KH',
  },
  {
    key: 'snow_de',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/U5C3OAOMXHNF',
  },
  {
    key: 'udemy_marketing',
    url: 'https://www.udemy.com/certificate/UC-95689cf2-6d64-439f-a183-c1d2be4b96f0/',
  },
  {
    key: 'udemy_php',
    url: 'https://www.udemy.com/certificate/UC-25a28c66-3b46-4229-903e-6a4d2d6aadec/',
  },
  {
    key: 'linkedin_mongo',
    url: 'https://www.linkedin.com/learning/certificates/d9bd5ef7b6e55e5197842401ac02fc092dca65ea5b25b0e68662d642edd3f3ea?trk=backfilled_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3B6wGdywC0TFGsyQ5lcgqhRw%3D%3D',
  },
]
