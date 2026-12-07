import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a as n,j as r,o as i,y as a}from"./blocks-BWkkbAkr.js";import{t as o}from"./theme-BNWR5UVv.js";function s(e,t,n){return(0,u.jsxs)(`div`,{style:{background:`#edf1f3`,padding:`1rem 1rem 0`,borderRadius:`5px`,marginBottom:`3rem`,overflow:`hidden`},children:[(0,u.jsx)(`div`,{style:{fontFamily:`var(${e})`,fontWeight:t,fontStyle:n,fontSize:`40px`},children:`The quick brown fox jumps over the lazy dog`}),(0,u.jsxs)(`div`,{style:{margin:`0.75rem 0 0.25rem auto `,width:`max-content`,fontSize:`0.8rem`,opacity:.6},children:[`font-family: var(`,e,`); font-weight: `,t,`; font-style:`,` `,n]})]})}function c(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Puzzle Shell/Components/Fonts`}),`
`,(0,u.jsx)(t.h1,{id:`fonts`,children:`Fonts`}),`
`,(0,u.jsx)(t.p,{children:`The Puzzle Shell includes the following fonts:`}),`
`,(0,u.jsx)(t.h2,{id:`roboto`,children:`Roboto`}),`
`,s(`--pzsh-font-family`,400,`normal`),`
`,s(`--pzsh-font-family`,400,`italic`),`
`,s(`--pzsh-font-family`,500,`normal`),`
`,s(`--pzsh-font-family`,500,`italic`),`
`,(0,u.jsx)(t.h2,{id:`roboto-mono`,children:`Roboto Mono`}),`
`,s(`--pzsh-monospace-font-family`,400,`normal`),`
`,s(`--pzsh-monospace-font-family`,500,`normal`),`
`,(0,u.jsx)(t.h2,{id:`more-variants`,children:`More Variants`}),`
`,(0,u.jsxs)(t.p,{children:[`If you need more variants, you can add them indiviually using the `,(0,u.jsx)(t.a,{href:`https://fontsource.org/`,rel:`nofollow`,children:`fontsource.org`}),` font packages.`]}),`
`,(0,u.jsxs)(t.p,{children:[`For example, if you need a light variant, install the `,(0,u.jsx)(t.code,{children:`@fontsource/roboto`}),` package in your project and import the variant in your CSS:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-css`,children:`import '@fontsource/roboto/300.css';
import '@fontsource/roboto/300-italic.css';
`})})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=a(),t(),i(),o()})))()}d();export{l as default,s as renderFontExample};