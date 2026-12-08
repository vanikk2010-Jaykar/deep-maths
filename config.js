/* =====================================================================
   Settings for running the site OUTSIDE Claude (for example on GitHub
   Pages). Inside Claude this file is ignored: Claude provides Asha.

   ashaEndpoint: the web address of your Asha proxy (see worker/README.md).
                 Leave it empty and the site still works, without Asha.
   ===================================================================== */
window.ASHA_CONFIG={
 ashaEndpoint:'https://deep-maths-asha.vanikk2010.workers.dev',
 model:'claude-sonnet-5-5'
};
