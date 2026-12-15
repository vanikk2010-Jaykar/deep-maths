/* =====================================================================
   Settings for running the site OUTSIDE Claude (for example on GitHub
   Pages). Inside Claude this file is ignored: Claude provides Asha.

   languages:    false keeps Asha Ma’am in English. Answers in other
                 languages were not reliable enough, so the picker is off.
   ashaEndpoint: the web address of your Asha proxy (see worker/README.md).
                 Leave it empty and the site still works, without Asha.
   ===================================================================== */
/* Class results: the web address of the results sheet's script (see
   worker/class-sheet.md). Leave it empty and nothing is ever sent. */
window.CLASS_CONFIG={
 endpoint:''
};
window.ASHA_CONFIG={
 ashaEndpoint:'https://deep-maths-asha.vanikk2010.workers.dev',
 model:'claude-sonnet-5-5',
 languages:false
};
