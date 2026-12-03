function githubToJsDelivr(permalink) {
  return permalink
    .replace('github.com', 'cdn.jsdelivr.net/gh')
    .replace('/blob/', '@')
}

const URLS_INIT = {
  perlin: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/e00fcd76641ba16a48522cd0704e81bc3b692b72/textures/miraPerlin.png'
  ),
  bg: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/e447280e52403f971e69249c087d8b6143102bc0/textures/miraBackground.png'
  ),
  inner_circle: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/1973bee21a993473b1549d53d58e4c66dd861cf6/textures/_other/InnerCirclehd.png'
  ),
  inner_circle_big: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c1141462adbf52fd1cf14468684cce33bfc70078/textures/_other/InnerCircle%20BIG%20118%20-%203.jpg'
  ),
  line: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/6ee61b21afa0338304b7ffe39b6721476146afc5/textures/_docs/_december%20fixes/_hold_fix.png'
  ),
}

const URLS = {
  none: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c2cf6c0976d87111f4dd6aec7bd2cabcbad66e90/textures/MIRA_NONE.jpg'
  ),
  bridge_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/485a2fa3fd98bb21d4abe896165a365797837ec1/textures/_bridges/_bridge%201%20(miraOS)/Bridge%201%20(miraOS).png'
  ),
  menu_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/388ef87c19362dedfd4b711099132719b5fe4ece/textures/_other/MENUS%20INIT%20JULY_1.jpg'
  ),
  // core_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_0.jpg'
  // ),
  core_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_1.jpg'
  ),
  core_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_2.jpg'
  ),
  core_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_3.jpg'
  ),
  core_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_core_fix.jpg'
  ),
  // core_6: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_5.jpg'
  // ),
  // core_7: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_6.jpg'
  // ),
  // core_8: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_7.jpg'
  // ),
  // core_9: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/b0b282dbe0056457f779f786079f39cf6caaafe1/textures/_docs/_core%20sept/_core_8.jpg'
  // ),
  seed_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_0.jpg'
  ),
  seed_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_seed_fix_1.jpg'
  ),
  seed_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_seed_fix_2.jpg'
  ),
  seed_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_2.jpg'
  ),
  seed_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_3.jpg'
  ),
  seed_6: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_4.jpg'
  ),
  seed_7: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_5.jpg'
  ),
  seed_8: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_seed%20sept/_seed_6.jpg'
  ),
  // organism_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_organism%20sept/_organism_0.jpg'
  // ),
  // organism_2: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/c42452bdcd5daa60d95b34b963b68ca2d7adefff/textures/_docs/_organism%20sept/_organism_1.jpg'
  // ),
  organism_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_organism_fix_1.jpg'
  ),
  organism_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_organism_fix_2.jpg'
  ),
  organism_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_organism_fix_3.jpg'
  ),
  organism_6: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/fbf53fd30fdb88a3b80fb22ab0beba4613a01632/textures/_docs/_december%20fixes/_organism_fix_4_2.jpg'
  ),
  // bridge_2_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%202%20july/_bridge_2_1.jpg'
  // ),
  // bridge_2_2: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/1635f19dc817bd83c5f32104f258924461e2d715/textures/_bridges/_bridge%202%20july/_bridge_2_2_fixed.jpg'
  // ),
  // bridge_2_3: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%202%20july/_bridge_2_3.jpg'
  // ),
  menu_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/6051af3ee3b28f4606b8f7b5a82902f9dd120c1f/textures/_other/Menu%202%20Corrected.jpg'
  ),
  habitat_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_habitat_fix_1.jpg'
  ),
  habitat_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_habitat_fix_2.jpg'
  ),
  habitat_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_habitat_fix_3.jpg'
  ),
  habitat_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/06c95462ce53df415c28c7ba369d69e306de6eba/textures/_docs/_december%20fixes/_habitat_fix_4_2.jpg'
  ),
  habitat_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_habitat_fix_5.jpg'
  ),
  // habitat_6: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_4.jpg'
  // ),
  // habitat_7: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_6.jpg'
  // ),
  // habitat_8: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_7.jpg'
  // ),
  // habitat_9: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_8.jpg'
  // ),
  // habitat_10: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_9.jpg'
  // ),
  // habitat_11: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_10.jpg'
  // ),
  // habitat_12: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_habitat%20sept/_habitat_11.jpg'
  // ),
  communication_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_0.jpg'
  ),
  communication_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_1.jpg'
  ),
  communication_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_communication_fix.jpg'
  ),
  // communication_4: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_3.jpg'
  // ),
  // communication_5: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_4.jpg'
  // ),
  // communication_6: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/e2bff47936e71564b45276e63665649073be2e18/textures/_docs/_comm%20sept/adaptation_5.jpg'
  // ),
  // communication_7: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/e2bff47936e71564b45276e63665649073be2e18/textures/_docs/_comm%20sept/adaptation_6.jpg'
  // ),
  // communication_8: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/e2bff47936e71564b45276e63665649073be2e18/textures/_docs/_comm%20sept/adaptation_7.jpg'
  // ),
  // communication_9: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/e2bff47936e71564b45276e63665649073be2e18/textures/_docs/_comm%20sept/adaptation_8.jpg'
  // ),
  communication_10: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_7.jpg'
  ),
  communication_11: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_comm%20sept/_comm_8.jpg'
  ),
  stratosphere_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_strat_fix_habitat_1.jpg'
  ),
  stratosphere_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_strat_fix_2.jpg'
  ),
  stratosphere_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_strat_fix_3.jpg'
  ),
  stratosphere_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_strat_fix_4.jpg'
  ),
  stratosphere_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/23873eca4035b0403bbb52cc95427b97a7ab8e2a/textures/_docs/_december%20fixes/_strat_fix_5.jpg'
  ),
  // stratosphere_6_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/4cd91445b8a964f8cfbb2725dbfc2a620b55a65f/textures/_docs/_strat%20sept/_strat_question_strat_5.png'
  // ),
  // stratosphere_6_2: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/4cd91445b8a964f8cfbb2725dbfc2a620b55a65f/textures/_docs/_strat%20sept/_strat_question_ALIGNMENT%201%20copia%204.png'
  // ),
  // stratosphere_7: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_strat%20sept/_strat_6.jpg'
  // ),
  // stratosphere_8: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/cfd19bc286cf39ba9a6c5e901ae823c1126ac03d/textures/_docs/_strat%20sept/_strat_7.jpg'
  // ),
  // stratosphere_9: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/4cd91445b8a964f8cfbb2725dbfc2a620b55a65f/textures/_docs/_strat%20sept/_strat_words_corrected_strat_8.png'
  // ),
  // stratosphere_10: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/4cd91445b8a964f8cfbb2725dbfc2a620b55a65f/textures/_docs/_strat%20sept/_strat_words_corrected_strat_9.png'
  // ),
  // stratosphere_11: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/4cd91445b8a964f8cfbb2725dbfc2a620b55a65f/textures/_docs/_strat%20sept/_strat_words_corrected_strat_10.png'
  // ),
  bridge_3_1: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%203%20july/bridge_3_0.jpg'
  ),
  bridge_3_2: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%203%20july/bridge_3_1.jpg'
  ),
  bridge_3_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/82c6f0a5c6c3b50e99a9071f55c5db12758426d7/textures/_bridges/_bridge%203%20july/bridge_3_2_fixed.jpg'
  ),
  bridge_3_4: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%203%20july/bridge_3_3.jpg'
  ),
  bridge_3_5: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3adce1b8aa9ee5c7d107b1112f8e2695bfa74193/textures/_bridges/_bridge%203%20july/bridge_3_4.jpg'
  ),
  bridge_3_6: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3b64d6b0849d4aa5e916669f5abfd62b2dc350ab/textures/_docs/_december%20fixes/_inquiry_fix.jpg'
  ),
  menu_3: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/3b64d6b0849d4aa5e916669f5abfd62b2dc350ab/textures/_docs/_december%20fixes/_lens_menu_2.jpg'
  ),
  // input_bridge_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/395164fdb255b8bdf513003079a91c0ed0c42076/textures/_bridges/_input%20bridge%20july/_input_bridge_fixed_1.jpg'
  // ),
  // input_bridge_2: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/395164fdb255b8bdf513003079a91c0ed0c42076/textures/_bridges/_input%20bridge%20july/_input_bridge_fixed_2.jpg'
  // ),
  // thankyou_1: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/9b061690ce1c7c613b610da42571991b7abb6f04/textures/_other/thankYou-1.jpg'
  // ),
  // reflection: githubToJsDelivr(
  //   'https://github.com/illysito/MIRA/blob/568b3c12723b9c722422ce61f06a1132f2e2f27d/textures/_other/Reflection.jpg'
  // ),
  menu_turn: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/ea6770b7d0f582a82e935d296b108354a5a60675/textures/_other/qrMenus_1.jpg'
  ),
  menu_qrs: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/ea6770b7d0f582a82e935d296b108354a5a60675/textures/_other/qrMenus_2.jpg'
  ),
  qr_iphone: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/2ca576964767e8b9f7e068909fe1e2889143b2d1/textures/_docs/_december%20fixes/_qr_fix.jpg'
  ),
  qr_android: githubToJsDelivr(
    'https://github.com/illysito/MIRA/blob/ea6770b7d0f582a82e935d296b108354a5a60675/textures/_other/QRS_turn_android_test.jpg'
  ),
}

export default { URLS_INIT, URLS }
