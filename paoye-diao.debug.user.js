// ==UserScript==
// @name         跑爷的Diao
// @name:zh-CN   跑爷的水箭龟
// @name:zh      跑爷的水箭龟
// @namespace    local.pokecatch.paoye
// @author       跑爷
// @version      3.3.2
// @updateURL    https://fastly.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
// @downloadURL  https://fastly.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js
// @description  跑爷的水箭龟 V3.3.2 · PokeCatch 洛托姆漫画引擎全能辅助（极速无损团战/挖矿引擎 · 未开超团精准过滤 · 防漏宠网关 · 全量BOX交易 · 手机满屏记忆）
// @icon         data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAQDAwQDAwQEAwQFBAQFBgoHBgYGBg0JCggKDw0QEA8NDw4RExgUERIXEg4PFRwVFxkZGxsbEBQdHx0aHxgaGxr/2wBDAQQFBQYFBgwHBwwaEQ8RGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhr/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD0F7RuBnsKjNo3v+ddI9mMjjsKjNn6Cvf5z5h0jm3s296gazf1JrpmtPamNZ57VamQ6RyzWjd9w/GomtGHrXUtZA9qiax9qrnM3SOWNoT3NQtZt2JrqjYA9VqNtP64FWpkOkcm1m3vULWbHua61rD1GKifT/QVSqGbpHHyWT+9Vns2HrXYPYH0qrJYeq1oqhk6RyT2jAHk1A9q31rq5LDjpVSSyx2/KrUzJ0l2OXe2PqRULW7dMkjBrpJLM+lVjZ8nKkcGrUzF0j6EeyGeB2H8qhaywOldG9ouenYfyqF7UjpyK+e5z7FwOce09qha29q6N7b1GDUDWntWikZumYBth6Uw2vtmtx7M9qhNqR2q+YzcDI+yj0pptAe1bItweoxQYQByKfMQ4GGbHPbNRtYZ7VuhVJ44pxgBFVzEciOZfTj6VXk031FdUbf2pDag9RTUyHTRxcumg9qpyabjOBXcvYBugqnLp3WtFMzdI4aTTv8AZqq1hyRjHBrt5dOPPy1UfTuT8vY1opmEqR7O9tyOOw/lUbW3tWw0IOCOhUHI+lRtDjtXh3PqOVGK9t7VC1t7VuGEelQvBiqUjNxMNrb0GageEDrxW1JCBzXKeNvEEXhLw5qWtXMD3MNjEJXhRwrONwGATxnnvWsXcykrFH/hJdFOrPpR1G3XUEnW38hmwzSmPzNij+IhPmOOgIzjNYvxQ8QXnhHwdfalpNqbq/GI4F2FlVjn52A7AAmvCvgNrk2sfFzVru703fc6sLm4Nz5Zma3GQdm/PyKehOOSFXgYr6d8VaLDq/hy/s7+5a1tJbeRZWC53AowxgfXtz6VopW1Zk43dj490aL4r36XPiWPX79Wtykpt2mLF0YnDeUPlCZUrg856gcV9HfDvx7D408OG+uIfst9aDZfQp821x1YAc4PUDrj6V8j+I/ipfXNvpcHh67uIJNNkkVL1GKGWM4GCnfO0ZDDHJGKg+HfxM1LwJr+oa3C6ajLe2zw3FpPKY4XPVXYgYBXnAx3PrW0qlO3ItXffyMVRq83M3pbbz/rufesYSVQ8bB0boynINVLa8W41m608eWTBCsnBO7kkH24NeE/C/8AaX02+SWz8d20Hh5LWJBbzxM8yS84I2quV7HPIPtW/Z/Eew1nXrKe2n/tHazRW80Y4Ybs8gjPAz156VGhXK/uPaDa/wCzTTZbuq0alrkGnKsqn7VHNAs0IAK7xuAfBxycEHFad1cQ22nPfqRJAsfmA5xlfWpuyuRGNJp/+zVZtOGenY/yrP8AB/j3/hJdeu9Lmtoo1SBriCVGJLIDzketdlaPa6jC81nIs0abgxUjggU+ZoTppnnumfE6/wBNm0wahu2pN5E8RzllMakcHvnJz2HavS/AGur4g8M21xLOJLhQRLk8jnIz+Bxn2r5KvdcndI42u5pIY2EqoWICPhQT78AD8uK9E+CfxC07w/c39tqM6rHeKoUkEskinAGOmDuJrnmk9EdUG1q2fSrKm3cWXbjOc8YrNn1axhhu5WmBS1VWlwDkBuhHrk5HHcGvEvF3xRbQUmsba5L/AGUmzmEeCkgV2G7rweMH169DXLeIfibcw+Exqwu7fztXb+z5bfaC7RpgCTHXhlb0zv471CiurNHJu1kfTcsJOeP0r59/aA1xpvButWmnPHc28hg3BXIdFDqXbHcDC8HHUntXWeA/jFpWt6M9ld3Ev22NGjEsy4yBGAD1PO7t2zXgmu6/Hq02raLbm4mNyJIkEfUFVI5AzwSEz2xyTVx90mS5rl79l28Sy8R6rh1MtwLeAxNgbkYvzn2YJ+de567qWoweHLm1uIRNdW2oCDzM4G5jlDz/AN8gZ5yPXFfGfh7XdS8Fa7HqNkq+bb5yu4EH8R3Hr2NN8b/FTxJ4yiWG71C4jsInV0txMWzIpO2Qt1LDI68cDGK2kmYwa3Ol+LPw98Ot4hMvh/U9F8MST2zTXlhdzkrHIueYmRWHz7eE/vZHBrxe3gt4Y8y759pwBtxgepFaK3U13ZIPOmdVZuGJIVict+Zyfqa0Y/DN7d6KdWkjjtdOEvlLPK+wTSYyURerkdyOBxk1FKnyqy19SpzvvoZH2JLpgbRk2sMAeh7fnWl4Z1B7G6glS6WKZj5RilH7uV8gbWOflyOjdjjPBJFNNO8tRJbOVkTnGeo+lQXGlXYSfWoFU2aTKLhM/Mrkc8eh65reV4rUyi03oe8WXjmfXNOuElvTNDBAwjWY4IHGY2I5PIXOCAQvejQ/jHrVvpVzok98kttOjWJnlfhIQTjbk8YBwCe2PSvD9L1F4LvahXyLkFOTgDcOD7V2fh7wRfeK79re1vY7Kcwh43mjPluwOGG7sQRjp1rCfO3aJvBwSvIWLxXPpGr2dzJdzyRxuGYQylSEBOUyhBB6Zx616V4O+Lo8MeIbZ7mWeLTppy1xGGLCWNhjB6k4z168V53418EappWpwW05W8luEVkNnbYWSQA71XgAsU5wueUrqfCPgC78T6TYX2o2d48MKyW6wFQoSRTtfJ6hcqeOxJ6cmlGNS/KOVSnbm6Ci0vNVdbaztzLO/wAiqRgsQobqeOldnoPwi8SX0LTT2klsrcfKVY7cjcTtJ7V9djQNEnIh0y0aMRKDGYoQsaYHABK89eBz14rCuNPsrKCeC4a9luotzMDCyxxq33WAUbm64HXBGT0qIzi3sEoSS3Pn2f4K6vql1fNJbtb2dxMrxrbo+IgG5wCpySB64ySavw/s/wBvc2FrZar/AGs5gZiZIkxuBJI4YHaQD269a9win06O3U6faajEQgXcqSp82Pfjn1xSRapqUk4+yWGqRR5ALy3DFR9OMVpv0I2t733Hn3hb4WWXhCN5ms44GSEm4ubsAqAF+Z/m4TjOa+Y/iH4m0qfU7+w8CRNaaG0pMtxvbzL988uxPIj/ALidB1PJ49Y+MX7Qs88Go+FvDDl4C0kF7eykMG7MsQA575c/gO9fNylZvlRgcfpWkfMiXkME+9HBPK9RVW2ksLS9im1S0a8s1fMsUcvll19jggH8DXqXgv4L6n438LanrmmXUIvbS6WJNOchTcJsViQ5OMjPTvk15z4h0C80W6ubbULaW2uLZiJo5YyhUZ7g+lU3cSSWxq+KPEPgHUYba3+HGjaxo02WN3aXoWdJumHWXcSjDnjGGyBxW/8AF7W4ppNC0CxIeLQ9NhhuHBU/6QyAugK8YjAVPchieTXGxWFz4KubK8vbN4tVljivbOOZcCOMndFI69TnG4KcZGCeDg5U11Lc3M090xklnkaSVj1Z2OS34kmnBWQpu7HRTlI1kADmJt2D3A5wfwr1L4IjTNS8YtoPiGzE+ma3A0DjCndJ83lrzzg+3ciuSfT7Ky0C1Gbe5u5gbqedM5jVhtWDnuAGZuOpHOBWFaeIJPCmoaXqVo5SSzuIZckdFWZGOT24GPxq5aLUiKu9C/8AFj4bap8NvE91p11bGPTZpHk065JyrQnlR/vAEAg19e/BZNO8afD3QNZ/sqKa8t4XtZpsKv71Xw7A9fmKqx9Sa88/aq0OLVmsNSOn392YrJ1tpYXRbeIb9zmRz8xOCCFGBUP7L3jOOTwfqeiyQLH/AGddrNH5n8SSj+77FD+dZK70RcrWuz6Lm0WAFWNnbB1OQ0mwMp6ZySecHtjqauW/hqMkhJIIUCnn7x/JVrIiuLjU0f7JaSuq5PyQttK+ucf1q9b6P4glGItOkVcEhnAUDj35pNNbuxKae0bnXR+GJF8u4h1m6uNo4VztVuPfp+Vcp8Sfi5b/AA30iKWS2+23UrhIY/OZsjOCzHAAAJ9eamtZdXkmktbe9eO7tcebFnLFCPvqDwRWD46+GafEhrL/AISG8ug1tGQklm4VWVjzvRgQ3PGeOlcTWvvHu/VrQUoNa+ev4/5mb4K+Nml+NPtGnajqkvhvVJ5Qxt5ZkVZWbgrCxwduR93g/N3rM+KXjvR/DPgbXBputJr+vzbraNWmRmgz8rNhSSNo5wa4bxZ+ypq0089zpfiS0uQ5+WK+tmiKjsNylh+grkJ/gj8QNNij83S476KKNVP2CdJd20nnGQxPPcZrSM4N2TscM6FWK5pRf9fgeGtIHHynIx1rpvBPhpdc1K3k1G9g0nR0kH2zULk4iiX0PqT6Dnmmad8OPFera7/Zg0K+024kMkpN9bvBHDEuWZ2dgAFUZJ/SvcvFOreFrHw1beGNCvYDpmmWSKWiUJ9uu2YCQsMZI5JGfQ49aTk1qKMFLQ948KWGiJ4b0628G6rp9xo5DmCWJQxnYcuxbqW7n0HsK5/x7pPhaC4i1TxLBaX2paXEt25YhY2iBwomLDBUkcL944Pavkjwf4xu/Cs1utvey2p0u+Mhh3ny3bBxuTODkFlz6HrTviH40uviBC8MkkVpCt20qRWpKxCZlX922eSoCqF7DFaXb2Y/ZRVL2j72t8jjPGPiO58W+KdV1jWbpL67vbgyvKv3cHoq+gAwAPassQMsbNa5LqN6qeQw9MVizTm2meOcGKSNirBxjmuq8F3IfX9DBtxeiS/t4zCBnzN0ijbjvnNdEXFnJJM09T1qxggtrKFyzRKDKDjPmY5H4dKzfBPg3UPil4qstCjV9P0+a5VtT1G4Xy4bW3B3OSzYGSBtA7nFfdmpfBPwxcaek2gWlodQjl2XFxPMGRWHX7o5Pt2xWbafBueyu5bm3tIPEq5KwAqiRwL1+4xwPqKnnjUWsrCanTekbmL8dJ7K+8JWvh3wSdN1e1uka2vJIpmnktdoGyYBSd2ACu3jrXmP7PWmeIPhF431u58TWyR2F1Z/ZfNt2S48xgwcOEYqduMjPXn0ya+g7j4Z6xcOrXl9o9lhdzQwEloxjgbsYz06V51qfgXWmvJoDAdSlAPEb5BGfVsFuvQVrTp0p6ORzVa1enqoHq1v+0DoHzpf2t8qKQEZYlJf1+UN8v5mpI/jx4buwGmtb+FnOFOArLnIJPoAPrXg194Y1rT1Y3mlXNgqjmR4H/mRiti1vdH/ALE8qe2L3ysdhU42jHr3HsTW7wlDdJv5nKsdidpNL1R9BrZXUpspNO06S2ubWLy1uZblZmkXqVfHU5zz2qzdatLYKXFk+1RvkcMPkbuCO6n1FbEdlY+FbFnRdo+UuqOTk46jJrnPFBTVNNmt45FVp1K7u/PQD2Arxk+Zn1VOXIlBk9t4nhvRHJMqNYzfIGYZaJ+hRvp6+mKuWsVsbmSAI0Lg5AByK8Rsvh7qv9tj+wvErwWbRF5oZRuSYKMsMdnHb2zUI+LepaZPBbajpU6/ZyBHcA7iydg2O4rlq058t3G9vmfS0cPRxMuTC1NX3dvTfTyZ7ff6RLcF5LC7ZSR8yBiAT9K4nWvhxpGtKx1zw7pd+7jBZ7UK3/faYP61u+H/AIg6JrtrFdwTos2cSIGwwPrjuK6yK7jLrJGwe3l4z6GuBQi5Xpza9H+hhVdfD/u8TSvb+Zdul/yPnPUv2cfBV7cXE1nBqGj3UkPklra9MgC+ySA8/jXFXX7LEltbX0eh+KLa4E+1okvrVoSjL0+ZNw7DsK+u7xbJ3ZLyDZ6SL/Osu58NqUMtjP5iHkZP9aHXxdH4WpJff92hkqOX4jWcXC/3fqfDXiX9mjxfq2sWMDpZWyXUginvo7pZYLdOSZGAIY8DgYyTgV6p8BP2aND8GeL5dSuvEDeKtXsl3WNoLZ7SCF+hmJJcsQDgDjGSeuMez6ppVx5h86JgQDnC5B/Gq+n28EMb7/k3jDEscj8fSnTzP2krSj+P6f8ABOyeQ05U1KlU+Vr/AI3/AEOmW78F+D5Vt9RvbK2vmy74lZVZgeRgseRnq1SH4gaZqFzcWum6nYW9gLckTSblUMTjrjB79K87vfhr4euzI401Y55AS0sbFCw9MqcH8qwpfhlY2LvJbS3WEYH95iUDHbsQK9BY3BRV60pL1V1+Fzw62T5lF2oqMl5Oz/Gx6Rp+t6D4Z1NpI/Ej3UF0M3Eawh0LL0IwSV/ImtW3+KHh8SXEge7jhA3s32cELgdFHXJ9SK8Q1PQ9VMjy6fFaXIbkrHIYm/JuP1rjtRvtVsHjivbK4tppDgo6kD8+h/CvVw6wmNV6VRS9GvyPnMU8dlztWouK807ffsfUdr488Oav5LX99d5jYMEuItinjjIXII+tWmfwPrUX2uaCxLMWyFQCQ9eoHr718evrt7NdGBVeN4z868g+4+leneDbywmtv9DkBuDCxIY7iCe1dFTBqmrps5KWYSqu0oo7/WtauNUka6tPtskOVV3ELMgcjgf4DnpW5Z+HdQvdHW4e+hRzCHMJ4YMeise2R+VUYfFGp+K54baF9r7x5PkZjYZGCMg/dx1qzrtxPpay6Bp8LLk5mnkyzTt257CuN8ytFaM9eNpe9e5yOo6Jd2l8gkcWgHK+TN5hPbK7fxqKPQdpElujyE/fJU7h+PauuttNaaLffu/m7du4HDKAMDB7Vr2tylha+Tb25kjQZZj/ADPrW31iSWhtGTicH/wgVrfxSTy2ZSfdkTQjym/Fh1/Kqsl34l8EJMYJv7U0rGXhnX94gHcHv+H5V3N/rN9YtlYdiMu4BVDYz3xWFf6pfaqiIlkZJGXdgDble5/OuKrhYYp3krPutH/Xqe1hc2r0Pcl78P5Zar5dvlYn8N/EzTPEsa2t65tbpfuMxyD7Guv025ks5cZWW1l/iRtwHvXnNl4A0cX0V5q1tFDKreaUiZgWbr857/SqPiOWfw9PFeeFLkxDLebbSsTFNzn/AICR2I/GvLeCq0pc1+e21tH6dn+Hqb1sbg6yapJwvunrFPye6+49bmkaObapDIx4zUE1nZXGfOiEUndk4z9a8u8PeNNe8TK32LTJomgUNKt1GY9gPTkjnPUYzkc12V+Nefwuuq2EB/tBIy8lm4yr4JBUN1BIHBrwnQqSnOdGDa3109UvQujWUFFSmk9tP1Nb+xY4zm1m2g849aDp5RDhULd8cA1zel63qb6NbajqWk3djDOnmFHGXi/3lHI/Wnw+KYrgf6NcLKCOCrZrKpiJUoL2kHG/c9ulGrWvyTUrGnF4ejG/MeQ38JxiqF/4XE6sqquw9Y3+ZT+BqeLW5WwRnPtT5NWmIIKk++Oa8apXo8vuqzXVf5nT/tSbUrNM838WfDdLGFtX02CINEMXcIJIeI/eIHYgc8V5G2vrpGrvLpJDRI37th0I9/WvpDUdVuY7Sd4I/OkEbFI24DHHAz79K+dL+3s7TVXmaBVsryIXMKn+AMMlPwOR+FffcM5vLFqWHrttrZvdrs/6/I/OOJMo+r2xVFKKb1S0Sfdfqf/Z
// @match        https://pokecatch-online.app/*
// @match        https://*.pokecatch-online.app/*
// @match        https://pokecatch-online.pages.dev/*
// @match        https://*.pokecatch-online.pages.dev/*
// @match        https://pokecatch-online.netlify.app/*
// @match        https://*.pokecatch-online.netlify.app/*
// @run-at       document-start
// @inject-into  auto
// @noframes
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      api.github.com
// @connect      fastly.jsdelivr.net
// @connect      cdn.jsdelivr.net
// @connect      raw.githubusercontent.com
// @connect      pokecatch-online.app
// @connect      supabase.co
// ==/UserScript==
(() => {
  // src/core/i18n-zh.js
  var ITEM_ZH = {
    // 精灵球
    "poke-ball": "\u7CBE\u7075\u7403",
    "great-ball": "\u8D85\u7EA7\u7403",
    "ultra-ball": "\u9AD8\u7EA7\u7403",
    "master-ball": "\u5927\u5E08\u7403",
    // 糖果与经验
    "rare-candy": "\u795E\u5947\u7CD6\u679C",
    "mystery-candy": "\u795E\u79D8\u7CD6\u679C",
    "exp-candy-s": "\u7ECF\u9A8C\u7CD6\u679CS",
    "exp-candy-m": "\u7ECF\u9A8C\u7CD6\u679CM",
    "exp-candy-xl": "\u7ECF\u9A8C\u7CD6\u679CXL",
    "exp-candy-big": "\u7279\u5927\u7ECF\u9A8C\u7CD6\u679C",
    // 进化石与进化道具
    "fire-stone": "\u706B\u4E4B\u77F3",
    "water-stone": "\u6C34\u4E4B\u77F3",
    "thunder-stone": "\u96F7\u4E4B\u77F3",
    "leaf-stone": "\u53F6\u4E4B\u77F3",
    "moon-stone": "\u6708\u4E4B\u77F3",
    "sun-stone": "\u65E5\u4E4B\u77F3",
    "shiny-stone": "\u5149\u4E4B\u77F3",
    "dusk-stone": "\u6697\u4E4B\u77F3",
    "dawn-stone": "\u89C9\u9192\u4E4B\u77F3",
    "ice-stone": "\u51B0\u4E4B\u77F3",
    "oval-stone": "\u6D51\u5706\u4E4B\u77F3",
    "link-cable": "\u8FDE\u63A5\u7EBF",
    "soothe-bell": "\u5B89\u629A\u4E4B\u94C3",
    "kings-rock": "\u738B\u8005\u4E4B\u8BC1",
    "metal-coat": "\u91D1\u5C5E\u819C",
    "dragon-scale": "\u9F99\u4E4B\u9CDE\u7247",
    "up-grade": "\u5347\u7EA7\u6570\u636E",
    "prism-scale": "\u7F8E\u4E3D\u9CDE\u7247",
    "deep-sea-tooth": "\u6DF1\u6D77\u4E4B\u7259",
    "deep-sea-scale": "\u6DF1\u6D77\u9CDE\u7247",
    "shed-shell": "\u7F8E\u4E3D\u7A7A\u58F3",
    "protector": "\u62A4\u5177",
    "electirizer": "\u7535\u529B\u589E\u5E45\u5668",
    "magmarizer": "\u7194\u5CA9\u589E\u5E45\u5668",
    "reaper-cloth": "\u7075\u754C\u4E4B\u5E03",
    "razor-claw": "\u9510\u5229\u4E4B\u722A",
    "razor-fang": "\u9510\u5229\u4E4B\u7259",
    "sachet": "\u9999\u888B",
    "whipped-dream": "\u6CE1\u6CAB\u5976\u6CB9",
    // 42 颗 Mega 进化石
    "venusaurite": "\u5999\u86D9\u82B1\u8FDB\u5316\u77F3",
    "charizardite-x": "\u55B7\u706B\u9F99\u8FDB\u5316\u77F3X",
    "charizardite-y": "\u55B7\u706B\u9F99\u8FDB\u5316\u77F3Y",
    "blastoisinite": "\u6C34\u7BAD\u9F9F\u8FDB\u5316\u77F3",
    "beedrillite": "\u5927\u9488\u8702\u8FDB\u5316\u77F3",
    "pidgeotite": "\u5927\u6BD4\u9E1F\u8FDB\u5316\u77F3",
    "alakazite": "\u80E1\u5730\u8FDB\u5316\u77F3",
    "slowbronite": "\u5446\u58F3\u517D\u8FDB\u5316\u77F3",
    "gengarite": "\u803F\u9B3C\u8FDB\u5316\u77F3",
    "kangaskhanite": "\u888B\u517D\u8FDB\u5316\u77F3",
    "pinsirite": "\u51EF\u7F57\u65AF\u8FDB\u5316\u77F3",
    "gyaradosite": "\u66B4\u9CA4\u9F99\u8FDB\u5316\u77F3",
    "aerodactylite": "\u5316\u77F3\u7FFC\u9F99\u8FDB\u5316\u77F3",
    "ampharosite": "\u7535\u9F99\u8FDB\u5316\u77F3",
    "steelixite": "\u5927\u94A2\u86C7\u8FDB\u5316\u77F3",
    "scizorite": "\u5DE8\u94B3\u87B3\u8782\u8FDB\u5316\u77F3",
    "heracronite": "\u8D6B\u62C9\u514B\u7F57\u65AF\u8FDB\u5316\u77F3",
    "houndoominite": "\u9ED1\u9C81\u52A0\u8FDB\u5316\u77F3",
    "tyranitarite": "\u73ED\u57FA\u62C9\u65AF\u8FDB\u5316\u77F3",
    "sceptilite": "\u8725\u8734\u738B\u8FDB\u5316\u77F3",
    "blazikenite": "\u706B\u7130\u9E21\u8FDB\u5316\u77F3",
    "swampertite": "\u5DE8\u6CBC\u602A\u8FDB\u5316\u77F3",
    "gardevoirite": "\u6C99\u5948\u6735\u8FDB\u5316\u77F3",
    "sablenite": "\u52FE\u9B42\u773C\u8FDB\u5316\u77F3",
    "mawilite": "\u5927\u5634\u5A03\u8FDB\u5316\u77F3",
    "aggronite": "\u6CE2\u58EB\u53EF\u591A\u62C9\u8FDB\u5316\u77F3",
    "medichamite": "\u6070\u96F7\u59C6\u8FDB\u5316\u77F3",
    "manectite": "\u96F7\u7535\u517D\u8FDB\u5316\u77F3",
    "sharpedonite": "\u5DE8\u7259\u9CA8\u8FDB\u5316\u77F3",
    "cameruptite": "\u55B7\u706B\u9A7C\u8FDB\u5316\u77F3",
    "altarianite": "\u4E03\u5915\u9752\u9E1F\u8FDB\u5316\u77F3",
    "banettite": "\u8BC5\u5492\u5A03\u5A03\u8FDB\u5316\u77F3",
    "absolite": "\u963F\u52C3\u68AD\u9C81\u8FDB\u5316\u77F3",
    "glalitite": "\u51B0\u9B3C\u62A4\u8FDB\u5316\u77F3",
    "salamencite": "\u66B4\u98DE\u9F99\u8FDB\u5316\u77F3",
    "metagrossite": "\u5DE8\u91D1\u602A\u8FDB\u5316\u77F3",
    "lopunnite": "\u957F\u8033\u5154\u8FDB\u5316\u77F3",
    "garchompite": "\u70C8\u54AC\u9646\u9CA8\u8FDB\u5316\u77F3",
    "lucarionite": "\u8DEF\u5361\u5229\u6B27\u8FDB\u5316\u77F3",
    "abomasite": "\u66B4\u96EA\u738B\u8FDB\u5316\u77F3",
    "galladite": "\u827E\u8DEF\u96F7\u6735\u8FDB\u5316\u77F3",
    "audinite": "\u5DEE\u4E0D\u591A\u5A03\u5A03\u8FDB\u5316\u77F3",
    // 培育屋与冒险树果
    "berry-oran": "\u6A59\u6A59\u679C",
    "berry-pecha": "\u6843\u6843\u679C",
    "berry-sitrus": "\u6587\u67DA\u679C",
    "razz-berry": "\u8513\u8393\u679C",
    "golden-razz-berry": "\u91D1\u8272\u8513\u8393\u679C",
    "cheri-berry": "\u6A31\u5B50\u679C",
    "bluk-berry": "\u58A8\u8393\u679C",
    "nanab-berry": "\u8549\u9999\u679C",
    "enigma-berry": "\u8C1C\u829D\u679C",
    "pinap-berry": "\u51F0\u68A8\u679C",
    "lansat-berry": "\u5170\u8428\u679C",
    "starf-berry": "\u661F\u6843\u679C",
    "rowap-berry": "\u5609\u73CD\u679C",
    "pomeg-berry": "\u69B4\u77F3\u679C",
    "belue-berry": "\u975B\u8393\u679C",
    // 货币、碎片与化石
    "event-shard": "\u6D3B\u52A8\u788E\u7247",
    "coin": "\u6E38\u620F\u4EE3\u5E01",
    "dome-fossil": "\u7532\u58F3\u5316\u77F3",
    "helix-fossil": "\u8D1D\u58F3\u5316\u77F3",
    "old-amber": "\u79D8\u5BC6\u7425\u73C0",
    "silph-scope": "\u897F\u5C14\u4F5B\u89C2\u6D4B\u955C",
    "root-fossil": "\u6839\u72B6\u5316\u77F3",
    "claw-fossil": "\u722A\u5B50\u5316\u77F3",
    "skull-fossil": "\u5934\u76D6\u5316\u77F3",
    "armor-fossil": "\u76FE\u7532\u5316\u77F3",
    "cover-fossil": "\u80CC\u76D6\u5316\u77F3",
    "plume-fossil": "\u7FBD\u6BDB\u5316\u77F3",
    "jaw-fossil": "\u989A\u4E4B\u5316\u77F3",
    "sail-fossil": "\u9CCD\u4E4B\u5316\u77F3",
    // 形态与传说道具
    "adamant-orb": "\u91D1\u521A\u5B9D\u73E0",
    "lustrous-orb": "\u767D\u7389\u5B9D\u73E0",
    "griseous-orb": "\u767D\u91D1\u5B9D\u73E0",
    "gracidea": "\u845B\u62C9\u897F\u8482\u4E9A\u82B1",
    "light-stone": "\u5149\u660E\u77F3",
    "dark-stone": "\u9ED1\u6697\u77F3",
    "dna-splicers": "\u57FA\u56E0\u4E4B\u6954",
    "reveal-glass": "\u73B0\u5F62\u955C",
    "douse-drive": "\u6C34\u6D41\u5361\u5E26",
    "shock-drive": "\u95EA\u7535\u5361\u5E26",
    "burn-drive": "\u706B\u7130\u5361\u5E26",
    "chill-drive": "\u51B0\u51BB\u5361\u5E26",
    "axew-fang": "\u7259\u7259\u4E4B\u7259",
    "soul": "\u5FC3\u4E4B\u6C34\u6EF4",
    "zygarde-cell": "\u57FA\u683C\u5C14\u5FB7\u7EC6\u80DE",
    "prison-bottle": "\u60E9\u6212\u4E4B\u58F6",
    "rotom-oven": "\u5FAE\u6CE2\u7089",
    "rotom-washer": "\u6D17\u8863\u673A",
    "rotom-fridge": "\u7535\u51B0\u7BB1",
    "rotom-fan": "\u7535\u98CE\u6247",
    "rotom-mower": "\u5272\u8349\u673A",
    "point-card": "\u70B9\u6570\u5361",
    "auroraticket": "\u6781\u5149\u8239\u7968",
    "nature-capsule": "\u6027\u683C\u80F6\u56CA",
    // 口味方块
    "taste-spicy": "\u8FA3\u5473\u65B9\u5757",
    "taste-sour": "\u9178\u5473\u65B9\u5757",
    "taste-dry": "\u6DA9\u5473\u65B9\u5757",
    "taste-bitter": "\u82E6\u5473\u65B9\u5757",
    "taste-sweet": "\u751C\u5473\u65B9\u5757"
  };
  var TYPE_ZH = {
    normal: "\u4E00\u822C",
    fire: "\u706B",
    water: "\u6C34",
    electric: "\u7535",
    grass: "\u8349",
    ice: "\u51B0",
    fighting: "\u683C\u6597",
    poison: "\u6BD2",
    ground: "\u5730\u9762",
    flying: "\u98DE\u884C",
    psychic: "\u8D85\u80FD",
    bug: "\u866B",
    rock: "\u5CA9\u77F3",
    ghost: "\u5E7D\u7075",
    dragon: "\u9F99",
    dark: "\u6076",
    steel: "\u94A2",
    fairy: "\u5996\u7CBE"
  };
  var THEME_ZH = {
    flooded: "\u6C34\u6DF9",
    volcanic: "\u706B\u5C71",
    crystal: "\u6C34\u6676",
    dark: "\u5E7D\u6697",
    ancient: "\u8FDC\u53E4",
    galleries: "\u5751\u9053",
    lush: "\u7E41\u8302",
    industrial: "\u5DE5\u4E1A",
    frozen: "\u51B0\u5C01",
    ossuary: "\u9AB8\u9AA8",
    hideout: "\u5DE2\u7A74",
    meteor: "\u9668\u77F3"
  };
  var THEME_ICON = {
    flooded: "\u{1F30A}",
    volcanic: "\u{1F30B}",
    crystal: "\u{1F48E}",
    dark: "\u{1F311}",
    ancient: "\u{1F3DB}\uFE0F",
    galleries: "\u26CF\uFE0F",
    lush: "\u{1F33F}",
    industrial: "\u26A1",
    frozen: "\u2744\uFE0F",
    ossuary: "\u{1F9B4}",
    hideout: "\u{1F94A}",
    meteor: "\u2604\uFE0F"
  };
  var WEATHER_ZH = {
    rain: "\u4E0B\u96E8",
    storm: "\u66B4\u98CE\u96E8",
    sun: "\u5927\u6674\u5929",
    snow: "\u4E0B\u96EA",
    blizzard: "\u66B4\u98CE\u96EA",
    sand: "\u6C99\u66B4",
    sandstorm: "\u6C99\u66B4",
    fog: "\u6D53\u96FE",
    wind: "\u5F3A\u98CE",
    gale: "\u70C8\u98CE",
    psyche: "\u8D85\u80FD\u573A",
    breeze: "\u5FAE\u98CE",
    clear: "\u6674\u6717",
    day: "\u767D\u5929",
    night: "\u591C\u665A",
    morning: "\u6E05\u6668",
    evening: "\u508D\u665A"
  };
  var GEODE_ZH = ["\u666E\u901A", "\u5C11\u89C1", "\u7A00\u6709", "\u4F20\u8BF4", "\u81F3\u5C0A"];
  var REGION_ZH = {
    kanto: "\u5173\u90FD",
    johto: "\u57CE\u90FD",
    hoenn: "\u4E30\u7F18",
    sinnoh: "\u795E\u5965",
    unova: "\u5408\u4F17",
    kalos: "\u5361\u6D1B\u65AF"
  };
  var PLACE_CN = {
    "For\xEAt de Jade": "\u5E38\u78D0\u68EE\u6797",
    "Mont S\xE9l\xE9nite": "\u6708\u89C1\u5C71",
    "Grotte": "\u9ED1\u6697\u6D1E\u7A74",
    "Tour Pok\xE9mon": "\u5B9D\u53EF\u68A6\u5854",
    "Parc Safari": "\u72E9\u730E\u5730\u5E26",
    "\xCEles \xC9cume": "\u53CC\u5B50\u5C9B",
    "Centrale": "\u65E0\u4EBA\u53D1\u7535\u5382",
    "Route Victoire": "\u51A0\u519B\u4E4B\u8DEF",
    "Caverne Azur\xE9e": "\u534E\u84DD\u6D1E\u7A9F",
    "Parc Naturel": "\u81EA\u7136\u516C\u56ED",
    "Bois aux Ch\xEAnes": "\u6850\u6811\u6797",
    "Tour Cendr\xE9e": "\u70E7\u7126\u5854",
    "Tour Carillon": "\u94C3\u94DB\u5854",
    "Lac Col\xE8re": "\u6124\u6012\u4E4B\u6E56",
    "Route de Glace": "\u51B0\u96EA\u5C0F\u5F84",
    "Antre du Dragon": "\u9F99\u7A74",
    "Mont Argent\xE9": "\u767D\u94F6\u5C71",
    "Mont Creuset": "\u64C2\u94B5\u5C71",
    "Caves Jumelles": "\u4E92\u8FDE\u6D1E",
    "Tourb'\xCEles": "\u6F29\u6DA1\u5217\u5C9B",
    "Ruines d'Alpha": "\u963F\u9732\u798F\u9057\u8FF9",
    "Bois Cl\xE9menti": "\u6A59\u534E\u68EE\u6797",
    "Grotte Granite": "\u77F3\u4E4B\u6D1E\u7A9F",
    "Sentier Sinueux": "\u70ED\u7130\u5C0F\u5F84",
    "Mont Chimn\xE9e": "\u70DF\u56F1\u5C71",
    "Site M\xE9t\xE9ore": "\u6D41\u661F\u7011\u5E03",
    "Mont M\xE9moria": "\u9001\u795E\u5C71",
    "Sommet du Mont M\xE9moria": "\u9001\u795E\u5C71\u5C71\u9876",
    "Tour Ma\xEEtrise": "\u7CBE\u7EC3\u4E4B\u5854",
    "Pont P\xE9pite": "\u91D1\u7403\u5927\u6865",
    "Square Paisible": "\u4E92\u52A8\u5E7F\u573A",
    "Pr\xE9 de Floraville": "\u82B1\u82D1\u82B1\u7530",
    "Phare d'Oliville": "\u6D45\u8471\u706F\u5854",
    "Badge V\xE9g\xE9tal": "\u690D\u7269\u5FBD\u7AE0",
    "Grotte Tr\xE9fonds": "\u6D45\u6EE9\u6D1E\u7A74",
    "Pilier C\xE9leste": "\u5929\u7A7A\u4E4B\u67F1",
    "Grotte Origine": "\u89C9\u9192\u7960\u5802",
    "New Lavandia": "\u65B0\u7D2B\u5807",
    "D\xE9sert": "\u6C99\u6F20",
    "For\xEAt Vestigion": "\u767E\u4EE3\u68EE\u6797",
    "Mont Couronn\xE9": "\u5929\u51A0\u5C71",
    "\xCEle de Fer": "\u94A2\u94C1\u5C9B",
    "Vieux Ch\xE2teau": "\u68EE\u4E4B\u6D0B\u9986",
    "Grand Marais": "\u5927\u6E7F\u5730",
    "Temple Frimapic": "\u96EA\u5CF0\u795E\u6BBF",
    "Grotte Retour": "\u5F52\u9014\u6D1E\u7A9F",
    "Colonnes Lances": "\u67AA\u4E4B\u67F1",
    "Lac V\xE9rit\xE9": "\u5FC3\u9F50\u6E56",
    "Lac Courage": "\u7ACB\u5FD7\u6E56",
    "Lac Savoir": "\u777F\u667A\u6E56",
    "Mont Abrupt": "\u4E25\u9177\u5C71",
    "For\xEAt d'Empoigne": "\u77E2\u8F66\u68EE\u6797",
    "D\xE9sert D\xE9lassant": "\u8352\u91CE\u540D\u80DC\u533A",
    "Grotte \xC9lectrolithe": "\u7535\u77F3\u6D1E\u7A74",
    "Grotte Parsemille": "\u5439\u5BC4\u6D1E\u7A74",
    "Tour Dragospire": "\u9F99\u87BA\u65CB\u4E4B\u5854",
    "Mont For\xE9": "\u7F57\u65AF\u5C71",
    "Grotte Cyclop\xE9enne": "\u5DE8\u4EBA\u6D1E\u7A9F",
    "For\xEAt de Neuvartault": "\u767D\u6A80\u68EE\u6797",
    "Grotte Miroitante": "\u6620\u7167\u6D1E\u7A9F",
    "Caverne Gel\xE9e": "\u51B0\u971C\u6D1E\u7A9F",
    "Route Victoire (Kalos)": "\u5361\u6D1B\u65AF\u51A0\u519B\u4E4B\u8DEF",
    "Village Pok\xE9mon": "\u5B9D\u53EF\u68A6\u6751",
    "Grotte Coda": "\u7EC8\u7ED3\u6D1E\u7A9F",
    "Apr\xE8s la Ligue": "\u8054\u76DF\u4E4B\u540E",
    "Ligue Pok\xE9mon": "\u5B9D\u53EF\u68A6\u8054\u76DF",
    "Salle du Ma\xEEtre": "\u51A0\u519B\u6BBF\u5802",
    "Badge Roche": "\u5CA9\u77F3\u5FBD\u7AE0",
    "Badge Cascade": "\u84DD\u8272\u5FBD\u7AE0",
    "Badge Foudre": "\u6A59\u8272\u5FBD\u7AE0",
    "Badge Prisme": "\u5F69\u8679\u5FBD\u7AE0",
    "Badge \xC2me": "\u7C89\u7EA2\u5FBD\u7AE0",
    "Badge Marais": "\u91D1\u8272\u5FBD\u7AE0",
    "Badge Volcan": "\u6DF1\u7EA2\u5FBD\u7AE0",
    "Badge Terre": "\u7EFF\u8272\u5FBD\u7AE0",
    "Badge Dynamo": "\u7535\u529B\u5FBD\u7AE0",
    "Badge Plume": "\u7FBD\u6BDB\u5FBD\u7AE0",
    "Badge Gla\xE7on": "\u51B0\u6CB3\u5FBD\u7AE0",
    "Badge Esprit": "\u5FC3\u7075\u5FBD\u7AE0",
    "Badge Pluie": "\u96E8\u6EF4\u5FBD\u7AE0",
    "Badge Balance": "\u5929\u79E4\u5FBD\u7AE0",
    "Badge Chaleur": "\u70C8\u7130\u5FBD\u7AE0",
    "Badge Poing": "\u62F3\u51FB\u5FBD\u7AE0",
    "Badge Pierre": "\u5CA9\u77F3\u5FBD\u7AE0",
    "Badge Z\xE9phyr": "\u98DE\u7FFC\u5FBD\u7AE0",
    "Badge Essaim": "\u6606\u866B\u5FBD\u7AE0",
    "Badge Plaine": "\u6807\u51C6\u5FBD\u7AE0",
    "Badge Brume": "\u9B45\u5F71\u5FBD\u7AE0",
    "Badge Choc": "\u6253\u51FB\u5FBD\u7AE0",
    "Badge Min\xE9ral": "\u94A2\u94C1\u5FBD\u7AE0",
    "Badge Glacier": "\u51B0\u51BB\u5FBD\u7AE0",
    "Badge Lever": "\u5347\u9F99\u5FBD\u7AE0",
    "Badge Charbon": "\u77F3\u70AD\u5FBD\u7AE0",
    "Badge For\xEAt": "\u68EE\u6797\u5FBD\u7AE0",
    "Badge Pav\xE9": "\u94FA\u77F3\u5FBD\u7AE0",
    "Badge Palustre": "\u6CBC\u6CFD\u5FBD\u7AE0",
    "Badge Fant\xF4me": "\u9057\u8FF9\u5FBD\u7AE0",
    "Badge Mine": "\u77FF\u5C71\u5FBD\u7AE0",
    "Badge Phare": "\u706F\u5854\u5FBD\u7AE0"
  };
  var runtimeItems = /* @__PURE__ */ Object.create(null);
  var runtimeMons = /* @__PURE__ */ Object.create(null);
  var runtimeMoves = /* @__PURE__ */ Object.create(null);
  var runtimePlaces = /* @__PURE__ */ Object.create(null);
  var runtimeUi = /* @__PURE__ */ Object.create(null);
  function mergeRuntimeZhPack(pack) {
    if (!pack || typeof pack !== "object") return;
    const pickLabel = (val) => {
      if (Array.isArray(val)) return val[0] ? String(val[0]) : "";
      if (val && typeof val === "object") return val.name ? String(val.name) : val[0] ? String(val[0]) : "";
      return val ? String(val) : "";
    };
    const copyInto = (src, dst) => {
      if (!src || typeof src !== "object") return;
      for (const k of Object.keys(src)) {
        const txt = pickLabel(src[k]);
        if (txt) dst[k] = txt;
      }
    };
    copyInto(pack.items || pack.ITEM_NAMES, runtimeItems);
    copyInto(pack.mons || pack.pokemon || pack.POKEDEX, runtimeMons);
    copyInto(pack.moves || pack.MOVES, runtimeMoves);
    copyInto(pack.places || pack.locations || pack.PLACES, runtimePlaces);
    copyInto(pack.ui || pack.strings || pack.t, runtimeUi);
  }
  function regionName(key) {
    return REGION_ZH[String(key || "").toLowerCase()] || String(key || "");
  }
  function translatePlaceFragment(T, text, ch = null) {
    if (!text) return "";
    const clean = String(text).replace(/^[a-z]+:/i, "").trim();
    if (!clean) return "";
    if (/[\u4e00-\u9fff]/.test(clean)) return clean;
    if (runtimePlaces[clean] && /[\u4e00-\u9fff]/.test(runtimePlaces[clean])) return runtimePlaces[clean];
    if (runtimeUi[clean] && /[\u4e00-\u9fff]/.test(runtimeUi[clean])) return runtimeUi[clean];
    try {
      if (T && T.I18n && typeof T.I18n.t === "function") {
        const tr = T.I18n.t(clean);
        if (tr && /[\u4e00-\u9fff]/.test(String(tr))) return String(tr);
      }
    } catch {
    }
    try {
      if (T && T.STORY && typeof T.STORY.placeName === "function") {
        const n = T.STORY.placeName(ch != null ? { name: clean, ch: Number(ch) } : { name: clean });
        if (n && /[\u4e00-\u9fff]/.test(String(n))) return String(n);
      }
    } catch {
    }
    if (PLACE_CN[clean]) return PLACE_CN[clean];
    const rm = /^Routes?\s+([\d\-–\/\s]+)$/i.exec(clean);
    if (rm) return `${rm[1].replace(/\s+/g, "")}\u53F7\u9053\u8DEF`;
    const chenal = /^Chenal\s+([\d\-–\/\s]+)$/i.exec(clean);
    if (chenal) return `${chenal[1].replace(/\s+/g, "")}\u53F7\u6C34\u9053`;
    const salle = /^Salle\s+(\d+)$/i.exec(clean);
    if (salle) return `\u56DB\u5929\u738B\u5BA4 ${salle[1]}`;
    if (clean.includes("\xB7") || clean.includes("\u2014")) {
      return clean.split(/\s*[·—]\s*/).map((part) => translatePlaceFragment(T, part, ch)).join(" \xB7 ");
    }
    return clean;
  }
  function chapterName(T, ch) {
    const ST = T && T.STORY;
    const idx = Number(ch) || 0;
    const chObj = ST && ST.CHAPTERS && ST.CHAPTERS[idx];
    const reg = ST && typeof ST.regionOf === "function" ? ST.regionOf(idx) : null;
    const regZh = reg ? regionName(reg.key) : "";
    const raw = chObj?.name || "";
    const tr = raw ? translatePlaceFragment(T, raw, idx) : `\u7B2C ${idx + 1} \u7AE0`;
    return regZh ? `${regZh} \xB7 ${tr}` : tr;
  }
  function itemName(T, key) {
    if (!key) return "";
    const k = String(key);
    if (runtimeItems[k] && /[\u4e00-\u9fff]/.test(runtimeItems[k])) return runtimeItems[k];
    if (T && T.ITEM_NAMES && T.ITEM_NAMES[k] && /[\u4e00-\u9fff]/.test(String(T.ITEM_NAMES[k]))) {
      return String(T.ITEM_NAMES[k]);
    }
    if (ITEM_ZH[k]) return ITEM_ZH[k];
    if (k.includes(":")) {
      const [tp, tierStr] = k.split(":");
      const tn = TYPE_ZH[tp] || tp;
      const ti = Number(tierStr);
      if (Number.isInteger(ti) && ti >= 0 && ti < GEODE_ZH.length) return `${GEODE_ZH[ti]}\xB7${tn}\u6676\u77F3`;
    }
    if (k.startsWith("plate-")) {
      const tp = k.slice(6);
      return `${TYPE_ZH[tp] || tp}\u77F3\u677F`;
    }
    if (T && T.ITEM_NAMES && T.ITEM_NAMES[k]) return String(T.ITEM_NAMES[k]);
    return k;
  }
  var FORM_EXACT_ZH = {
    "Kyurem Noir": "\u6697\u9ED1\u914B\u96F7\u59C6",
    "Kyurem Blanc": "\u7130\u767D\u914B\u96F7\u59C6",
    "Hoopa D\xE9cha\xEEn\xE9": "\u89E3\u653E\u80E1\u5E15",
    "Primo-Groudon": "\u539F\u59CB\u56FA\u62C9\u591A",
    "Primo-Kyogre": "\u539F\u59CB\u76D6\u6B27\u5361"
  };
  var FORM_LABEL_ZH = {
    "Forme Originelle": "\u8D77\u6E90\u5F62\u6001",
    "Forme C\xE9leste": "\u5929\u7A7A\u5F62\u6001",
    "Forme Tot\xE9mique": "\u7075\u517D\u5F62\u6001",
    "Forme Danse": "\u821E\u6B65\u5F62\u6001",
    "Forme Attaque": "\u653B\u51FB\u5F62\u6001",
    "Forme D\xE9fense": "\u9632\u5FA1\u5F62\u6001",
    "Forme Vitesse": "\u901F\u5EA6\u5F62\u6001",
    "Forme Assaut": "\u5251\u5F62\u6001",
    "Mode Transe": "\u8FBE\u6469\u6A21\u5F0F",
    "Forme Solaire": "\u592A\u9633\u5F62\u6001",
    "Forme Eau de Pluie": "\u96E8\u6C34\u5F62\u6001",
    "Forme Blizzard": "\u96EA\u4E91\u5F62\u6001",
    "Cape Sable": "\u7802\u571F\u84D1\u8863",
    "Cape D\xE9chet": "\u5783\u573E\u84D1\u8863",
    "Mer Orient": "\u4E1C\u6D77",
    "Temps Ensoleill\xE9": "\u6674\u5929\u5F62\u6001",
    "Femelle": "\u96CC\u6027",
    "Troiz\xE9pi": "\u523A\u523A\u8033",
    "Motif Bleu": "\u84DD\u6761\u7EB9"
  };
  function localizeMonFormText(raw) {
    let s = String(raw || "").trim();
    if (!s) return s;
    if (FORM_EXACT_ZH[s]) return FORM_EXACT_ZH[s];
    s = s.replace(/^M[eé]ga[\s-]+/i, "\u8D85\u7EA7").replace(/^Primo[\s-]+/i, "\u539F\u59CB");
    for (const [fr, zh] of Object.entries(FORM_LABEL_ZH)) {
      if (s.includes(fr)) s = s.replace(fr, zh);
    }
    return s;
  }
  function monName(T, id) {
    const sid = String(id);
    if (runtimeMons[sid]) return localizeMonFormText(runtimeMons[sid]);
    const d = T && T.Game && T.Game.DEX && T.Game.DEX[id];
    const rawName = d && d.name ? String(d.name) : "";
    if (rawName && FORM_EXACT_ZH[rawName]) return FORM_EXACT_ZH[rawName];
    try {
      const base = T?.FORMS?.baseOf?.(Number(id));
      if (base && Number(base) !== Number(id) && runtimeMons[String(base)]) {
        const fMeta = (T.FORMS.LIST || []).find((x) => Number(x.id) === Number(id));
        const baseZh = runtimeMons[String(base)];
        if (fMeta?.form) {
          if (FORM_EXACT_ZH[fMeta.form]) return FORM_EXACT_ZH[fMeta.form];
          if (fMeta.form === "M\xE9ga") return `\u8D85\u7EA7${baseZh}`;
          if (fMeta.form === "M\xE9ga X") return `\u8D85\u7EA7${baseZh}X`;
          if (fMeta.form === "M\xE9ga Y") return `\u8D85\u7EA7${baseZh}Y`;
          if (fMeta.form === "Primo") return `\u539F\u59CB${baseZh}`;
          const fZh = FORM_LABEL_ZH[fMeta.form] || localizeMonFormText(fMeta.form);
          return `${baseZh}\uFF08${fZh}\uFF09`;
        }
      }
    } catch {
    }
    if (rawName) return localizeMonFormText(rawName);
    return `#${id}`;
  }
  function moveName(T, id) {
    const sid = String(id);
    if (runtimeMoves[sid]) return runtimeMoves[sid];
    const m = T && T.MOVES && T.MOVES[id];
    if (m && m.name) return String(m.name);
    return sid;
  }
  function typeName(tp) {
    return TYPE_ZH[tp] || String(tp || "");
  }
  function themeName(key) {
    return THEME_ZH[key] || String(key || "");
  }
  function weatherName(key) {
    return WEATHER_ZH[key] || String(key || "");
  }
  function placeName(T, raw, ch = null) {
    if (!raw) return "";
    const s = String(raw);
    const regM = /^([a-z]+):/i.exec(s);
    const translated = translatePlaceFragment(T, s, ch);
    if (regM) {
      const regZh = regionName(regM[1]);
      if (regZh && !translated.startsWith(regZh)) return `${regZh}\xB7${translated}`;
    }
    return translated;
  }

  // src/core/store.js
  var STORE_PREFIX = "paoye_v3_";
  var LEGACY_KEYS = {
    candyAt: "paoye-candy-at-v1",
    gistToken: "paoye-gist-token",
    gistId: "paoye-gist-id",
    dailyLedger: "paoye-daily-ledger-v1"
  };
  var DEFAULT_SETTINGS = {
    theme: "auto",
    // 'auto' | 'light' | 'dark'
    showHomeCover: true,
    // 首次展开显示大水箭龟漫画主屏
    onHome: true,
    // 记忆关闭前是否停留在主屏（进入任意功能页后置 false，关闭再打开直接回上次页面）
    group: "monitor",
    // 'monitor' | 'explore' | 'combat' | 'growth'
    tab: "daily",
    open: false,
    fabX: null,
    fabY: null,
    panelX: null,
    panelY: null,
    candyAt: 5,
    // 3 (急冲) | 5 (推荐) | 8 (省糖) 或自定义
    megaAlert: true,
    towerRuns: 1,
    raidMode: "elite",
    // 'elite' | 'league'
    raidFilter: "all",
    leagueFilter: "all",
    raidTypeFilter: "all",
    megaForecast2h: true,
    megaOnlyMissing: true,
    mpIncludeLend: true,
    gistToken: "",
    gistId: "",
    lastSyncAt: 0,
    syncMsg: ""
  };
  var listeners = /* @__PURE__ */ new Map();
  function onEvent(type, fn) {
    if (!listeners.has(type)) listeners.set(type, /* @__PURE__ */ new Set());
    listeners.get(type).add(fn);
    return () => listeners.get(type)?.delete(fn);
  }
  function emitEvent(type, detail) {
    const set = listeners.get(type);
    if (!set) return;
    for (const fn of set) {
      try {
        fn(detail);
      } catch {
      }
    }
  }
  function readLS(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }
  function writeLS(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
    }
  }
  function loadSettings() {
    const saved = readLS(STORE_PREFIX + "settings", {}) || {};
    const merged = Object.assign({}, DEFAULT_SETTINGS, saved);
    if (typeof saved.megaAlert !== "boolean" && typeof saved.giftAlert === "boolean") {
      merged.megaAlert = saved.giftAlert;
    }
    delete merged.giftAlert;
    try {
      if (!saved.gistToken) {
        const lt = localStorage.getItem(LEGACY_KEYS.gistToken);
        if (lt) merged.gistToken = lt;
      }
      if (!saved.gistId) {
        const li = localStorage.getItem(LEGACY_KEYS.gistId);
        if (li) merged.gistId = li;
      }
      const lc = Number(localStorage.getItem(LEGACY_KEYS.candyAt));
      if (!saved.candyAt && Number.isFinite(lc) && lc >= 1 && lc <= 20) merged.candyAt = lc;
    } catch {
    }
    return merged;
  }
  var settings = loadSettings();
  function updateSettings(patch) {
    Object.assign(settings, patch);
    writeLS(STORE_PREFIX + "settings", settings);
    try {
      if ("candyAt" in patch) localStorage.setItem(LEGACY_KEYS.candyAt, String(settings.candyAt));
      if ("gistToken" in patch) localStorage.setItem(LEGACY_KEYS.gistToken, settings.gistToken || "");
      if ("gistId" in patch) localStorage.setItem(LEGACY_KEYS.gistId, settings.gistId || "");
    } catch {
    }
    emitEvent("settings", patch);
  }
  function readLedger(dayKey) {
    const all = readLS(STORE_PREFIX + "ledger", null) || readLS(LEGACY_KEYS.dailyLedger, null) || {};
    if (all && all.day === dayKey) return all;
    return {
      day: dayKey,
      money: 0,
      xp: 0,
      shards: 0,
      mineCollects: 0,
      items: {},
      baseMoney: null,
      baseShards: null,
      baseItems: null,
      updatedAt: Date.now()
    };
  }
  function writeLedger(ledger) {
    writeLS(STORE_PREFIX + "ledger", ledger);
  }
  function readCache(key, fallback = null) {
    return readLS(STORE_PREFIX + "cache_" + key, fallback);
  }
  function writeCache(key, value) {
    writeLS(STORE_PREFIX + "cache_" + key, value);
  }

  // src/core/dom-selectors.js
  var OFFICIAL_DOM = {
    // 顶部导航与屏幕切换
    screenTab: (name) => `#tabs [data-screen="${name}"]`,
    screenEl: (name) => `#screen-${name}`,
    offlineModalClose: ".oc-modal .oc-ok, .oc-modal [data-oc-ok], .oc-modal button",
    offlineModal: ".oc-modal",
    // 地下探险（Underground）
    ugRoot: "#ug-root",
    ugExpTab: '[data-ug-tab="exp"]',
    ugBay: (bay) => `.ug-bay[data-bay="${bay}"]`,
    ugFromSelect: (bay) => `select[data-ug-from="${bay}"]`,
    ugSlotBtn: (bay) => `.ug-bay[data-bay="${bay}"] [data-ug-slot^="${bay}."]`,
    // 通用选宠弹窗（#evt-pick）
    evtPickOpen: "#evt-pick.open",
    evtPickClose: "#evt-pick .btn-close, #evt-pick [data-close], #evt-pick .x",
    evtPickPcTab: "#evt-pc",
    evtPickLendTab: "#evt-lend",
    evtPickSearch: '#evt-pick input[type="search"], #evt-pick input[data-q], #evt-pick .q',
    evtPickCellValid: ".evt-cell:not(.evt-lock):not(.ug-out):not(.muted)",
    evtPickSlotFilled: "#evt-pick .evt-slot.filled, #evt-pick .evt-slot[data-u]",
    // 超级团战（Mega Raid）
    megaDrawer: '[data-raid-drawer="mega"]',
    megaTeamBtn: "[data-mr-team]",
    megaGoBtn: "[data-mr-go]:not([disabled])",
    // 地图 / 传说区 / 地区联盟
    mapScreen: "#screen-map",
    mapRegionBtn: (reg) => `.rg[data-rg="${reg}"]`,
    mapChapterRow: (ch) => `.mp-row[data-ch="${ch}"]`,
    mapZoneRow: (zoneId) => `.mp-row[data-ch="Z${zoneId}"]`,
    mapLeagueRow: '.mp-row[data-ch="L"]',
    mapGoBtn: "#screen-map .mp-act .mp-go:not([disabled]), .mp-act .mp-go:not([disabled])",
    // 传说区详情与编队（必须先保活 data-lz-view="zone"，绝不误点普通阶）
    lzViewZone: '[data-lz-view="zone"]',
    lzTeamChroma: (zoneId) => `button[data-lz-team="${zoneId}"][data-lz-chroma="1"]`,
    lzTeamTier: (zoneId, tier) => `button[data-lz-team="${zoneId}"][data-lz-tier="${tier}"]`,
    // 地区联盟精英模式与编队（必须先切 data-lg-view="elite"，严禁误点领奖按钮 data-lg-pick！）
    lgViewElite: '[data-lg-view="elite"]',
    lgTeamBtn: (reg) => `button[data-lg-team="${reg}"], [data-lg-team]`,
    lgGoBtn: ".mp-go[data-league]:not([disabled]), #screen-map .mp-act .mp-go:not([disabled])",
    // 商店出售
    shopSec: '[data-sh-sec="shop"]',
    shopSellMode: '[data-sh-mode="sell"]',
    shopSellItem: (id) => `#shop-grid .sh-item.sh-sell[data-id="${id}"]`,
    // 标题页离线预报锚点
    titleFx: ".title-fx",
    titleGo: ".ti-go"
  };

  // src/core/roster.js
  function isMegaMon(T, mon) {
    if (!mon) return false;
    try {
      if (T?.Mega && typeof T.Mega.isMega === "function") return !!T.Mega.isMega(mon.id);
    } catch {
    }
    return !!T?.POKEDEX?.[mon.id]?.mega;
  }
  function beingKeyOf(T, mon) {
    if (!mon) return "";
    try {
      if (T?.Game && typeof T.Game.beingOf === "function") return String(T.Game.beingOf(mon));
    } catch {
    }
    return String(mon.id || "");
  }
  function speciesKeyOf(T, mon) {
    if (!mon) return "";
    try {
      if (T?.Game && typeof T.Game.speciesOf === "function") return String(T.Game.speciesOf(mon));
    } catch {
    }
    try {
      if (T?.FORMS && typeof T.FORMS.baseOf === "function") return String(T.FORMS.baseOf(mon.id) || mon.id);
    } catch {
    }
    return String(mon.id || "");
  }
  function isMonPairConflict(T, a, b, opts) {
    if (!a || !b) return false;
    if (a.uid && b.uid && String(a.uid) === String(b.uid)) return true;
    const G = T?.Game;
    if (G) {
      const bySpecies = !!(opts && opts.uniqueBySpecies);
      try {
        if (bySpecies && typeof G.speciesOf === "function") {
          if (G.speciesOf(a) === G.speciesOf(b)) return true;
        } else if (typeof G.beingOf === "function") {
          if (G.beingOf(a) === G.beingOf(b)) return true;
        }
      } catch {
      }
      try {
        if (typeof G.teamApart === "function" && G.teamApart(a, b)) return true;
      } catch {
      }
    } else if (String(a.id) === String(b.id)) {
      return true;
    }
    return false;
  }
  function isTeamLegalApart(T, team, { maxMega = 1, maxLent = 1, maxLegend = null, friendUseCount = null, maxPerFriend = 3 } = {}) {
    if (!Array.isArray(team) || !team.length) return false;
    let megaCount = 0;
    let lentCount = 0;
    let legendCount = 0;
    const localFriendDelta = /* @__PURE__ */ new Map();
    for (let i = 0; i < team.length; i++) {
      const m = team[i];
      if (!m || !m.id) return false;
      if (isMegaMon(T, m)) {
        megaCount++;
        if (maxMega != null && megaCount > maxMega) return false;
      }
      if (maxLegend != null && T?.Game?.isLegend?.(m.id)) {
        legendCount++;
        if (legendCount > maxLegend) return false;
      }
      if (m.lent) {
        lentCount++;
        if (maxLent != null && lentCount > maxLent) return false;
        const fid = String(m.lent.from || "");
        if (fid && friendUseCount) {
          const used = (friendUseCount.get(fid) || 0) + (localFriendDelta.get(fid) || 0);
          if (used >= maxPerFriend) return false;
          localFriendDelta.set(fid, (localFriendDelta.get(fid) || 0) + 1);
        }
      }
      for (let j = i + 1; j < team.length; j++) {
        if (isMonPairConflict(T, m, team[j])) return false;
      }
    }
    return true;
  }
  function getUndergroundOccupancy(T) {
    const runningSlots = [];
    const claimableSlots = [];
    const occupiedBays = /* @__PURE__ */ new Set();
    const occupiedUids = /* @__PURE__ */ new Set();
    const runningUids = /* @__PURE__ */ new Set();
    const claimableUids = /* @__PURE__ */ new Set();
    const slotMons = [];
    const U = T?.Underground;
    const G = T?.Game;
    const slotsMax = U && typeof U.slotsMax === "function" ? Math.max(1, Number(U.slotsMax()) || 4) : 4;
    const under = (U && typeof U.today === "function" ? (() => {
      try {
        return U.today();
      } catch {
        return null;
      }
    })() : null) || G?.S?.under || {};
    const rawSlots = Array.isArray(under.slots) ? under.slots : [];
    for (const sl of rawSlots) {
      if (!sl) continue;
      const bay = Number(sl.bay);
      if (Number.isFinite(bay)) occupiedBays.add(bay);
      const done = isUnderSlotDone(T, sl);
      if (done) claimableSlots.push(sl);
      else runningSlots.push(sl);
      const monsArr = Array.isArray(sl.mons) && sl.mons.length ? sl.mons : Array.isArray(sl.team) ? sl.team : [];
      for (const item of monsArr) {
        if (!item) continue;
        const uid = String(typeof item === "object" ? item.uid : item);
        if (uid) {
          occupiedUids.add(uid);
          if (done) claimableUids.add(uid);
          else runningUids.add(uid);
        }
        if (typeof item === "object" && item.id) {
          slotMons.push(Object.assign({}, item, { _pdLoc: done ? "claimable" : "mining", _pdBay: bay }));
        }
      }
    }
    return {
      slotsMax,
      under,
      allSlots: rawSlots,
      runningSlots,
      claimableSlots,
      occupiedBays,
      occupiedUids,
      runningUids,
      claimableUids,
      slotMons,
      freeBayCount: Math.max(0, slotsMax - rawSlots.length)
    };
  }
  function getCandyRunLockedUids(T) {
    const locked = /* @__PURE__ */ new Set();
    try {
      const run = T?.CandyRun && typeof T.CandyRun.run === "function" ? T.CandyRun.run() : null;
      const mons = Array.isArray(run?.mons) ? run.mons : [];
      for (const m of mons) {
        if (m && m.src != null) locked.add(String(m.src));
        else if (m && m.uid != null) locked.add(String(m.uid));
      }
    } catch {
    }
    return locked;
  }
  function getBattleAvailableMons(T, { mode = "battle" } = {}) {
    const G = T?.Game;
    if (!G || !G.S) return [];
    let base = [];
    try {
      base = typeof G.allMons === "function" ? G.allMons() : Array.isArray(G.S.mons) ? G.S.mons : [];
    } catch {
      base = Array.isArray(G.S.mons) ? G.S.mons : [];
    }
    const occ = getUndergroundOccupancy(T);
    const candyLocked = mode === "underground" ? getCandyRunLockedUids(T) : null;
    const U = T?.Underground;
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const m of base) {
      if (!m || !m.id || m.uid == null) continue;
      const uid = String(m.uid);
      if (seen.has(uid)) continue;
      if (occ.occupiedUids.has(uid)) continue;
      if (candyLocked && candyLocked.has(uid)) continue;
      if (mode === "underground" && U && typeof U.why === "function") {
        try {
          if (U.why(m)) continue;
        } catch {
        }
      }
      seen.add(uid);
      out.push(m);
    }
    return out;
  }
  function getAllOwnedMons(T) {
    const G = T?.Game;
    if (!G || !G.S) return [];
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (m, loc) => {
      if (!m || !m.id || m.lent) return;
      const uid = m.uid != null ? String(m.uid) : `${loc}:${m.id}:${out.length}`;
      if (seen.has(uid)) return;
      seen.add(uid);
      out.push(Object.assign({}, m, { _pdLoc: loc }));
    };
    for (const m of Array.isArray(G.S.mons) ? G.S.mons : []) push(m, "box");
    const occ = getUndergroundOccupancy(T);
    for (const m of occ.slotMons) push(m, m._pdLoc || "mining");
    for (const p of Array.isArray(G.S.pension?.mons) ? G.S.pension.mons : []) {
      if (p && p.mon) push(p.mon, "pension");
    }
    for (const w of Array.isArray(G.S.worldOuts) ? G.S.worldOuts : []) {
      if (w && w.mon) push(w.mon, "trade");
    }
    if (G.S.tradeOut && G.S.tradeOut.mon) push(G.S.tradeOut.mon, "trade");
    if (Array.isArray(G.S.tradeIn)) {
      for (const ti of G.S.tradeIn) push(ti?.mon || ti, "trade");
    } else if (G.S.tradeIn && G.S.tradeIn.mon) {
      push(G.S.tradeIn.mon, "trade");
    }
    for (const mk of Array.isArray(G.S.mktOut) ? G.S.mktOut : []) {
      push(mk?.mon || mk, "trade");
    }
    if (typeof G.tradingMons === "function") {
      try {
        for (const m of G.tradingMons() || []) push(m, "trade");
      } catch {
      }
    }
    if (typeof G.ownedMons === "function") {
      try {
        for (const m of G.ownedMons() || []) push(m, "box");
      } catch {
      }
    }
    return out;
  }
  function assertLaunchableTeam(T, teamUids, {
    mode = "battle",
    maxLen = 6,
    zoneId = null,
    region = null,
    checkElite = false,
    allowMultiLegend = false
  } = {}) {
    const G = T?.Game;
    if (!G || !G.S) return { ok: false, missing: [], reason: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
    const uids = (Array.isArray(teamUids) ? teamUids : []).slice(0, maxLen).map(String).filter(Boolean);
    if (!uids.length) return { ok: false, missing: [], reason: "\u63A8\u8350\u9635\u5BB9\u4E3A\u7A7A" };
    const occ = getUndergroundOccupancy(T);
    const missing = [];
    const valid = [];
    const resolvedMons = [];
    for (const u of uids) {
      const isLendUid = /^f[l]?:/.test(u);
      if (isLendUid) {
        let lendMon = null;
        try {
          lendMon = T?.FriendLend?.mon?.(u) || G.getMon?.(u) || null;
        } catch {
        }
        if (lendMon) {
          if (zoneId != null && typeof G.can === "function") {
            try {
              const why = G.can(lendMon, "zone", zoneId);
              if (why) {
                missing.push({ uid: u, why: "\u8DE8\u533A\u9650\u5236" });
                continue;
              }
            } catch {
            }
          }
          if (region != null && typeof G.can === "function") {
            try {
              const why = G.can(lendMon, "region", region);
              if (why) {
                missing.push({ uid: u, why: "\u975E\u672C\u533A\u56FE\u9274" });
                continue;
              }
            } catch {
            }
          }
          resolvedMons.push(lendMon);
        }
        valid.push(u);
        continue;
      }
      if (occ.occupiedUids.has(u)) {
        missing.push({ uid: u, why: occ.claimableUids.has(u) ? "\u77FF\u69FD\u5F85\u9886\u53D6" : "\u6B63\u5728\u4E0B\u77FF" });
        continue;
      }
      const found = typeof G.getMon === "function" ? G.getMon(u) : (G.S.mons || []).find((m) => String(m.uid) === u);
      if (!found) {
        missing.push({ uid: u, why: "\u4E0D\u5728\u7535\u8111\u76D2\u5185" });
        continue;
      }
      if (zoneId != null && typeof G.can === "function") {
        try {
          const why = G.can(found, "zone", zoneId);
          if (why) {
            missing.push({ uid: u, why: "\u8DE8\u533A\u9650\u5236" });
            continue;
          }
        } catch {
        }
      }
      if (region != null && typeof G.can === "function") {
        try {
          const why = G.can(found, "region", region);
          if (why) {
            missing.push({ uid: u, why: "\u975E\u672C\u533A\u56FE\u9274" });
            continue;
          }
        } catch {
        }
      }
      if (mode === "underground" && T?.Underground && typeof T.Underground.why === "function") {
        try {
          const why = T.Underground.why(found);
          if (why) {
            missing.push({ uid: u, why: String(why) });
            continue;
          }
        } catch {
        }
      }
      resolvedMons.push(found);
      valid.push(u);
    }
    if (!missing.length && resolvedMons.length > 1) {
      let megaCnt = 0;
      let legCnt = 0;
      for (let i = 0; i < resolvedMons.length; i++) {
        const a = resolvedMons[i];
        if (isMegaMon(T, a)) {
          megaCnt++;
          if (megaCnt > 1) missing.push({ uid: String(a.uid || ""), why: "\u8D85\u8FC71\u53EAMega" });
        }
        if (checkElite && !allowMultiLegend && typeof G.isLegend === "function" && G.isLegend(a.id)) {
          legCnt++;
          if (legCnt > 1) missing.push({ uid: String(a.uid || ""), why: "\u8D85\u8FC71\u53EA\u4F20\u8BF4" });
        }
        for (let j = i + 1; j < resolvedMons.length; j++) {
          if (isMonPairConflict(T, a, resolvedMons[j], { uniqueBySpecies: checkElite })) {
            missing.push({ uid: String(resolvedMons[j].uid || ""), why: checkElite ? "\u540C\u7269\u79CD\u6216\u53CC\u9F99\u4E92\u65A5" : "\u540C\u672C\u4F53\u6216\u53CC\u9F99\u4E92\u65A5" });
            break;
          }
        }
      }
    }
    if (missing.length) {
      const reasons = Array.from(new Set(missing.map((x) => x.why))).join("/");
      return {
        ok: false,
        missing,
        valid,
        reason: `\u6709 ${missing.length} \u53EA\u5B9D\u53EF\u68A6\u4E0D\u53EF\u51FA\u6218\uFF08${reasons}\uFF09\uFF0C\u8BF7\u5148\u91CD\u65B0\u626B\u63CF\u518D\u5207\u53BB\u6253\uFF01`
      };
    }
    return { ok: true, missing: [], valid, reason: "" };
  }

  // src/core/bridge.js
  var _api = null;
  var _isolated = false;
  var _isoLoader = null;
  var _isoSession = null;
  var _isoLastSave = "";
  var _isoLastFriends = "";
  var _isoBootPromise = null;
  var _friendsLastRefresh = 0;
  var _pendingFromWant = /* @__PURE__ */ new Map();
  var _filledBayExpect = /* @__PURE__ */ new Map();
  var _ugSyncBusy = false;
  var _ugGuardInstalled = false;
  function isBayFromPending(bay) {
    return _pendingFromWant.has(Number(bay));
  }
  function isBayFloorLocked(bay, startFloor) {
    if (_isolated) return false;
    const T = getApi();
    if (!T?.Underground?.send) return false;
    const exp = _filledBayExpect.get(Number(bay));
    return !!(exp && Number(exp.start) === Math.max(1, Number(startFloor) || 1) && Date.now() - exp.at < 30 * 60 * 1e3);
  }
  function isPcUgFromCorrupted() {
    try {
      if (typeof localStorage === "undefined") return false;
      const raw = localStorage.getItem("pc-ug-from");
      if (raw == null || raw === "") return false;
      const parsed = JSON.parse(raw);
      return !(parsed && typeof parsed === "object" && !Array.isArray(parsed));
    } catch {
      return true;
    }
  }
  function sanitizePcUgFromStorage() {
    try {
      if (typeof localStorage === "undefined") return { healed: false, prev: null };
      const raw = localStorage.getItem("pc-ug-from");
      if (raw == null || raw === "") return { healed: false, prev: null };
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        localStorage.setItem("pc-ug-from", "{}");
        return { healed: true, prev: raw, next: {} };
      }
      if (typeof parsed === "string") {
        try {
          const inner = JSON.parse(parsed);
          if (inner && typeof inner === "object" && !Array.isArray(inner)) {
            const clean = {};
            for (const [k, v] of Object.entries(inner)) {
              const nv = Math.floor(Number(v));
              if (Number.isFinite(nv) && nv >= 1) clean[String(k)] = nv;
            }
            localStorage.setItem("pc-ug-from", JSON.stringify(clean));
            return { healed: true, prev: raw, next: clean };
          }
        } catch {
        }
        localStorage.setItem("pc-ug-from", "{}");
        return { healed: true, prev: raw, next: {} };
      }
      if (Array.isArray(parsed)) {
        const clean = {};
        parsed.forEach((v, idx) => {
          const nv = Math.floor(Number(v));
          if (Number.isFinite(nv) && nv >= 1) clean[String(idx)] = nv;
        });
        localStorage.setItem("pc-ug-from", JSON.stringify(clean));
        return { healed: true, prev: raw, next: clean };
      }
      if (!parsed || typeof parsed !== "object") {
        localStorage.setItem("pc-ug-from", "{}");
        return { healed: true, prev: raw, next: {} };
      }
      return { healed: false, prev: raw };
    } catch {
      return { healed: false, prev: null };
    }
  }
  function readSavedUgFrom(bayIdx) {
    try {
      const raw = localStorage.getItem("pc-ug-from");
      if (!raw) return 1;
      const obj = JSON.parse(raw);
      if (obj && typeof obj === "object" && !Array.isArray(obj)) {
        const v = Number(obj[String(bayIdx)]);
        if (Number.isFinite(v) && v >= 1) return v;
      }
    } catch {
    }
    return 1;
  }
  function setNativeSelectValue(sel, valStr) {
    if (!sel) return;
    const pw = getPageWindow();
    try {
      const proto = pw?.HTMLSelectElement?.prototype || HTMLSelectElement.prototype;
      const desc = Object.getOwnPropertyDescriptor(proto, "value");
      if (desc && typeof desc.set === "function") {
        desc.set.call(sel, valStr);
      }
    } catch {
    }
    if (String(sel.value) !== String(valStr)) {
      try {
        sel.value = valStr;
      } catch {
      }
    }
  }
  function dispatchNativeChange(sel, bayIdx, want) {
    if (!sel) return;
    const tries = [
      () => new Event("change", { bubbles: true, cancelable: true, composed: true }),
      () => {
        const dv = sel.ownerDocument && sel.ownerDocument.defaultView;
        return dv && typeof dv.Event === "function" ? new dv.Event("change", { bubbles: true, cancelable: true, composed: true }) : null;
      },
      () => {
        const pw = getPageWindow();
        return pw && typeof pw.Event === "function" ? new pw.Event("change", { bubbles: true, cancelable: true, composed: true }) : null;
      }
    ];
    for (const mk of tries) {
      try {
        const ev = mk();
        if (ev) sel.dispatchEvent(ev);
      } catch {
      }
      if (bayIdx != null && want != null && readSavedUgFrom(bayIdx) === Number(want)) return;
    }
  }
  function applyNativeSelectFloor(sel, bayIdx, startFloor) {
    if (!sel) return false;
    const want = Math.max(1, Number(startFloor) || 1);
    const wantStr = String(want);
    const hasOpt = Array.from(sel.options || []).some((o) => Number(o.value) === want);
    if (!hasOpt && sel.options && sel.options.length) return false;
    if (String(sel.value) !== wantStr || readSavedUgFrom(bayIdx) !== want) {
      setNativeSelectValue(sel, wantStr);
      dispatchNativeChange(sel, bayIdx, want);
    }
    return String(sel.value) === wantStr && readSavedUgFrom(bayIdx) === want;
  }
  async function syncBayFromViaPicker(bayIdx, startFloor) {
    const want = Math.max(1, Number(startFloor) || 1);
    if (readSavedUgFrom(bayIdx) === want) return true;
    if (typeof document === "undefined") return false;
    try {
      const slotBtn = document.querySelector(
        `#ug-root ${OFFICIAL_DOM.ugSlotBtn(bayIdx)}, #ug-root [data-ug-slot="${bayIdx}.0"], #ug-root [data-ug-slot^="${bayIdx}."]`
      );
      if (!slotBtn) return false;
      slotBtn.click();
      const modal = await domWaitFor(() => document.querySelector(OFFICIAL_DOM.evtPickOpen), 1e3);
      if (!modal) return false;
      await domSleep(50);
      const evtGo = modal.querySelector("#evt-go");
      const modalSel = modal.querySelector("#evt-go select[data-ug-from], select[data-ug-from]");
      if (modalSel) {
        const wantStr = String(want);
        const hasOpt = Array.from(modalSel.options || []).some((o) => Number(o.value) === want);
        if (hasOpt || !modalSel.options?.length) {
          setNativeSelectValue(modalSel, wantStr);
          dispatchNativeChange(modalSel, bayIdx, want);
          if (readSavedUgFrom(bayIdx) !== want && evtGo && typeof evtGo.onchange === "function") {
            try {
              evtGo.onchange({ target: modalSel, currentTarget: evtGo });
            } catch {
            }
          }
        }
      }
      await domSleep(40);
      await domCloseEventPicker();
      await domSleep(80);
      return readSavedUgFrom(bayIdx) === want;
    } catch {
      try {
        await domCloseEventPicker();
      } catch {
      }
      return readSavedUgFrom(bayIdx) === want;
    }
  }
  function showGuardNotice(msg, isError = false) {
    try {
      if (typeof document === "undefined" || !document.body) return;
      let el = document.getElementById("pd-ug-guard-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "pd-ug-guard-toast";
        el.className = "pd-nw-toast";
        document.body.appendChild(el);
      }
      el.style.borderColor = isError ? "#ef4444" : "#22c55e";
      el.textContent = msg;
      el.style.display = "flex";
      clearTimeout(el._t);
      el._t = setTimeout(() => {
        el.style.display = "none";
      }, isError ? 5200 : 2800);
    } catch {
    }
  }
  async function launchUndergroundBayDirect(bayIdx, wantFloor, goBtn) {
    const T = getApi();
    const G = T?.Game, U = T?.Underground;
    if (_isolated || !G?.S || typeof U?.send !== "function") return { ok: false, reason: "no-api" };
    const teamRef = typeof G.eventTeam === "function" ? G.eventTeam("under:" + bayIdx) : G.S.eventTeams?.["under:" + bayIdx];
    const uids = Array.isArray(teamRef) ? teamRef.slice() : [];
    const needTeam = Number(T.CONFIG?.UNDERGROUND?.TEAM) || 3;
    if (uids.length !== needTeam) return { ok: false, reason: "team-incomplete" };
    const roadList = Array.isArray(G.S.road) ? G.S.road : [];
    const onRoad = uids.filter((u) => roadList.includes(u)).map((u) => typeof G.getMon === "function" ? G.getMon(u) : null).filter((m) => m && !m.lent);
    if (onRoad.length && typeof T.UI?.confirm === "function") {
      const names = onRoad.map((m) => `<b>${monName(T, m.id)}</b>`).join("\u3001");
      const ok = await T.UI.confirm(`${names} \u6B63\u5728\u4E3B\u7EBF\u6218\u6597\u4E2D\uFF1A\u6D3E\u51FA\u6316\u77FF\u540E\u5C06\u6682\u65F6\u79BB\u5F00\u961F\u4F0D\uFF0C\u8FD4\u56DE\u540E\u56DE\u5230 PC \u76D2\u3002\u786E\u8BA4\u4ECD\u8981\u6D3E\u51FA\u5417\uFF1F`, "\u4ECD\u7136\u6D3E\u51FA", "primary");
      if (!ok) return { ok: false, cancelled: true };
    }
    const prevTxt = goBtn ? goBtn.textContent : "";
    if (goBtn) {
      goBtn.disabled = true;
      goBtn.textContent = "\u51C6\u5907\u4E2D\u2026";
    }
    try {
      const res = await U.send(uids, bayIdx, wantFloor);
      if (res && res.error) {
        if (typeof T.UI?.toast === "function") T.UI.toast(res.error);
        else showGuardNotice(res.error, true);
        if (goBtn) {
          goBtn.disabled = false;
          goBtn.textContent = prevTxt || "\u51FA\u53D1";
        }
        try {
          T.App?.refresh?.();
        } catch {
        }
        return { ok: false, error: res.error };
      }
      if (Array.isArray(teamRef)) teamRef.length = 0;
      else if (G.S.eventTeams) G.S.eventTeams["under:" + bayIdx] = [];
      try {
        let cur = null;
        try {
          cur = JSON.parse(localStorage.getItem("pc-ug-from") || "{}");
        } catch {
          cur = null;
        }
        const clean = cur && typeof cur === "object" && !Array.isArray(cur) ? cur : {};
        clean[String(bayIdx)] = wantFloor;
        localStorage.setItem("pc-ug-from", JSON.stringify(clean));
      } catch {
      }
      _pendingFromWant.delete(bayIdx);
      _filledBayExpect.delete(bayIdx);
      try {
        if (typeof G.save === "function") G.save();
      } catch {
      }
      try {
        if (typeof T.App?.refreshHeader === "function") T.App.refreshHeader();
      } catch {
      }
      try {
        if (typeof T.App?.refresh === "function") T.App.refresh();
      } catch {
      }
      showGuardNotice(`\u2713 \u5DF2\u7CBE\u51C6\u6309 ${wantFloor}F \u53D1\u8F66\uFF08\u69FD${bayIdx + 1}\uFF09\uFF01`, false);
      return { ok: true };
    } catch (err) {
      if (goBtn) {
        goBtn.disabled = false;
        goBtn.textContent = prevTxt || "\u51FA\u53D1";
      }
      showGuardNotice(err?.message || "\u53D1\u8F66\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5", true);
      return { ok: false, error: err?.message };
    }
  }
  function installUgLaunchGuard() {
    if (_ugGuardInstalled || typeof document === "undefined") return;
    _ugGuardInstalled = true;
    document.addEventListener("change", (e) => {
      try {
        if (!e.isTrusted) return;
        const sel = e.target && typeof e.target.closest === "function" ? e.target.closest("select[data-ug-from]") : null;
        if (!sel) return;
        const bayIdx = Number(sel.dataset.ugFrom);
        const val = Math.max(1, Number(sel.value) || 1);
        if (Number.isFinite(bayIdx)) {
          _filledBayExpect.set(bayIdx, { start: val, at: Date.now() });
          _pendingFromWant.delete(bayIdx);
        }
      } catch {
      }
    }, true);
    document.addEventListener("click", (e) => {
      try {
        if (e.__pdUgGuardBypass) return;
        const target = e.target && typeof e.target.closest === "function" ? e.target : null;
        if (!target) return;
        const cardGo = target.closest("#ug-root [data-ug-go]");
        const modalGo = !cardGo ? target.closest("#evt-pick.open #evt-go .mp-go") : null;
        const goBtn = cardGo || modalGo;
        if (!goBtn || goBtn.disabled) return;
        let bayIdx = NaN;
        let sel = null;
        if (cardGo) {
          bayIdx = Number(cardGo.dataset.ugGo);
          sel = document.querySelector(`#ug-root ${OFFICIAL_DOM.ugFromSelect(bayIdx)}`);
        } else if (modalGo) {
          sel = document.querySelector("#evt-pick.open #evt-go select[data-ug-from]");
          if (sel) bayIdx = Number(sel.dataset.ugFrom);
        }
        if (!Number.isFinite(bayIdx)) return;
        const exp = _filledBayExpect.get(bayIdx);
        const expFresh = exp && Date.now() - exp.at < 30 * 60 * 1e3 ? exp.start : 0;
        const domVal = sel ? Number(sel.value) || 1 : 1;
        const savedVal = readSavedUgFrom(bayIdx);
        const wantFloor = domVal !== savedVal && (domVal > 1 || expFresh <= 1) ? domVal : expFresh > 0 ? expFresh : domVal;
        if (savedVal !== wantFloor) {
          e.preventDefault();
          e.stopImmediatePropagation();
          e.stopPropagation();
          let fixed = sel ? applyNativeSelectFloor(sel, bayIdx, wantFloor) : false;
          if (!fixed) {
            const mainSel = document.querySelector(`#ug-root ${OFFICIAL_DOM.ugFromSelect(bayIdx)}`);
            if (mainSel && mainSel !== sel) fixed = applyNativeSelectFloor(mainSel, bayIdx, wantFloor);
          }
          if (fixed && readSavedUgFrom(bayIdx) === wantFloor) {
            _pendingFromWant.delete(bayIdx);
            showGuardNotice(`\u2713 \u5DF2\u81EA\u52A8\u6821\u51C6\u69FD${bayIdx + 1}\u8D77\u8DF3\u5C42\u81F3 ${wantFloor}F \u5E76\u5B89\u5168\u51FA\u53D1`, false);
            setTimeout(() => {
              try {
                const liveBtn = cardGo ? document.querySelector(`#ug-root [data-ug-go="${bayIdx}"]`) : document.querySelector("#evt-pick.open #evt-go .mp-go");
                if (liveBtn && !liveBtn.disabled) {
                  const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
                  ev.__pdUgGuardBypass = true;
                  liveBtn.dispatchEvent(ev);
                }
              } catch {
              }
            }, 60);
          } else if (cardGo) {
            const wasCorrupted = isPcUgFromCorrupted();
            if (wasCorrupted) sanitizePcUgFromStorage();
            if (wasCorrupted && !_isolated && typeof getApi()?.Underground?.send === "function") {
              const liveBtn = document.querySelector(`#ug-root [data-ug-go="${bayIdx}"]`);
              launchUndergroundBayDirect(bayIdx, wantFloor, liveBtn).catch(() => {
              });
              return;
            }
            if (wasCorrupted && _isolated) {
              showGuardNotice("\u26A0 \u68C0\u6D4B\u5230\u65E7\u8D77\u8DF3\u5C42\u7F13\u5B58\u635F\u574F\u5DF2\u81EA\u52A8\u4FEE\u590D\uFF0C\u8BF7\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5373\u53EF\u6062\u590D\u300C\u5956\u52B1 \xD7\u300D\u5E76\u6309\u76EE\u6807\u5C42\u51FA\u53D1\uFF01", true);
              return;
            }
            showGuardNotice(`\u23F3 \u6B63\u5728\u6821\u51C6\u69FD${bayIdx + 1}\u81F3 ${wantFloor}F \u5E76\u5B89\u5168\u53D1\u8F66\u2026`, false);
            syncBayFromViaPicker(bayIdx, wantFloor).then(async (ok2) => {
              if (ok2 && readSavedUgFrom(bayIdx) === wantFloor) {
                _pendingFromWant.delete(bayIdx);
                showGuardNotice(`\u2713 \u5DF2\u81EA\u52A8\u6821\u51C6\u69FD${bayIdx + 1}\u8D77\u8DF3\u5C42\u81F3 ${wantFloor}F \u5E76\u5B89\u5168\u51FA\u53D1`, false);
                setTimeout(() => {
                  try {
                    const liveBtn = document.querySelector(`#ug-root [data-ug-go="${bayIdx}"]`);
                    if (liveBtn && !liveBtn.disabled) {
                      const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
                      ev.__pdUgGuardBypass = true;
                      liveBtn.dispatchEvent(ev);
                    }
                  } catch {
                  }
                }, 80);
              } else if (!_isolated && typeof getApi()?.Underground?.send === "function") {
                const liveBtn = document.querySelector(`#ug-root [data-ug-go="${bayIdx}"]`);
                await launchUndergroundBayDirect(bayIdx, wantFloor, liveBtn);
              } else {
                showGuardNotice(`\u26A0 \u5DF2\u62E6\u622A 1F \u8BEF\u53D1\uFF01\u69FD${bayIdx + 1}\u76EE\u6807 ${wantFloor}F \u672A\u843D\u76D8\uFF0C\u8BF7\u624B\u52A8\u5148\u5207\u522B\u7684\u5C42\u518D\u5207\u56DE ${wantFloor}F \u540E\u51FA\u53D1`, true);
              }
            }).catch(() => {
            });
          } else if (!_isolated && typeof getApi()?.Underground?.send === "function") {
            launchUndergroundBayDirect(bayIdx, wantFloor, goBtn).then((r) => {
              if (r?.ok) domCloseEventPicker().catch(() => {
              });
            }).catch(() => {
            });
          } else {
            showGuardNotice(`\u26A0 \u5DF2\u62E6\u622A 1F \u8BEF\u53D1\uFF01\u69FD${bayIdx + 1}\u76EE\u6807 ${wantFloor}F \u5C1A\u672A\u540C\u6B65\u5230\u6E38\u620F\u5185\u5B58\uFF0C\u8BF7\u5148\u5207\u522B\u7684\u5C42\u518D\u5207\u56DE ${wantFloor}F \u540E\u51FA\u53D1`, true);
          }
        }
      } catch {
      }
    }, true);
  }
  function isValidApi(o) {
    return !!(o && typeof o === "object" && o.Adventure && o.Game && o.POKEDEX && o.CONFIG);
  }
  function getPageWindow() {
    try {
      if (typeof unsafeWindow !== "undefined" && unsafeWindow) return unsafeWindow;
    } catch {
    }
    return typeof window !== "undefined" ? window : globalThis;
  }
  var _localFreezeHooked = false;
  var _saveWaitTimer = null;
  function watchSaveReady(api) {
    if (!api) return;
    if (api.Game?.S) {
      emitEvent("save-ready", { api });
      return;
    }
    if (_saveWaitTimer) clearInterval(_saveWaitTimer);
    let tries = 0;
    _saveWaitTimer = setInterval(() => {
      tries++;
      if (api.Game?.S) {
        clearInterval(_saveWaitTimer);
        _saveWaitTimer = null;
        emitEvent("save-ready", { api });
        return;
      }
      if (tries >= 60) {
        clearInterval(_saveWaitTimer);
        _saveWaitTimer = null;
      }
    }, 250);
  }
  function installEarlyCapture() {
    sanitizePcUgFromStorage();
    const pw = getPageWindow();
    try {
      if (isValidApi(pw.__pcAPI)) {
        _api = pw.__pcAPI;
        watchSaveReady(_api);
        return true;
      }
    } catch {
    }
    if (_localFreezeHooked) return true;
    try {
      const origFreeze = pw.Object && pw.Object.freeze;
      if (typeof origFreeze !== "function") return false;
      _localFreezeHooked = true;
      const onFrozen = (cand) => {
        try {
          if (isValidApi(cand) && (!_api || _isolated)) {
            _api = cand;
            _isolated = false;
            emitEvent("api-ready", { api: _api, isolated: false });
            watchSaveReady(_api);
          }
        } catch {
        }
      };
      const hookFn = function pd33FreezeHook(obj) {
        const res = origFreeze.call(pw.Object, obj);
        onFrozen(res || obj);
        return res;
      };
      if (typeof exportFunction === "function") {
        const exported = exportFunction(hookFn, pw);
        pw.Object.freeze = exported;
      } else {
        const proxy = new Proxy(origFreeze, {
          apply(target, thisArg, argArray) {
            const res = Reflect.apply(target, thisArg, argArray);
            onFrozen(res || argArray[0]);
            return res;
          }
        });
        pw.Object.freeze = proxy;
      }
      return true;
    } catch {
      return false;
    }
  }
  function transformGameSource(src) {
    let out = String(src || "");
    out = out.replace(
      /Object\.freeze\(([A-Za-z_$][\w$]*)\)/g,
      "(function(o){if(o&&o.Adventure&&o.Game&&o.POKEDEX&&o.CONFIG)__PCT__=o;return Object.freeze(o);})($1)"
    );
    out = out.replace(
      /Object\.freeze\(\{([^{}]*Adventure[^{}]*POKEDEX[^{}]*)\}\)/,
      "(__PCT__=Object.freeze({$1}))"
    );
    out = out.replace(
      /(const\s+([A-Za-z_$][\w$]*)\s*=\s*\{[^{}]*Adventure\s*:\s*void 0[^{}]*POKEDEX\s*:\s*void 0[^{}]*\})/,
      "$1;__PCT__=$2"
    );
    out = out.replace(/,[A-Za-z_$][\w$]*\(\)\.catch\([A-Za-z_$][\w$]*\)\}\(\)\}\)\(\);?\s*$/, "}()}());");
    return out;
  }
  function buildIsoGlobals(storeMap, zhPackObj, zhUiObj) {
    const mkCtx2d = () => ({
      fillStyle: "",
      strokeStyle: "",
      font: "",
      textAlign: "",
      textBaseline: "",
      globalAlpha: 1,
      lineWidth: 1,
      imageSmoothingEnabled: false,
      fillRect() {
      },
      clearRect() {
      },
      strokeRect() {
      },
      beginPath() {
      },
      closePath() {
      },
      moveTo() {
      },
      lineTo() {
      },
      arc() {
      },
      rect() {
      },
      fill() {
      },
      stroke() {
      },
      clip() {
      },
      save() {
      },
      restore() {
      },
      translate() {
      },
      scale() {
      },
      rotate() {
      },
      setTransform() {
      },
      drawImage() {
      },
      fillText() {
      },
      strokeText() {
      },
      measureText: () => ({ width: 0 }),
      createLinearGradient: () => ({ addColorStop() {
      } }),
      createRadialGradient: () => ({ addColorStop() {
      } }),
      getImageData: () => ({ data: new Uint8ClampedArray(4) }),
      putImageData() {
      }
    });
    const mkEl = () => ({
      style: { setProperty() {
      }, removeProperty() {
      }, getPropertyValue: () => "" },
      dataset: {},
      className: "",
      classList: { add() {
      }, remove() {
      }, toggle() {
      }, contains: () => false },
      setAttribute() {
      },
      getAttribute: () => null,
      removeAttribute() {
      },
      appendChild(c) {
        return c;
      },
      removeChild() {
      },
      remove() {
      },
      append() {
      },
      prepend() {
      },
      before() {
      },
      after() {
      },
      closest: () => null,
      matches: () => false,
      addEventListener() {
      },
      removeEventListener() {
      },
      getContext: (t) => t === "2d" ? mkCtx2d() : null,
      toDataURL: () => "",
      querySelector: () => null,
      querySelectorAll: () => [],
      getBoundingClientRect: () => ({ top: 0, left: 0, width: 0, height: 0, right: 0, bottom: 0 }),
      get content() {
        return { firstElementChild: mkEl() };
      },
      innerHTML: "",
      textContent: "",
      value: "",
      width: 0,
      height: 0,
      offsetWidth: 0,
      offsetHeight: 0,
      children: []
    });
    const doc = {
      readyState: "loading",
      prerendering: false,
      hidden: false,
      visibilityState: "visible",
      hasFocus: () => true,
      getAnimations: () => [],
      documentElement: mkEl(),
      head: mkEl(),
      body: mkEl(),
      createElement: mkEl,
      createElementNS: mkEl,
      createDocumentFragment: mkEl,
      createTextNode: () => ({}),
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener() {
      },
      removeEventListener() {
      }
    };
    const fakeStorage = {
      getItem(k) {
        return storeMap.has(k) ? storeMap.get(k) : null;
      },
      setItem(k, v) {
        storeMap.set(k, String(v));
      },
      removeItem(k) {
        storeMap.delete(k);
      },
      clear() {
        storeMap.clear();
      },
      key(i) {
        return Array.from(storeMap.keys())[i] ?? null;
      },
      get length() {
        return storeMap.size;
      }
    };
    const fakeFetch = (u, opts) => {
      const us = String(u && u.url || u || "");
      if (us.includes("?clock=")) {
        let ckMs = Date.now();
        try {
          const rawCk = localStorage.getItem("pokecatch.clock");
          if (rawCk) {
            const numCk = Number(rawCk);
            if (Number.isFinite(numCk) && numCk > 1e12) {
              ckMs = Math.abs(numCk - Date.now()) < 36e5 ? numCk : Date.now();
            } else {
              const p = JSON.parse(rawCk);
              if (p && Number.isFinite(Number(p.skew))) ckMs = Date.now() + Number(p.skew);
            }
          }
        } catch {
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          headers: { get: (k) => String(k || "").toLowerCase() === "date" ? new Date(ckMs).toUTCString() : null }
        });
      }
      if (us.startsWith("https://qglircqqrtgdvxawisoz.supabase.co/storage/v1/object/public/day/")) {
        try {
          const dm = /\/(\d{4}-\d{2}-\d{2})\.json/.exec(us);
          const lsDay = localStorage.getItem("pokecatch.dayfile");
          if (dm && lsDay) {
            const parsed = JSON.parse(lsDay);
            if (parsed && parsed.v === 1 && parsed.day === dm[1]) {
              return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(parsed) });
            }
          }
        } catch {
        }
        return window.fetch(us, opts);
      }
      return Promise.reject(new Error("iso-offline"));
    };
    const G = { __PCT__: null };
    const fake = {
      window: null,
      self: null,
      globalThis: null,
      document: doc,
      location: typeof location !== "undefined" && location.hostname ? location : { origin: "https://pokecatch-online.app", href: "https://pokecatch-online.app/", hostname: "pokecatch-online.app", host: "pokecatch-online.app", protocol: "https:", pathname: "/", search: "", hash: "" },
      navigator: { userAgent: "Mozilla/5.0", language: "zh-CN", languages: ["zh-CN", "zh-Hans"], onLine: true, clipboard: { writeText: async () => {
      } }, serviceWorker: { register: async () => ({}) } },
      localStorage: fakeStorage,
      sessionStorage: { getItem: () => null, setItem() {
      }, removeItem() {
      } },
      LANG_PICK: { pref: "zh-Hans", lang: "zh-Hans" },
      I18N_DATA: zhPackObj || {},
      I18N: zhUiObj || {},
      __PCT__: null,
      Date,
      Math,
      performance: { now: () => typeof performance !== "undefined" ? performance.now() : Date.now() },
      Node: typeof Node !== "undefined" ? Node : function Node2() {
      },
      Element: typeof Element !== "undefined" ? Element : function Element2() {
      },
      HTMLElement: typeof HTMLElement !== "undefined" ? HTMLElement : function HTMLElement2() {
      },
      URL: typeof URL !== "undefined" ? URL : void 0,
      crypto: typeof crypto !== "undefined" ? crypto : void 0,
      structuredClone: typeof structuredClone !== "undefined" ? structuredClone : (x) => JSON.parse(JSON.stringify(x)),
      fetch: fakeFetch,
      addEventListener() {
      },
      removeEventListener() {
      },
      dispatchEvent() {
      },
      setTimeout: () => 0,
      clearTimeout() {
      },
      setInterval: () => 0,
      clearInterval() {
      },
      requestAnimationFrame: () => 0,
      cancelAnimationFrame() {
      },
      matchMedia: () => ({ matches: false, addEventListener() {
      } }),
      getComputedStyle: () => ({ getPropertyValue: () => "" }),
      Audio: function() {
        return { play: async () => {
        }, pause() {
        } };
      },
      Image: function() {
        return {};
      },
      MutationObserver: function() {
        return { observe() {
        }, disconnect() {
        } };
      },
      ResizeObserver: function() {
        return { observe() {
        }, disconnect() {
        } };
      },
      IntersectionObserver: function() {
        return { observe() {
        }, disconnect() {
        } };
      },
      CustomEvent: typeof CustomEvent === "function" ? CustomEvent : function(t, o) {
        return { type: t, detail: o?.detail };
      },
      Event: typeof Event === "function" ? Event : function(t) {
        return { type: t };
      },
      AbortController: typeof AbortController === "function" ? AbortController : function() {
        this.signal = {};
        this.abort = () => {
        };
      }
    };
    fake.window = fake.self = fake.globalThis = fake;
    return { fake, G };
  }
  async function fetchTextSafe(url) {
    try {
      const res = await fetch(url, { credentials: "same-origin" });
      return res.ok ? await res.text() : null;
    } catch {
      return null;
    }
  }
  async function bootIsolatedSandbox() {
    if (_api) return _api;
    if (_isoBootPromise) return _isoBootPromise;
    _isoBootPromise = (async () => {
      try {
        const origin = typeof location !== "undefined" ? location.origin : "";
        if (!origin || !/^https?:/i.test(origin)) return null;
        const scripts = Array.from(document.scripts || []).map((s) => s.src || "");
        let appUrl = scripts.find((u) => /\/bundle\/app\.[0-9a-z]+\.js(?:\?|#|$)/i.test(u)) || "";
        let zhUrl = scripts.find((u) => /\/bundle\/lang-zh-Hans\.[0-9a-z]+\.js(?:\?|#|$)/i.test(u)) || "";
        if (!appUrl || !zhUrl) {
          const bootTxt = await fetchTextSafe(origin + "/boot.js");
          if (bootTxt) {
            if (!appUrl) {
              const am = /app\.[0-9a-z]{6,}\.js/i.exec(bootTxt);
              if (am) appUrl = `${origin}/bundle/${am[0]}`;
            }
            if (!zhUrl) {
              const zm = /lang-zh-Hans\.[0-9a-z]{6,}\.js/i.exec(bootTxt);
              if (zm) zhUrl = `${origin}/bundle/${zm[0]}`;
            }
          }
        }
        if (!appUrl) return null;
        const [appSrc, zhSrc] = await Promise.all([
          fetchTextSafe(appUrl),
          zhUrl ? fetchTextSafe(zhUrl) : Promise.resolve(null)
        ]);
        if (!appSrc) return null;
        let zhPackObj = {};
        let zhUiObj = {};
        if (zhSrc) {
          try {
            const box = { window: null, self: null, I18N_DATA: {}, I18N: {} };
            box.window = box.self = box;
            new Function("window", "self", "I18N_DATA", "I18N", zhSrc)(box, box, box.I18N_DATA, box.I18N);
            zhPackObj = box.I18N_DATA || {};
            zhUiObj = box.I18N || {};
            const zhEntry = zhPackObj["zh-Hans"] || zhPackObj.zh || Object.values(zhPackObj)[0];
            if (zhEntry) mergeRuntimeZhPack(zhEntry);
            const zhUiEntry = zhUiObj["zh-Hans"] || zhUiObj.zh || Object.values(zhUiObj)[0];
            if (zhUiEntry) mergeRuntimeZhPack({ ui: zhUiEntry });
          } catch {
          }
        }
        const transformed = transformGameSource(appSrc);
        const sampleEnv = buildIsoGlobals(/* @__PURE__ */ new Map(), zhPackObj, zhUiObj);
        const argKeys = Object.keys(sampleEnv.fake);
        const compiled = new Function(...argKeys, transformed + '\nreturn typeof __PCT__!=="undefined"?__PCT__:null;');
        const syncFriendsIntoT = (T2, map) => {
          try {
            const rawFr = map.get("pokecatch-cloud-friends");
            if (rawFr && T2.Cloud?.friends && typeof T2.Cloud.friends.test === "function") {
              const parsed = JSON.parse(rawFr);
              const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.friends) ? parsed.friends : null;
              if (list && list.length) T2.Cloud.friends.test(list);
            }
          } catch {
          }
        };
        const createIsoSession = (saveStr) => {
          sanitizePcUgFromStorage();
          const map = /* @__PURE__ */ new Map();
          try {
            for (let i = 0; i < localStorage.length; i++) {
              const lk = localStorage.key(i);
              if (lk && /^(?:gachamon-|pokecatch[-.]|sb-|pc-ug-from$)/.test(lk)) {
                const lv = localStorage.getItem(lk);
                if (lv != null) map.set(lk, lv);
              }
            }
          } catch {
          }
          if (saveStr) map.set("gachamon-save-v1", saveStr);
          else if (!map.has("gachamon-save-v1")) map.set("gachamon-save-v1", "{}");
          const env = buildIsoGlobals(map, zhPackObj, zhUiObj);
          const resT = compiled(...argKeys.map((k) => env.fake[k]));
          const T2 = resT || env.fake.__PCT__;
          if (!isValidApi(T2)) return null;
          T2.Game.load();
          if (T2.Adventure && T2.Adventure.ensure) T2.Adventure.ensure();
          syncFriendsIntoT(T2, map);
          return { T: T2, storeMap: map, syncFriends: () => syncFriendsIntoT(T2, map) };
        };
        _isoLoader = (saveStr) => {
          const sess = createIsoSession(saveStr);
          if (sess) _isoSession = sess;
          return sess ? sess.T : null;
        };
        const rawSave = localStorage.getItem("gachamon-save-v1") || "{}";
        const T = _isoLoader(rawSave);
        if (T) {
          _api = T;
          _isolated = true;
          _isoLastSave = rawSave;
          try {
            _isoLastFriends = localStorage.getItem("pokecatch-cloud-friends") || "";
          } catch {
          }
          emitEvent("api-ready", { api: _api, isolated: true });
          hydrateDailyCloudMeta(_api).catch(() => {
          });
        }
        return _api;
      } catch {
        return null;
      } finally {
        _isoBootPromise = null;
      }
    })();
    return _isoBootPromise;
  }
  function getApi() {
    if (_api) return _api;
    const pw = getPageWindow();
    try {
      if (isValidApi(pw.__pcAPI)) {
        _api = pw.__pcAPI;
        _isolated = false;
        try {
          const uiZh = pw.I18N?.["zh-Hans"] || pw.I18N?.zh;
          if (uiZh) mergeRuntimeZhPack({ ui: uiZh });
          const dataZh = pw.I18N_DATA?.["zh-Hans"] || pw.I18N_DATA?.zh;
          if (dataZh) mergeRuntimeZhPack(dataZh);
        } catch {
        }
        return _api;
      }
    } catch {
    }
    return null;
  }
  function isIsolatedMode() {
    return _isolated;
  }
  async function ensureApiReady() {
    const existing = getApi();
    if (existing && !_isolated) return existing;
    for (let i = 0; i < 12; i++) {
      await new Promise((r) => setTimeout(r, 100));
      const got = getApi();
      if (got && !_isolated) return got;
      if (i >= 4 && typeof document !== "undefined" && document.readyState === "complete") break;
    }
    const afterWait = getApi();
    if (afterWait) return afterWait;
    return await bootIsolatedSandbox();
  }
  function refreshIsolatedSaveIfNeeded(force = false) {
    if (!_isolated || !_isoSession && !_isoLoader) return false;
    try {
      const raw = localStorage.getItem("gachamon-save-v1") || "{}";
      const rawFr = localStorage.getItem("pokecatch-cloud-friends") || "";
      if (!force && raw === _isoLastSave && rawFr === _isoLastFriends) return false;
      if (_isoSession && _isoSession.T && _isoSession.storeMap) {
        _isoSession.storeMap.set("gachamon-save-v1", raw);
        if (rawFr) _isoSession.storeMap.set("pokecatch-cloud-friends", rawFr);
        try {
          sanitizePcUgFromStorage();
          const rawFrom = localStorage.getItem("pc-ug-from");
          if (rawFrom != null) _isoSession.storeMap.set("pc-ug-from", rawFrom);
        } catch {
        }
        _isoSession.T.Game.load();
        if (_isoSession.T.Adventure && _isoSession.T.Adventure.ensure) _isoSession.T.Adventure.ensure();
        if (rawFr && rawFr !== _isoLastFriends) _isoSession.syncFriends();
        _api = _isoSession.T;
        _isoLastSave = raw;
        _isoLastFriends = rawFr;
        emitEvent("save-refreshed", { isolated: true, light: true });
        return true;
      }
      const T = _isoLoader(raw);
      if (T) {
        _api = T;
        _isoLastSave = raw;
        _isoLastFriends = rawFr;
        emitEvent("save-refreshed", { isolated: true, light: false });
        return true;
      }
    } catch {
    }
    return false;
  }
  function getDayKey(T) {
    try {
      if (T && T.Underground && typeof T.Underground.dayKey === "function") return String(T.Underground.dayKey());
    } catch {
    }
    try {
      if (T && T.Clock && typeof T.Clock.now === "function") return new Date(T.Clock.now()).toISOString().slice(0, 10);
    } catch {
    }
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
  function getClockNow(T) {
    try {
      if (T && T.Clock && typeof T.Clock.now === "function") return Number(T.Clock.now()) || Date.now();
    } catch {
    }
    try {
      if (T && T.Game && typeof T.Game.time === "function") return Number(T.Game.time()) || Date.now();
    } catch {
    }
    return Date.now();
  }
  function readCachedDayFile(T) {
    const now = getClockNow(T);
    let todayStr = "";
    try {
      todayStr = T?.DayFile?.dayOf && T.DayFile.dayOf(now) || T?.CandyRun?.dayKey && T.CandyRun.dayKey() || T?.Underground?.dayKey && T.Underground.dayKey() || "";
    } catch {
    }
    const check = (df) => {
      if (!df || typeof df !== "object") return null;
      if (todayStr && df.day && String(df.day) !== String(todayStr)) return null;
      return df;
    };
    try {
      const live = check(T?.DayFile?.file);
      if (live) return live;
    } catch {
    }
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem("pokecatch.dayfile");
        if (raw) {
          const parsed = check(JSON.parse(raw));
          if (parsed) return parsed;
        }
      }
    } catch {
    }
    return null;
  }
  function resolveCandyToday(T) {
    const CR = T?.CandyRun;
    try {
      const cur = typeof CR?.today === "function" ? CR.today() : null;
      if (cur && cur.type) return cur;
    } catch {
    }
    const df = readCachedDayFile(T);
    const c = df?.candy;
    if (c && c.type) {
      const validTypes = Array.isArray(CR?.TYPES) ? CR.TYPES : null;
      if (!validTypes || validTypes.includes(c.type)) {
        return { day: String(c.day || df.day || ""), type: String(c.type), ...Number(c.reset) > 0 ? { reset: Number(c.reset) } : {} };
      }
    }
    return null;
  }
  function resolveBlocToday(T) {
    const BB = T?.BlocBoss;
    try {
      const cur = typeof BB?.today === "function" ? BB.today() : null;
      if (cur && (cur.boss || cur.id)) return cur;
    } catch {
    }
    const df = readCachedDayFile(T);
    const b = df?.bloc;
    if (b && (b.boss || b.id)) {
      return { day: String(b.day || df.day || ""), boss: Number(b.boss || b.id), taste: b.taste || "atk" };
    }
    return null;
  }
  function resolveMegaRaidBoss(T) {
    const MR = T?.MegaRaid;
    try {
      const b = typeof MR?.boss === "function" ? Number(MR.boss()) : 0;
      if (b > 0) return b;
    } catch {
    }
    const df = readCachedDayFile(T);
    const m = df?.mega;
    if (m && Number(m.boss) > 0) {
      let wk = "";
      try {
        wk = typeof MR?.weekKey === "function" ? String(MR.weekKey()) : "";
      } catch {
      }
      if (!wk || !m.week || String(m.week) === wk) return Number(m.boss);
    }
    return 0;
  }
  var _dailyMetaPromise = null;
  var _dailyMetaAt = 0;
  async function hydrateDailyCloudMeta(T, { force = false, timeoutMs = 2500 } = {}) {
    if (!T) return false;
    const hasCandy = !!resolveCandyToday(T);
    const hasBloc = !!resolveBlocToday(T);
    const hasMega = !!(resolveMegaRaidBoss(T) || T.MegaRaid?.closed?.());
    if (!force && hasCandy && hasBloc && hasMega) return true;
    const now = Date.now();
    if (_dailyMetaPromise) return _dailyMetaPromise;
    if (!force && now - _dailyMetaAt < 12e3) return false;
    _dailyMetaAt = now;
    _dailyMetaPromise = (async () => {
      try {
        const beforeSig = `${resolveCandyToday(T)?.type || ""}|${resolveBlocToday(T)?.boss || ""}|${resolveMegaRaidBoss(T) || 0}`;
        if (_isolated && T.Clock && !T.Clock.sure && typeof T.Clock.retry === "function") {
          try {
            await Promise.race([Promise.resolve(T.Clock.retry()), new Promise((r) => setTimeout(r, 400))]);
          } catch {
          }
        }
        const tasks = [];
        if (typeof T.CandyRun?.loadDay === "function" && !T.CandyRun?.today?.()) tasks.push(Promise.resolve(T.CandyRun.loadDay()).catch(() => null));
        if (typeof T.BlocBoss?.loadDay === "function" && !T.BlocBoss?.today?.()) tasks.push(Promise.resolve(T.BlocBoss.loadDay()).catch(() => null));
        if (typeof T.MegaRaid?.loadWeek === "function" && !T.MegaRaid?.week?.()) tasks.push(Promise.resolve(T.MegaRaid.loadWeek()).catch(() => null));
        if (tasks.length) {
          await Promise.race([Promise.allSettled(tasks), new Promise((r) => setTimeout(r, timeoutMs))]);
        }
        const afterSig = `${resolveCandyToday(T)?.type || ""}|${resolveBlocToday(T)?.boss || ""}|${resolveMegaRaidBoss(T) || 0}`;
        if (afterSig !== beforeSig) emitEvent("daily-meta-ready", { at: Date.now() });
        return !!(resolveCandyToday(T) || resolveBlocToday(T) || resolveMegaRaidBoss(T));
      } catch {
        return false;
      } finally {
        _dailyMetaPromise = null;
      }
    })();
    return _dailyMetaPromise;
  }
  function isUnderSlotDone(T, sl) {
    if (!sl) return true;
    try {
      if (T && T.Underground && typeof T.Underground.progress === "function") {
        const p = T.Underground.progress(sl);
        if (p && typeof p.done === "boolean") return p.done;
      }
    } catch {
    }
    const now = getClockNow(T);
    if (Number.isFinite(Number(sl.end)) && Number(sl.end) > 1e12) return now >= Number(sl.end);
    return false;
  }
  function getMineStatusMap(T) {
    const inMine = /* @__PURE__ */ new Set();
    const minedToday = /* @__PURE__ */ new Set();
    let leftToday = 0;
    try {
      const G = T && T.Game, U = T && T.Underground;
      if (!G || !U || !G.S) return { inMine, minedToday, leftToday: 0, active: false };
      leftToday = typeof U.left === "function" ? Math.max(0, Number(U.left()) || 0) : 0;
      const occ = getUndergroundOccupancy(T);
      for (const uid of occ.occupiedUids) inMine.add(uid);
      const usedObj = occ.under?.used || {};
      for (const k of Object.keys(usedObj)) {
        if (usedObj[k] && !inMine.has(String(k))) minedToday.add(String(k));
      }
      return { inMine, minedToday, leftToday, active: leftToday > 0 || inMine.size > 0 };
    } catch {
      return { inMine, minedToday, leftToday, active: false };
    }
  }
  function computeFriendTotalPts(T, friendObj, fromId) {
    if (friendObj && T?.FriendLend && typeof T.FriendLend.total === "function") {
      try {
        const tot = Number(T.FriendLend.total(friendObj));
        if (Number.isFinite(tot) && tot >= 0) return tot;
      } catch {
      }
    }
    const f = friendObj || fromId && T?.FriendLend?.friendOf?.(fromId) || null;
    if (!f) return 0;
    let pts = Number(f.pts) || 0;
    try {
      const since = f.since;
      if (since) {
        const fpRec = T?.Game?.S?.fl?.fp?.[f.uid || fromId];
        if (Array.isArray(fpRec) && fpRec[1] === since) pts += Number(fpRec[0]) || 0;
        if (Array.isArray(f.fpIn) && f.fpIn[1] === since) pts += Number(f.fpIn[0]) || 0;
      }
    } catch {
    }
    return Math.max(0, pts);
  }
  function computeFriendLootMeta(T, monObj, fromId, friendObj = null) {
    const fObj = friendObj || fromId && T?.FriendLend?.friendOf?.(fromId) || null;
    const pts = computeFriendTotalPts(T, fObj, fromId);
    let fpLv = 0;
    let lootMult = 1;
    try {
      if (T?.FriendLend && typeof T.FriendLend.lootBonus === "function") {
        const b = Number(T.FriendLend.lootBonus(monObj));
        if (Number.isFinite(b) && b >= 1) lootMult = b;
        else if (Number.isFinite(b) && b > 0 && b < 1) lootMult = 1 + b;
      }
    } catch {
    }
    const cfg = T?.CONFIG?.FRIENDS || { LEVELS: [1, 15, 40, 80], LOOT: [0.03, 0.06, 0.1, 0.15] };
    const lvls = Array.isArray(cfg.LEVELS) ? cfg.LEVELS : [1, 15, 40, 80];
    const bons = Array.isArray(cfg.LOOT) ? cfg.LOOT : [0.03, 0.06, 0.1, 0.15];
    try {
      if (T?.FriendGifts && typeof T.FriendGifts.level === "function") {
        fpLv = Math.max(0, Number(T.FriendGifts.level(pts)) || 0);
      }
    } catch {
    }
    if (fpLv === 0 && pts > 0) {
      fpLv = lvls.filter((k) => pts >= Number(k)).length;
    }
    if (lootMult <= 1 && fpLv >= 1) {
      const bv = Number(bons[Math.min(fpLv - 1, bons.length - 1)] || 0);
      if (bv > 0) lootMult = bv >= 1 ? bv : 1 + bv;
    }
    return { fpLv, pts, lootMult, lootBonusPct: Math.round((lootMult - 1) * 100) };
  }
  function getFriendLends(T, { region = null, zoneId = null, mode = null, includeLocked = false } = {}) {
    const out = [];
    const seenUid = /* @__PURE__ */ new Set();
    const FL = T && T.FriendLend;
    const effRegion = region || (mode === "underground" ? "sinnoh" : null);
    const pushOffer = (raw, friendObj = null) => {
      const m = raw && raw.mon && raw.mon.id ? raw.mon : raw;
      if (!m || !m.id) return;
      if (T?.Game?.isLegend?.(m.id)) return;
      if (!includeLocked && FL) {
        try {
          if (typeof FL.lock === "function" && FL.lock(m)) return;
          if (effRegion && typeof FL.hereLock === "function" && FL.hereLock(effRegion)) return;
          if (zoneId != null && T.Game && typeof T.Game.can === "function" && T.Game.can(m, "zone", zoneId)) return;
          if (effRegion && T.Game && typeof T.Game.can === "function" && (mode === "league" || mode === "underground") && T.Game.can(m, "region", effRegion)) return;
          if (mode === "underground" && T.Underground && typeof T.Underground.why === "function" && T.Underground.why(m)) return;
        } catch {
        }
      }
      const from = String(m.lent?.from || friendObj?.uid || raw?.from || raw?.friendId || "friend");
      const resolvedFriend = friendObj || (FL && typeof FL.friendOf === "function" ? (() => {
        try {
          return FL.friendOf(from);
        } catch {
          return null;
        }
      })() : null);
      let friendName = String(m.lent?.name || resolvedFriend?.name || resolvedFriend?.pseudo || raw?.name || "");
      const monU = String(m.lent?.u || m.u || m.id);
      const uid = typeof m.uid === "string" && m.uid.startsWith("f:") ? m.uid : `f:${from}:${monU}`;
      if (seenUid.has(uid)) return;
      seenUid.add(uid);
      const meta = computeFriendLootMeta(T, m, from, resolvedFriend);
      out.push(Object.assign({}, m, {
        uid,
        lent: Object.assign({}, m.lent || {}, {
          from,
          name: (friendName || "\u597D\u53CB").split("#")[0],
          u: monU,
          pts: meta.pts,
          fpLv: meta.fpLv,
          lootMult: meta.lootMult,
          lootBonusPct: meta.lootBonusPct
        })
      }));
    };
    try {
      if (FL && typeof FL.offers === "function") {
        const offers = FL.offers() || [];
        for (const o of offers) pushOffer(o);
        if (out.length) return out;
      }
    } catch {
    }
    try {
      const raw = localStorage.getItem("pokecatch-cloud-friends");
      if (raw) {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.friends) ? parsed.friends : [];
        const maxLv = Number(T?.CONFIG?.MAX_LEVEL) || 100;
        for (const f of list) {
          if (!f || f.status && f.status !== "accepted") continue;
          const arr = f.lend || f.lends || f.mons || f.offers || [];
          const fid = String(f.uid || f.id || f.code || f.name || "f");
          const fname = String(f.name || f.pseudo || "\u597D\u53CB");
          for (const m of arr) {
            if (!m || !m.id) continue;
            const uKey = String(m.u || m.uid || m.id);
            const uid = typeof m.uid === "string" && m.uid.startsWith("f:") ? m.uid : `f:${fid}:${uKey}`;
            const copy = {
              uid,
              id: Number(m.id),
              level: Math.max(1, Math.min(maxLv, (Number(m.level) || 1) | 0)),
              xp: 0,
              shiny: !!m.shiny,
              ...m.shiny && m.sb >= 0 ? { sb: m.sb | 0 } : {},
              ...m.rank >= 1 && m.rank <= 5 ? { rank: m.rank | 0 } : {},
              ...m.taste ? { taste: m.taste } : {},
              lent: { from: fid, name: fname, u: uKey }
            };
            pushOffer(copy, f);
          }
        }
      }
    } catch {
    }
    return out;
  }
  function hydrateBorrowedCopies(T, teamUids) {
    try {
      const G = T?.Game;
      if (!G?.S || !Array.isArray(teamUids)) return;
      const lendsNeeded = teamUids.map(String).filter((u) => u.startsWith("f:"));
      if (!lendsNeeded.length) {
        try {
          T.FriendLend?.keep?.();
        } catch {
        }
        return;
      }
      if (!G.S.fl || typeof G.S.fl !== "object") G.S.fl = {};
      if (!G.S.fl.copies || typeof G.S.fl.copies !== "object") G.S.fl.copies = {};
      try {
        T.FriendLend?.keep?.();
      } catch {
      }
      const missing = lendsNeeded.filter((u) => !G.S.fl.copies[u]);
      if (missing.length) {
        const allLends = getFriendLends(T, { includeLocked: true });
        const byUid = new Map(allLends.map((m) => [String(m.uid), m]));
        for (const uid of missing) {
          const src = (typeof T.FriendLend?.mon === "function" ? T.FriendLend.mon(uid) : null) || byUid.get(uid);
          if (src) {
            G.S.fl.copies[uid] = {
              uid,
              id: Number(src.id),
              level: Number(src.level) || 100,
              xp: 0,
              shiny: !!src.shiny,
              ...src.shiny && src.sb >= 0 ? { sb: src.sb | 0 } : {},
              ...src.rank >= 1 && src.rank <= 5 ? { rank: src.rank | 0 } : {},
              ...src.taste ? { taste: src.taste } : {},
              lent: {
                from: String(src.lent?.from || uid.split(":")[1] || ""),
                name: String(src.lent?.name || ""),
                u: String(src.lent?.u || uid.split(":")[2] || "")
              }
            };
          }
        }
        try {
          T.FriendLend?.keep?.();
        } catch {
        }
      }
    } catch {
    }
  }
  async function refreshFriendsPool(T, { timeoutMs = 2500, cooldownMs = 15e3, force = false } = {}) {
    const now = Date.now();
    if (!force && now - _friendsLastRefresh < cooldownMs) {
      return { refreshed: false, skipped: "cooldown" };
    }
    _friendsLastRefresh = now;
    try {
      const fn = T && T.Cloud && T.Cloud.friends && typeof T.Cloud.friends.refresh === "function" ? T.Cloud.friends.refresh : null;
      if (!fn) return { refreshed: false, skipped: "no-api" };
      await Promise.race([
        Promise.resolve(fn.call(T.Cloud.friends)),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), timeoutMs))
      ]);
      emitEvent("friends-refreshed", { at: Date.now() });
      return { refreshed: true };
    } catch (e) {
      return { refreshed: false, error: e?.message || "timeout" };
    }
  }
  var domSleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function domWaitFor(fn, maxMs = 2e3) {
    const t0 = Date.now();
    while (Date.now() - t0 < maxMs) {
      try {
        const v = fn();
        if (v) return v;
      } catch {
      }
      await domSleep(40);
    }
    return null;
  }
  function domEscAttr(v) {
    return String(v || "").replace(/["\\]/g, "\\$&");
  }
  function domSetInputVal(inp, val) {
    if (!inp) return;
    try {
      const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
      if (desc && typeof desc.set === "function") desc.set.call(inp, String(val));
      else inp.value = String(val);
    } catch {
      inp.value = String(val);
    }
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    inp.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function domTap(el) {
    if (!el) return;
    try {
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const base = {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 7,
        pointerType: "mouse",
        isPrimary: true,
        button: 0,
        clientX: x,
        clientY: y
      };
      el.dispatchEvent(new PointerEvent("pointerdown", Object.assign({ buttons: 1 }, base)));
      el.dispatchEvent(new PointerEvent("pointerup", Object.assign({ buttons: 0 }, base)));
    } catch {
      try {
        el.click();
      } catch {
      }
    }
  }
  function domClickScreen(screenName) {
    try {
      const btn = document.querySelector(`#tabs [data-screen="${screenName}"], [data-screen="${screenName}"], [data-tab="${screenName}"]`);
      if (btn) {
        btn.click();
        return true;
      }
    } catch {
    }
    return false;
  }
  async function domOpenMapScreen() {
    if (document.querySelector("#screen-map.active")) return document.querySelector("#screen-map.active");
    const mapBtn = document.querySelector('#tabs [data-screen="map"], [data-screen="map"], #btn-map, [data-open-map], .adv-map-btn');
    if (mapBtn) mapBtn.click();
    else {
      domClickScreen("adventure");
      await domSleep(100);
      const inAdv = document.querySelector('#btn-map, [data-open-map], [data-screen="map"], .adv-map-btn');
      if (inAdv) inAdv.click();
    }
    return await domWaitFor(() => document.querySelector("#screen-map.active, #screen-map"), 1600);
  }
  async function domCloseEventPicker() {
    const modal = document.querySelector("#evt-pick.open");
    if (!modal) return;
    const clBtn = modal.querySelector('[data-evt-close], #evt-pick-close, .modal-close, [data-close], .close, button[aria-label*="\u5173\u95ED"], button[aria-label*="Close"]');
    if (clBtn) clBtn.click();
    else {
      modal.click();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    }
    await domWaitFor(() => !document.querySelector("#evt-pick.open"), 800);
  }
  function domMonSearchNames(T, uid) {
    const out = [];
    const push = (v) => {
      const s = String(v || "").trim();
      if (s && !out.includes(s)) out.push(s);
    };
    try {
      const m = T?.Game?.getMon?.(uid) || (T?.Game?.S?.mons || []).find((x) => x && String(x.uid) === String(uid)) || (getFriendLends(T, { includeLocked: true }) || []).find((x) => x && String(x.uid) === String(uid));
      if (!m) return out;
      const cn = monName(T, m.id);
      if (cn && !cn.startsWith("#")) {
        push(cn);
        push(cn.replace(/^超级|^原始/, "").replace(/（.*?）|\(.*?\)|[XY]$/g, "").trim());
      }
      const d = T?.Game?.DEX?.[m.id];
      if (d?.num != null) push(String(d.num));
      else if (Number(m.id) > 0 && Number(m.id) < 1e4) push(String(m.id));
      if (d?.name) push(d.name);
      const base = T?.FORMS?.baseOf?.(m.id);
      if (base) {
        push(monName(T, base));
        const bd = T?.Game?.DEX?.[base];
        if (bd?.num != null) push(String(bd.num));
        else if (Number(base) > 0 && Number(base) < 1e4) push(String(base));
        if (bd?.name) push(bd.name);
      }
    } catch {
    }
    return out;
  }
  async function domDismissOfflineModal() {
    try {
      const oc = document.querySelector(OFFICIAL_DOM.offlineModal);
      if (!oc) return;
      const btn = oc.querySelector(".oc-ok, [data-oc-ok], button");
      if (btn) {
        btn.click();
        await domSleep(80);
      }
    } catch {
    }
  }
  async function domFillEventPicker(T, teamUids, maxLen = 6) {
    await domDismissOfflineModal();
    const modal = document.querySelector(OFFICIAL_DOM.evtPickOpen);
    if (!modal) return { ok: false, picked: 0, total: 0, msg: "\u672A\u68C0\u6D4B\u5230\u9009\u5BA0\u5F39\u7A97" };
    const want = (teamUids || []).slice(0, maxLen).map(String);
    const shBtn = modal.querySelector("#evt-shiny.on");
    if (shBtn) {
      shBtn.click();
      await domSleep(45);
    }
    for (let i = 0; i < 10; i++) {
      const clr = modal.querySelector('#evt-active [data-clear="all"], #evt-active [data-clear]');
      if (!clr) break;
      clr.click();
      await domSleep(40);
    }
    const searchInp = modal.querySelector('#evt-search, input[type="search"], input[type="text"]');
    if (searchInp && searchInp.value) {
      domSetInputVal(searchInp, "");
      await domSleep(50);
    }
    const teamUidsNow = () => Array.from(modal.querySelectorAll("#evt-team .slot[data-uid], #evt-team [data-uid]")).map((x) => x.getAttribute("data-uid")).filter(Boolean);
    for (let guard = 0; guard < maxLen + 6; guard++) {
      const filled = modal.querySelector("#evt-team .slot[data-uid], #evt-team [data-uid]");
      if (!filled) break;
      const prevCnt = teamUidsNow().length;
      domTap(filled);
      await domWaitFor(() => teamUidsNow().length < prevCnt, 260);
      await domSleep(25);
    }
    const findPoolCell = (uid) => {
      const safe = domEscAttr(uid);
      return modal.querySelector(`#evt-pc .pc-cell:not(.evt-lock):not(.ug-out):not(.muted)[data-uid="${safe}"], #evt-lend .pc-cell:not(.evt-lock):not(.ug-out):not(.muted)[data-uid="${safe}"]`);
    };
    const findScrollHost = (isLend) => {
      const grid = modal.querySelector(isLend ? "#evt-lend" : "#evt-pc");
      let sc = grid;
      while (sc && !(sc.scrollHeight > sc.clientHeight + 8 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) {
        sc = sc.parentElement;
      }
      return sc && sc.scrollHeight > sc.clientHeight + 8 ? sc : null;
    };
    const scrollScanPool = async (uid, isLend, maxSteps = 28) => {
      const sc = findScrollHost(isLend);
      if (!sc) return findPoolCell(uid);
      const step = Math.max(160, Math.floor(sc.clientHeight * 0.7));
      let steps = 0;
      for (let y = 0; y <= sc.scrollHeight && steps < maxSteps; y += step, steps++) {
        sc.scrollTop = y;
        await domSleep(55);
        const hit = findPoolCell(uid);
        if (hit) return hit;
      }
      return findPoolCell(uid);
    };
    const tryPickList = async (uidsToPick) => {
      for (const uid of uidsToPick) {
        if (teamUidsNow().includes(uid)) continue;
        const isLend = /^f[l]?:/.test(uid);
        const wantTab = isLend ? "lend" : "pc";
        const tabBtn = modal.querySelector(`#evt-seg [data-tab="${wantTab}"]`);
        if (tabBtn && !tabBtn.classList.contains("on")) {
          tabBtn.click();
          await domSleep(140);
        }
        let cell = findPoolCell(uid);
        if (!cell && searchInp) {
          const names = domMonSearchNames(T, uid);
          for (const nm of names) {
            domSetInputVal(searchInp, nm);
            cell = await domWaitFor(() => findPoolCell(uid), 360);
            if (!cell) cell = await scrollScanPool(uid, isLend, 14);
            if (cell) break;
          }
        }
        if (!cell) {
          if (searchInp && searchInp.value) {
            domSetInputVal(searchInp, "");
            await domSleep(80);
          }
          cell = await scrollScanPool(uid, isLend, 60);
        }
        if (cell) {
          domTap(cell);
          const added = await domWaitFor(() => teamUidsNow().includes(uid), 380);
          if (!added) {
            try {
              cell.click();
            } catch {
            }
            await domSleep(60);
          }
        }
        if (searchInp && searchInp.value) {
          domSetInputVal(searchInp, "");
          await domSleep(55);
        }
      }
    };
    await tryPickList(want);
    let finalTeam = teamUidsNow();
    let finalSet = new Set(finalTeam);
    let missing = want.filter((u) => !finalSet.has(u));
    if (missing.length > 0 && missing.length < want.length) {
      await domSleep(80);
      await tryPickList(missing);
      finalTeam = teamUidsNow();
      finalSet = new Set(finalTeam);
      missing = want.filter((u) => !finalSet.has(u));
    }
    const matchedCount = want.length - missing.length;
    const ok = want.length > 0 && missing.length === 0 && finalTeam.length === want.length;
    const missingNames = missing.map((u) => {
      try {
        const m = T?.Game?.getMon?.(u) || (T?.Game?.S?.mons || []).find((x) => x && String(x.uid) === u);
        return m ? monName(T, m.id) : u;
      } catch {
        return u;
      }
    });
    return { ok, picked: matchedCount, actualCount: finalTeam.length, total: want.length, missing, missingNames };
  }
  async function openNativeMonDialogDom(T, uid) {
    if (!T || !uid) return { ok: false, msg: "\u672A\u627E\u5230\u76EE\u6807\u7CBE\u7075" };
    const uidStr = String(uid);
    const S = T.Game?.S || {};
    const inPension = (S.pension?.mons || []).some((sl) => sl?.mon && String(sl.mon.uid) === uidStr);
    const inMining = (S.under?.slots || []).some((sl) => (sl?.mons || []).some((m) => m && !m.lent && String(m.uid) === uidStr));
    const targetScreen = inPension ? "pension" : inMining ? "underground" : "team";
    domClickScreen(targetScreen);
    if (inMining) return { ok: true, msg: "\u8BE5\u7CBE\u7075\u6B63\u5728\u5730\u4E0B\u6316\u77FF\u4E2D\uFF0C\u5DF2\u5207\u81F3\u5730\u4E0B\u63A2\u9669\u754C\u9762" };
    const safe = domEscAttr(uidStr);
    const findCell = () => inPension ? document.querySelector(`#screen-pension [data-uid="${safe}"]`) : document.querySelector(`#team-slots .slot[data-uid="${safe}"]`) || document.querySelector(`#pc-grid .pc-cell[data-uid="${safe}"]`) || document.querySelector(`#screen-team [data-uid="${safe}"]`);
    await domSleep(140);
    let hit = findCell();
    const qInp = !hit && !inPension ? document.querySelector("#pc-search") : null;
    if (!hit && qInp) {
      const mon = T.Game?.getMon?.(uidStr) || (S.mons || []).find((m) => m && String(m.uid) === uidStr);
      const shBtn = document.querySelector("#pc-shiny.on");
      if (shBtn && mon && !mon.shiny) shBtn.click();
      const fvBtn = document.querySelector("#pc-fav.on");
      if (fvBtn && mon && !mon.fav) fvBtn.click();
      const names = domMonSearchNames(T, uidStr);
      for (const nm of names) {
        domSetInputVal(qInp, nm);
        await domSleep(100);
        hit = findCell();
        if (hit) break;
      }
    }
    if (hit) {
      hit.click();
      if (qInp && qInp.value) setTimeout(() => domSetInputVal(qInp, ""), 120);
      return { ok: true, msg: "\u5DF2\u6253\u5F00\u6E38\u620F\u539F\u751F\u7CBE\u7075\u5361" };
    }
    if (qInp && qInp.value) domSetInputVal(qInp, "");
    return { ok: false, msg: "\u5DF2\u5207\u81F3\u7CBE\u7075\u754C\u9762\uFF0C\u672A\u76F4\u63A5\u5B9A\u4F4D\u5230\u5361\u7247\uFF0C\u8BF7\u8F7B\u70B9\u5BF9\u5E94\u7CBE\u7075" };
  }
  async function executeDomSellBatch(planList, onProgress) {
    const res = { done: [], failed: null, earned: 0, totalSold: 0 };
    if (!Array.isArray(planList) || !planList.length) return res;
    try {
      domClickScreen("shop");
      await domSleep(100);
      const secShop = document.querySelector('[data-sh-sec="shop"]');
      if (secShop && !secShop.classList.contains("on")) {
        secShop.click();
        await domSleep(70);
      }
      const sellTab = await domWaitFor(() => document.querySelector('[data-sh-mode="sell"]'), 900);
      if (sellTab && !sellTab.classList.contains("on")) {
        sellTab.click();
        await domSleep(100);
      }
      await domWaitFor(() => document.querySelector("#shop-grid .sh-item.sh-sell"), 1e3);
      for (let i = 0; i < planList.length; i++) {
        const item = planList[i];
        if (!item || !item.key || !(item.sellCount > 0)) continue;
        if (onProgress) {
          try {
            onProgress(i + 1, planList.length, item.name || item.key);
          } catch {
          }
        }
        const sel = `#shop-grid .sh-item.sh-sell[data-id="${domEscAttr(item.key)}"]`;
        const card = document.querySelector(sel);
        if (!card) continue;
        const haveEl = card.querySelector(".have");
        const liveHave = haveEl ? parseInt(String(haveEl.textContent || "").replace(/[^\d]/g, ""), 10) || 0 : 0;
        const keepN = Math.max(0, Math.floor(Number(item.keepCount) || 0));
        const realQty = liveHave > 0 ? Math.min(Number(item.sellCount) || 0, Math.max(0, liveHave - keepN)) : Number(item.sellCount) || 0;
        if (!(realQty > 0)) continue;
        if (keepN === 0 && liveHave > 0 && realQty >= liveHave) {
          const allBtn = card.querySelector(".sh-all");
          if (allBtn) allBtn.click();
        } else {
          const qtyInp = card.querySelector(".sh-qty");
          if (qtyInp) domSetInputVal(qtyInp, realQty);
        }
        const sellBtn = card.querySelector("button.sell, .sell");
        if (!sellBtn || sellBtn.disabled) {
          res.failed = item.name || item.key;
          break;
        }
        sellBtn.click();
        const unitPrice = item.sellCount > 0 ? (Number(item.subtotal) || 0) / item.sellCount : 0;
        res.done.push({ key: item.key, name: item.name, qty: realQty });
        res.totalSold += realQty;
        res.earned += Math.round(realQty * unitPrice);
        for (let w = 0; w < 12; w++) {
          await domSleep(40);
          const curCard = document.querySelector(sel);
          if (!curCard) break;
          const curH = parseInt(String(curCard.querySelector(".have")?.textContent || "").replace(/[^\d]/g, ""), 10) || 0;
          if (liveHave > 0 && curH < liveHave) break;
        }
      }
      setTimeout(() => refreshIsolatedSaveIfNeeded(), 200);
    } catch (e) {
      res.failed = e?.message || "\u51FA\u552E\u5F02\u5E38";
    }
    return res;
  }
  async function launchRaidZone(T, { zoneId, tier, teamUids, refreshFriends = true }) {
    if (_isolated) refreshIsolatedSaveIfNeeded();
    const guard = assertLaunchableTeam(T, teamUids, { mode: "battle", maxLen: 6, zoneId: Number(zoneId), checkElite: true });
    if (!guard.ok) return { ok: false, started: false, msg: guard.reason };
    if (refreshFriends) {
      refreshFriendsPool(T, { timeoutMs: 2500, cooldownMs: 15e3 }).catch(() => {
      });
    }
    if (_isolated) {
      try {
        await domDismissOfflineModal();
        const zObj = T?.LegendZones?.get?.(Number(zoneId));
        const isMega2 = !!zObj?.mega;
        const isChroma = Number(tier) === 6 && !isMega2;
        let picked = 0, total = guard.valid.length, started = false, fillOk = false, missingNames = [];
        if (isMega2) {
          domClickScreen("raid");
          const mrCard = await domWaitFor(() => document.querySelector(`${OFFICIAL_DOM.megaDrawer}, ${OFFICIAL_DOM.megaTeamBtn}`), 1600);
          if (mrCard && mrCard.matches(OFFICIAL_DOM.megaDrawer)) {
            mrCard.click();
            await domSleep(140);
          }
          const editBtn = await domWaitFor(() => document.querySelector(OFFICIAL_DOM.megaTeamBtn), 1400);
          if (editBtn && total) {
            editBtn.click();
            if (await domWaitFor(() => document.querySelector(OFFICIAL_DOM.evtPickOpen), 1500)) {
              const r = await domFillEventPicker(T, guard.valid, 6);
              picked = r.picked;
              fillOk = !!r.ok;
              missingNames = r.missingNames || [];
              if (fillOk) {
                await domCloseEventPicker();
                await domSleep(100);
              }
            }
          }
          const goBtn = document.querySelector(OFFICIAL_DOM.megaGoBtn);
          if (goBtn && fillOk) {
            goBtn.click();
            started = true;
          }
        } else {
          const mapEl = await domOpenMapScreen();
          if (mapEl) {
            if (zObj?.region) {
              const rgBtn = mapEl.querySelector(OFFICIAL_DOM.mapRegionBtn(domEscAttr(zObj.region)));
              if (rgBtn && !rgBtn.classList.contains("active")) {
                rgBtn.click();
                await domSleep(140);
              }
            }
            const zRow = await domWaitFor(() => mapEl.querySelector(OFFICIAL_DOM.mapZoneRow(Number(zoneId))), 1200);
            if (zRow) {
              zRow.click();
              await domSleep(140);
            }
            const zoneViewBtn = document.querySelector(OFFICIAL_DOM.lzViewZone);
            if (zoneViewBtn && !zoneViewBtn.classList.contains("on") && !zoneViewBtn.classList.contains("active")) {
              zoneViewBtn.click();
              await domSleep(100);
            }
            const teamSel = isChroma ? OFFICIAL_DOM.lzTeamChroma(Number(zoneId)) : OFFICIAL_DOM.lzTeamTier(Number(zoneId), Number(tier) || 1);
            const editBtn = await domWaitFor(() => document.querySelector(teamSel), 1400);
            if (editBtn && total) {
              editBtn.click();
              if (await domWaitFor(() => document.querySelector(OFFICIAL_DOM.evtPickOpen), 1500)) {
                const r = await domFillEventPicker(T, guard.valid, 6);
                picked = r.picked;
                fillOk = !!r.ok;
                missingNames = r.missingNames || [];
                if (fillOk) {
                  await domCloseEventPicker();
                  await domSleep(120);
                }
              }
            }
            const goBtn = document.querySelector(OFFICIAL_DOM.mapGoBtn);
            if (goBtn && fillOk) {
              goBtn.click();
              started = true;
            }
          }
        }
        setTimeout(() => refreshIsolatedSaveIfNeeded(true), 260);
        if (started) return { ok: true, started: true, isolated: true, msg: `\u2713 \u624B\u673A\u7AEF\u5DF2\u914D\u9F50 ${picked}/${total} \u5BA0\u5E76\u5207\u53BB\u5F00\u6253\uFF01` };
        if (fillOk) return { ok: true, started: false, isolated: true, msg: `\u2713 \u5DF2\u914D\u9F50 ${picked}/${total} \u5BA0\u63A8\u8350\u9635\u5BB9\uFF0C\u8BF7\u70B9\u51FB\u6E38\u620F\u5185\u300C\u51FA\u53D1/\u6311\u6218\u300D` };
        if (picked > 0) {
          const missTxt = missingNames.length ? `\uFF08\u7F3A\uFF1A${missingNames.join("\u3001")}\uFF09` : "";
          return { ok: false, started: false, isolated: true, msg: `\u26A0 \u4EC5\u9009\u4E0A ${picked}/${total} \u5BA0${missTxt}\uFF0C\u5DF2\u4E2D\u6B62\u81EA\u52A8\u5F00\u6253\u4EE5\u9632\u5C11\u6253\u591A\uFF0C\u8BF7\u5728\u9009\u5BA0\u7A97\u8865\u9F50\u540E\u624B\u52A8\u51FA\u53D1` };
        }
        return { ok: false, started: false, isolated: true, msg: "\u5DF2\u5207\u81F3\u76EE\u6807\u533A\u57DF\uFF0C\u672A\u80FD\u81EA\u52A8\u6253\u5F00\u8BE5\u96BE\u5EA6\u7F16\u961F\u5F39\u7A97\uFF0C\u8BF7\u624B\u52A8\u70B9\u5F00\u7F16\u961F\u540E\u518D\u8BD5" };
      } catch (e) {
        return { ok: false, started: false, isolated: true, msg: e?.message || "\u624B\u673A\u7AEF\u5207\u53BB\u6253\u5931\u8D25" };
      }
    }
    try {
      const G = T.Game, A = T.Adventure;
      if (!G || !A || !G.S) return { ok: false, msg: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
      const cleanUids = guard.valid;
      if (cleanUids.length) {
        if (!G.S.eventTeams) G.S.eventTeams = {};
        const teamKey = "zone:" + zoneId;
        G.S.eventTeams[teamKey] = cleanUids;
        if (G.S.teamAway && teamKey in G.S.teamAway) delete G.S.teamAway[teamKey];
        hydrateBorrowedCopies(T, cleanUids);
        if (typeof G.save === "function") G.save();
        if (typeof G.eliteTeam === "function" && typeof G.eventTeam === "function") {
          const realTeam = G.eliteTeam(G.eventTeam(teamKey));
          if (Array.isArray(realTeam) && realTeam.length < cleanUids.length) {
            return { ok: false, started: false, msg: `\u26A0 \u5B98\u670D\u5B9E\u9645\u4EC5\u63A5\u53D7 ${realTeam.length}/${cleanUids.length} \u5BA0\uFF08\u53EF\u80FD\u8DE8\u533A\u6216\u4E92\u65A5\uFF09\uFF0C\u5DF2\u62E6\u622A\u5F00\u6253\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF01` };
          }
        }
      }
      const alreadyInZone = G.S.adv?.zone?.id === Number(zoneId);
      if (alreadyInZone) G.S.road = null;
      if (typeof T.Screens?.adventure?.goZone === "function") {
        T.Screens.adventure.goZone(Number(zoneId), Number(tier) || 0);
        if (alreadyInZone && typeof G.healTeam === "function") G.healTeam();
        if (typeof G.save === "function") G.save();
        return { ok: true, started: true, msg: `\u5DF2\u914D\u9F50 ${cleanUids.length} \u5BA0\u5207\u53BB\u6253\uFF0C\u5E76\u540E\u53F0\u5237\u65B0\u597D\u53CB\u6C60` };
      }
      if (typeof A.startZone === "function") {
        const started = A.startZone(Number(zoneId), Number(tier) || 0);
        if (started && typeof T.App?.show === "function") T.App.show("adventure");
        if (typeof G.save === "function") G.save();
        return { ok: !!started, started: !!started, msg: started ? "\u5DF2\u81EA\u52A8\u4E0A\u9635\u5E76\u5237\u65B0\u597D\u53CB\u6C60" : "\u5DF2\u914D\u597D\u9635\u5BB9\uFF08\u5F53\u524D\u533A\u57DF\u6682\u4E0D\u53EF\u76F4\u63A5\u8FDB\u5165\uFF09" };
      }
      return { ok: true, msg: "\u5DF2\u5199\u5165\u63A8\u8350\u9635\u5BB9" };
    } catch (e) {
      return { ok: false, msg: e?.message || "\u4E0A\u9635\u5931\u8D25" };
    }
  }
  async function launchLeagueBattle(T, { reg, tier, teamUids, refreshFriends = true }) {
    if (_isolated) refreshIsolatedSaveIfNeeded();
    const guard = assertLaunchableTeam(T, teamUids, { mode: "battle", maxLen: 6, region: String(reg), checkElite: true });
    if (!guard.ok) return { ok: false, started: false, msg: guard.reason };
    if (refreshFriends) {
      refreshFriendsPool(T, { timeoutMs: 2500, cooldownMs: 15e3 }).catch(() => {
      });
    }
    if (_isolated) {
      try {
        await domDismissOfflineModal();
        const mapEl = await domOpenMapScreen();
        let picked = 0, total = guard.valid.length, started = false, fillOk = false, missingNames = [];
        if (mapEl) {
          const rgBtn = mapEl.querySelector(OFFICIAL_DOM.mapRegionBtn(domEscAttr(reg)));
          if (rgBtn && !rgBtn.classList.contains("active")) {
            rgBtn.click();
            await domSleep(140);
          }
          const lRow = await domWaitFor(() => mapEl.querySelector(OFFICIAL_DOM.mapLeagueRow), 1200);
          if (lRow) {
            lRow.click();
            await domSleep(140);
          }
          const eliteViewBtn = await domWaitFor(() => document.querySelector(OFFICIAL_DOM.lgViewElite), 1e3);
          if (eliteViewBtn && !eliteViewBtn.classList.contains("on") && !eliteViewBtn.classList.contains("active")) {
            eliteViewBtn.click();
            await domSleep(140);
          }
          const editBtn = await domWaitFor(() => document.querySelector(OFFICIAL_DOM.lgTeamBtn(domEscAttr(reg))), 1400);
          if (editBtn && total) {
            editBtn.click();
            if (await domWaitFor(() => document.querySelector(OFFICIAL_DOM.evtPickOpen), 1500)) {
              const r = await domFillEventPicker(T, guard.valid, 6);
              picked = r.picked;
              fillOk = !!r.ok;
              missingNames = r.missingNames || [];
              if (fillOk) {
                await domCloseEventPicker();
                await domSleep(120);
              }
            }
          }
          const goBtn = document.querySelector(OFFICIAL_DOM.lgGoBtn);
          if (goBtn && fillOk) {
            goBtn.click();
            started = true;
          }
        }
        setTimeout(() => refreshIsolatedSaveIfNeeded(true), 260);
        if (started) return { ok: true, started: true, isolated: true, msg: `\u2713 \u624B\u673A\u7AEF\u5DF2\u914D\u9F50 ${picked}/${total} \u5BA0\u5E76\u5207\u53BB\u6311\u6218\u5730\u533A\u8054\u76DF\uFF01` };
        if (fillOk) return { ok: true, started: false, isolated: true, msg: `\u2713 \u5DF2\u914D\u9F50 ${picked}/${total} \u5BA0\u5730\u533A\u8054\u76DF\u9635\u5BB9\uFF0C\u8BF7\u70B9\u51FB\u6E38\u620F\u5185\u300C\u6311\u6218\u300D` };
        if (picked > 0) {
          const missTxt = missingNames.length ? `\uFF08\u7F3A\uFF1A${missingNames.join("\u3001")}\uFF09` : "";
          return { ok: false, started: false, isolated: true, msg: `\u26A0 \u4EC5\u9009\u4E0A ${picked}/${total} \u5BA0${missTxt}\uFF0C\u5DF2\u4E2D\u6B62\u81EA\u52A8\u5F00\u6253\u4EE5\u9632\u5C11\u6253\u591A\uFF0C\u8BF7\u5728\u9009\u5BA0\u7A97\u8865\u9F50\u540E\u624B\u52A8\u51FA\u53D1` };
        }
        return { ok: false, started: false, isolated: true, msg: "\u5DF2\u5207\u81F3\u5730\u533A\u8054\u76DF\u7CBE\u82F1\u754C\u9762\uFF0C\u8BF7\u70B9\u5F00\u7F16\u961F\u540E\u518D\u8BD5" };
      } catch (e) {
        return { ok: false, started: false, isolated: true, msg: e?.message || "\u624B\u673A\u7AEF\u5730\u533A\u8054\u76DF\u4E0A\u9635\u5931\u8D25" };
      }
    }
    try {
      const G = T.Game, A = T.Adventure;
      if (!G || !A || !G.S) return { ok: false, msg: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
      const cleanUids = guard.valid;
      if (cleanUids.length) {
        if (!G.S.eventTeams) G.S.eventTeams = {};
        const teamKey = "league:" + reg;
        G.S.eventTeams[teamKey] = cleanUids;
        if (G.S.teamAway && teamKey in G.S.teamAway) delete G.S.teamAway[teamKey];
        hydrateBorrowedCopies(T, cleanUids);
        if (typeof G.save === "function") G.save();
        if (typeof G.eliteTeam === "function" && typeof G.eventTeam === "function") {
          const realTeam = G.eliteTeam(G.eventTeam(teamKey));
          if (Array.isArray(realTeam) && realTeam.length < cleanUids.length) {
            return { ok: false, started: false, msg: `\u26A0 \u5B98\u670D\u5B9E\u9645\u4EC5\u63A5\u53D7 ${realTeam.length}/${cleanUids.length} \u5BA0\uFF0C\u5DF2\u62E6\u622A\u5F00\u6253\uFF0C\u8BF7\u91CD\u65B0\u626B\u63CF\uFF01` };
          }
        }
      }
      const alreadyInLeague = G.S.adv?.league?.reg === String(reg);
      if (alreadyInLeague) G.S.road = null;
      if (typeof T.Screens?.adventure?.goLeague === "function") {
        T.Screens.adventure.goLeague(String(reg), Number(tier) || 1);
        if (alreadyInLeague && typeof G.healTeam === "function") G.healTeam();
        if (typeof G.save === "function") G.save();
        return { ok: true, started: true, msg: `\u5DF2\u914D\u9F50 ${cleanUids.length} \u5BA0\u5207\u53BB\u6253\u5730\u533A\u8054\u76DF\uFF0C\u5E76\u540E\u53F0\u5237\u65B0\u597D\u53CB\u6C60` };
      }
      if (typeof A.startLeague === "function") {
        const ok = A.startLeague(String(reg), Number(tier) || 1);
        if (ok && typeof T.App?.show === "function") T.App.show("adventure");
        if (typeof G.save === "function") G.save();
        return { ok: !!ok, started: !!ok, msg: ok ? "\u5DF2\u5207\u53BB\u6253\u5730\u533A\u8054\u76DF\u6218" : "\u8BE5\u5730\u533A\u8054\u76DF\u9636\u4F4D\u5C1A\u672A\u89E3\u9501" };
      }
      return { ok: false, msg: "\u5730\u533A\u8054\u76DF\u542F\u52A8\u63A5\u53E3\u4E0D\u53EF\u7528" };
    } catch (e) {
      return { ok: false, msg: e?.message || "\u5730\u533A\u8054\u76DF\u4E0A\u9635\u5931\u8D25" };
    }
  }
  function syncPendingUgFroms() {
    if (_ugSyncBusy || !_pendingFromWant.size || typeof document === "undefined") {
      return { synced: 0, remaining: _pendingFromWant.size };
    }
    _ugSyncBusy = true;
    let synced = 0;
    try {
      const ugRoot = document.querySelector("#ug-root, #screen-underground") || document;
      const expTab = ugRoot.querySelector(OFFICIAL_DOM.ugExpTab);
      if (expTab && !expTab.classList.contains("on") && !expTab.classList.contains("active")) {
        expTab.click();
      }
      let firstBayEl = null;
      for (const [bayIdx, startFloor] of Array.from(_pendingFromWant.entries())) {
        const sel = ugRoot.querySelector(OFFICIAL_DOM.ugFromSelect(bayIdx));
        if (!sel) continue;
        const ok = applyNativeSelectFloor(sel, bayIdx, startFloor);
        const liveSel = ugRoot.querySelector(OFFICIAL_DOM.ugFromSelect(bayIdx)) || sel;
        const domOk = String(liveSel.value) === String(startFloor);
        const savedOk = readSavedUgFrom(bayIdx) === Number(startFloor);
        if (ok || domOk && savedOk) {
          _pendingFromWant.delete(bayIdx);
          _filledBayExpect.set(bayIdx, { start: Math.max(1, Number(startFloor) || 1), at: Date.now() });
          synced++;
        }
        const bayEl = ugRoot.querySelector(OFFICIAL_DOM.ugBay(bayIdx));
        if (bayEl && !firstBayEl) firstBayEl = bayEl;
      }
      if (firstBayEl && typeof firstBayEl.scrollIntoView === "function") {
        firstBayEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch {
    } finally {
      _ugSyncBusy = false;
    }
    return { synced, remaining: _pendingFromWant.size };
  }
  function armUgFromSync(items) {
    const now = Date.now();
    for (const it of items) {
      const bayIdx = Number(it.bay) || 0;
      const startFloor = Math.max(1, Number(it.start) || 1);
      _pendingFromWant.set(bayIdx, startFloor);
      _filledBayExpect.set(bayIdx, { start: startFloor, at: now });
    }
    syncPendingUgFroms();
  }
  async function prepareAllUndergroundBays(T, items) {
    if (_isolated) refreshIsolatedSaveIfNeeded();
    const list = Array.isArray(items) ? items.filter((x) => x && x.bay != null && Array.isArray(x.teamUids)) : [];
    if (!list.length) return { ok: false, msg: "\u5F53\u524D\u65E0\u5F85\u586B\u5165\u5751\u4F4D" };
    const occ = getUndergroundOccupancy(T);
    const blockedClaim = list.filter((it) => occ.claimableSlots.some((sl) => Number(sl.bay) === Number(it.bay)));
    if (blockedClaim.length) {
      return {
        ok: false,
        msg: `\u69FD${blockedClaim.map((x) => Number(x.bay) + 1).join("/")} \u5DF2\u5B8C\u6210\u5F85\u9886\u53D6\uFF0C\u8BF7\u5148\u70B9\u51FB\u6E38\u620F\u5185\u300C\u9886\u53D6\u300D\u540E\u518D\u70B9\u586B\u5165\uFF01`
      };
    }
    for (const it of list) {
      const g = assertLaunchableTeam(T, it.teamUids, { mode: "underground", maxLen: 3 });
      if (!g.ok) return { ok: false, msg: `\u69FD${Number(it.bay) + 1}\uFF1A${g.reason}` };
    }
    if (_isolated) {
      try {
        await domDismissOfflineModal();
        domClickScreen("underground");
        await domWaitFor(() => document.querySelector('#ug-root .ug-bay[data-bay], #ug-root [data-ug-tab="exp"]'), 2200);
        const expTab = document.querySelector(OFFICIAL_DOM.ugExpTab);
        if (expTab && !expTab.classList.contains("on") && !expTab.classList.contains("active")) {
          expTab.click();
          await domSleep(120);
        }
        await domWaitFor(() => document.querySelector("#ug-root .ug-bay[data-bay]"), 1600);
        armUgFromSync(list);
        await domSleep(80);
        let filledBays = 0;
        const partialBays = [];
        for (const it of list) {
          const bayIdx = Number(it.bay) || 0;
          const startFloor = Math.max(1, Number(it.start) || 1);
          const slotBtn = document.querySelector(`${OFFICIAL_DOM.ugSlotBtn(bayIdx)}, [data-ug-slot="${bayIdx}.0"], [data-ug-slot^="${bayIdx}."]`);
          if (!slotBtn) continue;
          slotBtn.click();
          const modal = await domWaitFor(() => document.querySelector(OFFICIAL_DOM.evtPickOpen), 1500);
          if (!modal) continue;
          await domSleep(80);
          const evtGo = modal.querySelector("#evt-go");
          const modalSel = modal.querySelector("#evt-go select[data-ug-from], select[data-ug-from]");
          if (modalSel) {
            applyNativeSelectFloor(modalSel, bayIdx, startFloor);
            if (readSavedUgFrom(bayIdx) !== startFloor && evtGo && typeof evtGo.onchange === "function") {
              try {
                evtGo.onchange({ target: modalSel, currentTarget: evtGo });
              } catch {
              }
            }
            await domSleep(45);
          }
          const r = await domFillEventPicker(T, it.teamUids, 3);
          if (r.ok) filledBays++;
          else partialBays.push(`\u69FD${bayIdx + 1}(\u4EC5\u9009\u4E2D${r.picked}/${r.total}\u53EA)`);
          await domCloseEventPicker();
          await domSleep(130);
        }
        armUgFromSync(list);
        await domSleep(80);
        syncPendingUgFroms();
        for (const it of list) {
          const bayIdx = Number(it.bay) || 0;
          const startFloor = Math.max(1, Number(it.start) || 1);
          if (readSavedUgFrom(bayIdx) !== startFloor) {
            await syncBayFromViaPicker(bayIdx, startFloor);
          }
        }
        _pendingFromWant.clear();
        const verifiedFroms = list.filter((it) => readSavedUgFrom(Number(it.bay) || 0) === Math.max(1, Number(it.start) || 1)).length;
        setTimeout(() => refreshIsolatedSaveIfNeeded(true), 250);
        const partialNote = partialBays.length ? `\uFF1B\u672A\u9009\u6EE1\uFF1A${partialBays.join("\u3001")}` : "";
        return {
          ok: filledBays === list.length && verifiedFroms === list.length,
          isolated: true,
          filledBays,
          syncedFroms: verifiedFroms,
          msg: filledBays > 0 ? verifiedFroms === list.length && !partialBays.length ? `\u2713 \u624B\u673A\u771F DOM \u5DF2\u5B8C\u6574\u586B\u5165 ${filledBays}/${list.length} \u5751\u5E76\u6838\u9A8C\u8D77\u8DF3\u5C42\u843D\u76D8\uFF0C\u6838\u5BF9\u540E\u8BF7\u6309\u69FD\u4F4D\u987A\u5E8F\u70B9\u300C\u51FA\u53D1\u300D` : `\u26A0 \u5DF2\u586B\u5165 ${filledBays}/${list.length} \u5751\uFF08\u8D77\u8DF3\u5C42\u843D\u76D8 ${verifiedFroms}/${list.length}${partialNote}\uFF09\uFF0C\u8BF7\u6838\u5BF9\u540E\u518D\u51FA\u53D1` : `\u586B\u5165\u672A\u5B8C\u6210${partialNote}\uFF0C\u8BF7\u8F7B\u70B9\u7A7A\u95F2\u5751\u4F4D\u540E\u518D\u91CD\u8BD5`
        };
      } catch (e) {
        return { ok: false, isolated: true, msg: e?.message || "\u624B\u673A\u7AEF\u586B\u5165\u5931\u8D25" };
      }
    }
    try {
      const G = T.Game;
      if (!G || !G.S) return { ok: false, msg: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
      if (!G.S.eventTeams) G.S.eventTeams = {};
      const slotsMax = occ.slotsMax;
      const allNewUids = /* @__PURE__ */ new Set();
      const targetBays = new Set(list.map((x) => Number(x.bay) || 0));
      for (const it of list) {
        for (const u of (it.teamUids || []).slice(0, 3)) allNewUids.add(String(u));
      }
      for (let b = 0; b < slotsMax; b++) {
        if (targetBays.has(b)) continue;
        const k = "under:" + b;
        const arr = G.S.eventTeams[k];
        if (Array.isArray(arr)) {
          for (let i = arr.length - 1; i >= 0; i--) {
            if (allNewUids.has(String(arr[i]))) arr.splice(i, 1);
          }
        }
      }
      for (const it of list) {
        const bayIdx = Number(it.bay) || 0;
        const team = it.teamUids.slice(0, 3).map(String);
        if (typeof G.eventTeam === "function") {
          try {
            const ref = G.eventTeam("under:" + bayIdx);
            if (Array.isArray(ref)) ref.splice(0, ref.length, ...team);
            else G.S.eventTeams["under:" + bayIdx] = team;
          } catch {
            G.S.eventTeams["under:" + bayIdx] = team;
          }
        } else {
          G.S.eventTeams["under:" + bayIdx] = team;
        }
      }
      hydrateBorrowedCopies(T, Array.from(allNewUids));
      if (typeof G.save === "function") G.save();
      try {
        if (typeof T.App?.show === "function") T.App.show("underground");
      } catch {
      }
      try {
        if (typeof T.App?.refresh === "function") T.App.refresh();
      } catch {
      }
      if (typeof document !== "undefined") {
        const expTabNow = document.querySelector(`#ug-root ${OFFICIAL_DOM.ugExpTab}, ${OFFICIAL_DOM.ugExpTab}`);
        if (expTabNow && !expTabNow.classList.contains("on") && !expTabNow.classList.contains("active")) {
          expTabNow.click();
        }
        await domWaitFor(() => list.every((it) => document.querySelector(`#ug-root ${OFFICIAL_DOM.ugFromSelect(Number(it.bay) || 0)}, ${OFFICIAL_DOM.ugFromSelect(Number(it.bay) || 0)}`)), 600);
        armUgFromSync(list);
        await domSleep(80);
        syncPendingUgFroms();
        const hadCorruptFrom = isPcUgFromCorrupted();
        if (hadCorruptFrom) sanitizePcUgFromStorage();
        if (!hadCorruptFrom) {
          for (const it of list) {
            const bayIdx = Number(it.bay) || 0;
            const startFloor = Math.max(1, Number(it.start) || 1);
            if (readSavedUgFrom(bayIdx) !== startFloor) {
              const ok2 = await syncBayFromViaPicker(bayIdx, startFloor);
              if (ok2) {
                _pendingFromWant.delete(bayIdx);
                _filledBayExpect.set(bayIdx, { start: startFloor, at: Date.now() });
              }
            }
          }
        }
        _pendingFromWant.clear();
      } else if (typeof localStorage !== "undefined") {
        try {
          let parsed = null;
          try {
            parsed = JSON.parse(localStorage.getItem("pc-ug-from") || "{}");
          } catch {
            parsed = null;
          }
          const cur = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
          for (const it of list) cur[String(Number(it.bay) || 0)] = Math.max(1, Number(it.start) || 1);
          localStorage.setItem("pc-ug-from", JSON.stringify(cur));
        } catch {
        }
      }
      if (typeof T.App?.refresh === "function") {
        try {
          T.App.refresh();
        } catch {
        }
      }
      const unverified = list.filter((it) => readSavedUgFrom(Number(it.bay) || 0) !== Math.max(1, Number(it.start) || 1));
      const bayDesc = list.length === 1 ? `\u69FD${(Number(list[0].bay) || 0) + 1}\uFF08${list[0].start}F\uFF09` : `${list.length} \u4E2A\u5751\u4F4D\uFF08${list.map((x) => `\u69FD${(Number(x.bay) || 0) + 1}:${x.start}F`).join("\u3001")}\uFF09`;
      if (unverified.length > 0 && typeof T.Underground?.send === "function") {
        const healedNow = sanitizePcUgFromStorage().healed;
        for (const it of unverified) {
          _filledBayExpect.set(Number(it.bay) || 0, { start: Math.max(1, Number(it.start) || 1), at: Date.now() });
        }
        return {
          ok: true,
          pendingFromCount: 0,
          tier3Armed: true,
          msg: healedNow ? `\u2713 \u5DF2\u81EA\u52A8\u51C0\u5316\u65E7\u7248\u5F02\u5E38\u7F13\u5B58 pc-ug-from\uFF01\u672C\u6B21\u76F4\u63A5\u70B9\u7EA2\u8272\u300C\u51FA\u53D1\u300D\u5373\u53EF\u6309\u76EE\u6807\u5C42\u7CBE\u51C6\u53D1\u8F66\uFF08\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5373\u53EF\u5F7B\u5E95\u6062\u590D\u539F\u751F\u300C\u5956\u52B1\xD7\u300D\u5FBD\u7AE0\uFF09` : `\u2713 \u5DF2\u586B\u5165 ${bayDesc} \u9635\u5BB9\u5E76\u9501\u5B9A\u76EE\u6807\u8D77\u8DF3\u5C42\uFF0C\u6838\u5BF9\u540E\u76F4\u63A5\u70B9\u6E38\u620F\u5185\u7EA2\u8272\u300C\u51FA\u53D1\u300D\u5373\u53EF\u6309\u76EE\u6807\u5C42\u7CBE\u786E\u53D1\u8F66\uFF01`
        };
      }
      if (unverified.length > 0) {
        const badDesc = unverified.map((x) => `\u69FD${(Number(x.bay) || 0) + 1}(\u76EE\u6807${x.start}F)`).join("\u3001");
        return {
          ok: true,
          pendingFromCount: unverified.length,
          msg: `\u26A0 \u9635\u5BB9\u5DF2\u586B\u5165\uFF0C\u4F46 ${badDesc} \u8D77\u8DF3\u5C42\u672A\u540C\u6B65\uFF0C\u8BF7\u5148\u5728\u4E0B\u62C9\u6846\u5207\u5230\u5176\u4ED6\u5C42\u518D\u5207\u56DE\u76EE\u6807\u5C42\u540E\u70B9\u51FA\u53D1`
        };
      }
      return {
        ok: true,
        pendingFromCount: 0,
        msg: `\u2713 \u5DF2\u5C06 ${bayDesc} \u9635\u5BB9\u4E0E\u8D77\u8DF3\u5C42\u540C\u6B65\u843D\u76D8\uFF0C\u6838\u5BF9\u540E\u8BF7\u76F4\u63A5\u70B9\u6E38\u620F\u5185\u300C\u51FA\u53D1\u300D`
      };
    } catch (e) {
      return { ok: false, msg: e?.message || "\u586B\u5165\u5931\u8D25" };
    }
  }
  async function prepareUndergroundBay(T, { bay, teamUids, start }) {
    return prepareAllUndergroundBays(T, [{ bay, teamUids, start }]);
  }
  function goAdventureChapter(T, ch) {
    const targetCh = Number(ch);
    if (!Number.isFinite(targetCh) || targetCh < 0) return { ok: false, msg: "\u672A\u627E\u5230\u76EE\u6807\u7AE0\u8282" };
    const chTitle = T?.STORY?.CHAPTERS?.[targetCh]?.name || `\u7B2C ${targetCh + 1} \u7AE0`;
    if (_isolated) {
      (async () => {
        const mapEl = await domOpenMapScreen();
        if (!mapEl) return;
        let row = mapEl.querySelector(`.mp-row[data-ch="${targetCh}"]`);
        if (!row && T?.STORY?.regionOf) {
          const reg = T.STORY.regionOf(targetCh);
          if (reg?.key) {
            const rgBtn = mapEl.querySelector(`.rg[data-rg="${domEscAttr(reg.key)}"]`);
            if (rgBtn && !rgBtn.classList.contains("active")) {
              rgBtn.click();
              await domSleep(140);
            }
          }
          row = mapEl.querySelector(`.mp-row[data-ch="${targetCh}"]`);
        }
        if (row) row.click();
      })();
      showGuardNotice(`\u2713 \u6B63\u5728\u524D\u5F80\u7B2C ${targetCh + 1} \u7AE0`, false);
      return { ok: true, isolated: true, msg: `\u5DF2\u901A\u8FC7\u5730\u56FE\u8DF3\u8F6C\u81F3\u7B2C ${targetCh + 1} \u7AE0` };
    }
    try {
      const alreadyThere = Number(T.Game?.S?.adv?.chapter) === targetCh && !T.Game?.S?.adv?.zone && !T.Game?.S?.adv?.event && !T.Game?.S?.adv?.tower;
      if (typeof T.Screens?.adventure?.goChapter === "function") {
        T.Screens.adventure.goChapter(targetCh);
        if (typeof T.App?.show === "function") T.App.show("adventure");
        showGuardNotice(alreadyThere ? `\u2713 \u5F53\u524D\u5DF2\u5728\u76EE\u6807\u7AE0\u8282\uFF08\u7B2C ${targetCh + 1} \u7AE0\uFF09\uFF0C\u76F4\u63A5\u6302\u673A\u5373\u53EF` : `\u2713 \u5DF2\u5207\u81F3\u76EE\u6807\u7AE0\u8282\uFF08\u7B2C ${targetCh + 1} \u7AE0\uFF09`, false);
        return { ok: true, msg: alreadyThere ? `\u5F53\u524D\u5DF2\u5728\u76EE\u6807\u7AE0\u8282\uFF08${chTitle}\uFF09` : `\u5DF2\u8DF3\u8F6C\u81F3 ${chTitle}` };
      }
      if (typeof T.Adventure?.setChapter === "function") {
        T.Adventure.setChapter(targetCh);
        if (typeof T.App?.show === "function") T.App.show("adventure");
        showGuardNotice(`\u2713 \u5DF2\u5207\u81F3\u76EE\u6807\u7AE0\u8282\uFF08\u7B2C ${targetCh + 1} \u7AE0\uFF09`, false);
        return { ok: true, msg: `\u5DF2\u5207\u6362\u81F3 ${chTitle}` };
      }
      return { ok: false, msg: "\u5207\u7AE0\u63A5\u53E3\u4E0D\u53EF\u7528" };
    } catch (e) {
      return { ok: false, msg: e?.message || "\u8DF3\u8F6C\u5931\u8D25" };
    }
  }
  async function applyEventTeamAndShow(T, { teamKey, teamUids, subPage = null, screen = "raid", maxLen = 6, autoStart = false }) {
    if (_isolated) refreshIsolatedSaveIfNeeded();
    const pageKey = subPage || (teamKey === "bloc" ? "bloc" : teamKey === "candy" ? "candy" : null);
    const guard = assertLaunchableTeam(T, teamUids, { mode: "battle", maxLen, checkElite: false, allowMultiLegend: true });
    if (!guard.ok) return { ok: false, started: false, msg: guard.reason };
    const wantUids = guard.valid;
    if (_isolated) {
      try {
        domClickScreen("raid");
        await domSleep(120);
        if (pageKey) {
          const subBtn = await domWaitFor(() => document.querySelector(`button[data-raid-page="${pageKey}"], .rh-hb.${pageKey}`), 1200);
          if (subBtn) {
            subBtn.click();
            await domSleep(150);
          }
        }
        const teamSel = pageKey === "bloc" ? "[data-bb-team]" : pageKey === "candy" ? "[data-cr-team]" : "[data-evt-edit]";
        const goSel = pageKey === "bloc" ? "[data-bb-go]:not([disabled])" : pageKey === "candy" ? "[data-cr-go]:not([disabled])" : ".mp-go:not([disabled])";
        let picked = 0, fillOk = false, missingNames = [];
        const editBtn = await domWaitFor(() => document.querySelector(teamSel), 1400);
        if (editBtn && wantUids.length) {
          editBtn.click();
          if (await domWaitFor(() => document.querySelector("#evt-pick.open"), 1500)) {
            const r = await domFillEventPicker(T, wantUids, maxLen);
            picked = r.picked;
            fillOk = !!r.ok;
            missingNames = r.missingNames || [];
            if (fillOk) {
              await domCloseEventPicker();
              await domSleep(130);
            }
          }
        }
        let started = false;
        if (autoStart && fillOk) {
          const goBtn = await domWaitFor(() => document.querySelector(goSel), 1e3);
          if (goBtn) {
            goBtn.click();
            started = true;
          }
        }
        setTimeout(() => refreshIsolatedSaveIfNeeded(), 260);
        if (started) return { ok: true, started: true, isolated: true, msg: `\u2713 \u624B\u673A\u7AEF\u5DF2\u914D\u9F50 ${picked}/${wantUids.length} \u5BA0\u5E76\u76F4\u63A5\u5207\u53BB\u5F00\u6253\uFF01` };
        if (fillOk) return { ok: true, started: false, isolated: true, msg: `\u2713 \u624B\u673A\u7AEF\u5DF2\u4E00\u952E\u4E0A\u9635 ${picked}/${wantUids.length} \u5BA0\u5E76\u5207\u81F3\u6D3B\u52A8\u9875\uFF0C\u786E\u8BA4\u540E\u8BF7\u624B\u52A8\u70B9\u300C\u5F00\u59CB\u300D` };
        if (picked > 0) {
          const missTxt = missingNames.length ? `\uFF08\u7F3A\uFF1A${missingNames.join("\u3001")}\uFF09` : "";
          return { ok: false, started: false, isolated: true, msg: `\u26A0 \u4EC5\u9009\u4E0A ${picked}/${wantUids.length} \u5BA0${missTxt}\uFF0C\u5DF2\u4E2D\u6B62\u81EA\u52A8\u5F00\u6253\u4EE5\u9632\u5C11\u6253\u591A\uFF0C\u8BF7\u5728\u9009\u5BA0\u7A97\u8865\u9F50\u540E\u518D\u5F00\u59CB` };
        }
        return { ok: false, started: false, isolated: true, msg: "\u5DF2\u5207\u81F3\u6D3B\u52A8\u9875\u9762\uFF0C\u672A\u627E\u5230\u7F16\u961F\u6309\u94AE\uFF08\u8BF7\u786E\u8BA4\u672A\u5728\u8FDB\u884C\u4E2D\u4E14\u5DF2\u89E3\u9501\uFF09" };
      } catch (e) {
        return { ok: false, started: false, isolated: true, msg: e?.message || "\u624B\u673A\u7AEF\u6D3B\u52A8\u4E0A\u9635\u5931\u8D25" };
      }
    }
    try {
      const G = T.Game;
      if (!G || !G.S) return { ok: false, msg: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
      if (!G.S.eventTeams) G.S.eventTeams = {};
      G.S.eventTeams[teamKey] = wantUids;
      if (G.S.teamAway && teamKey in G.S.teamAway) delete G.S.teamAway[teamKey];
      if (typeof G.save === "function") G.save();
      let acceptedLen = wantUids.length;
      try {
        if (pageKey === "candy" && typeof T.CandyRun?.picked === "function") {
          const pk = T.CandyRun.picked();
          if (Array.isArray(pk)) acceptedLen = pk.length;
        } else if (pageKey === "bloc" && typeof T.BlocBoss?.picked === "function") {
          const pk = T.BlocBoss.picked();
          if (Array.isArray(pk)) acceptedLen = pk.length;
        }
      } catch {
      }
      if (pageKey && typeof T.Screens?.raid?.open === "function") {
        try {
          T.Screens.raid.open(pageKey);
        } catch {
        }
      } else if (screen && typeof T.App?.show === "function") {
        try {
          T.App.show(screen);
        } catch {
        }
      }
      if (typeof T.App?.refresh === "function") {
        try {
          T.App.refresh();
        } catch {
        }
      }
      if (acceptedLen < wantUids.length) {
        return { ok: false, started: false, msg: `\u26A0 \u5B98\u670D\u5B9E\u9645\u4EC5\u63A5\u53D7 ${acceptedLen}/${wantUids.length} \u5BA0\uFF08\u53EF\u80FD\u5B58\u5728\u4E92\u65A5\u6216\u72B6\u6001\u53D8\u5316\uFF09\uFF0C\u5DF2\u62E6\u622A\u81EA\u52A8\u5F00\u6253\uFF0C\u8BF7\u91CD\u65B0\u8BA1\u7B97\u9635\u5BB9\uFF01` };
      }
      if (autoStart) {
        let started = false;
        if (pageKey === "candy") {
          if (typeof T.CandyRun?.start === "function") {
            try {
              started = !!T.CandyRun.start();
            } catch {
            }
          }
          if (!started) {
            await domSleep(80);
            const btn = document.querySelector("[data-cr-go]:not([disabled])");
            if (btn) {
              btn.click();
              started = true;
            }
          }
        } else if (pageKey === "bloc") {
          if (typeof T.BlocBoss?.start === "function") {
            try {
              started = !!T.BlocBoss.start();
            } catch {
            }
          }
          if (!started) {
            await domSleep(80);
            const btn = document.querySelector("[data-bb-go]:not([disabled])");
            if (btn) {
              btn.click();
              started = true;
            }
          }
        }
        return { ok: true, started, msg: started ? `\u2713 \u5DF2\u914D\u9F50 ${wantUids.length} \u5BA0\u5E76\u76F4\u63A5\u5207\u53BB\u5F00\u6253\uFF01` : `\u2713 \u5DF2\u5199\u5165 ${wantUids.length} \u5BA0\u5E76\u6253\u5F00\u6D3B\u52A8\u9875\uFF0C\u8BF7\u70B9\u51FB\u9875\u9762\u300C\u5F00\u59CB\u300D` };
      }
      return { ok: true, started: false, msg: `\u2713 \u5DF2\u4E00\u952E\u4E0A\u9635 ${wantUids.length} \u5BA0\u5E76\u5207\u81F3\u6D3B\u52A8\u9875\uFF0C\u786E\u8BA4\u540E\u8BF7\u624B\u52A8\u70B9\u300C\u5F00\u59CB\u300D` };
    } catch (e) {
      return { ok: false, started: false, msg: e?.message || "\u5199\u5165\u9635\u5BB9\u5931\u8D25" };
    }
  }

  // src/core/net.js
  var PLUGIN_VERSION = "3.3.2";
  var UPDATE_MIRRORS = [
    "https://fastly.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js",
    "https://cdn.jsdelivr.net/gh/xiaoyibin/paoye-diao@main/paoye-diao.user.js",
    "https://raw.githubusercontent.com/xiaoyibin/paoye-diao/main/paoye-diao.user.js"
  ];
  function getGmXhr() {
    try {
      if (typeof GM_xmlhttpRequest === "function") return GM_xmlhttpRequest;
    } catch {
    }
    try {
      if (typeof GM !== "undefined" && GM && typeof GM.xmlHttpRequest === "function") {
        return GM.xmlHttpRequest.bind(GM);
      }
    } catch {
    }
    return null;
  }
  function getNetCapability() {
    const gm = getGmXhr();
    if (gm) return { mode: "gm", canBypassCsp: true, label: "\u6CB9\u7334\u8DE8\u57DF\u901A\u9053\uFF08\u5DF2\u7A7F\u900F CSP\uFF09" };
    return { mode: "restricted", canBypassCsp: false, label: "\u53D7\u9650\u73AF\u5883\uFF08\u5EFA\u8BAE\u4F7F\u7528\u79BB\u7EBF\u540C\u6B65\u7801\uFF09" };
  }
  function httpRequest({ url, method = "GET", headers = {}, body = null, timeout = 12e3 }) {
    const gm = getGmXhr();
    if (gm) {
      return new Promise((resolve, reject) => {
        try {
          gm({
            method,
            url,
            headers,
            data: body != null ? typeof body === "string" ? body : JSON.stringify(body) : void 0,
            timeout,
            onload(res) {
              const ok = res.status >= 200 && res.status < 300;
              resolve({
                ok,
                status: res.status,
                text: String(res.responseText || ""),
                json() {
                  try {
                    return JSON.parse(res.responseText || "{}");
                  } catch {
                    return null;
                  }
                }
              });
            },
            onerror(err) {
              reject(new Error(err && (err.error || err.statusText) || "\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25"));
            },
            ontimeout() {
              reject(new Error("\u8BF7\u6C42\u8D85\u65F6"));
            }
          });
        } catch (e) {
          reject(e);
        }
      });
    }
    return new Promise((resolve, reject) => {
      const ctrl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = setTimeout(() => {
        try {
          ctrl && ctrl.abort();
        } catch {
        }
        reject(new Error("\u8BF7\u6C42\u8D85\u65F6"));
      }, timeout);
      fetch(url, {
        method,
        headers,
        body: body != null ? typeof body === "string" ? body : JSON.stringify(body) : void 0,
        signal: ctrl ? ctrl.signal : void 0
      }).then(async (res) => {
        clearTimeout(timer);
        const text = await res.text();
        resolve({
          ok: res.ok,
          status: res.status,
          text,
          json() {
            try {
              return JSON.parse(text || "{}");
            } catch {
              return null;
            }
          }
        });
      }).catch((err) => {
        clearTimeout(timer);
        reject(new Error(err?.message || "\u7AD9\u70B9\u5B89\u5168\u7B56\u7565\u62E6\u622A\u76F4\u8FDE"));
      });
    });
  }
  function compareVersion(a, b) {
    const pa = String(a || "0").replace(/^v/i, "").split(".").map((x) => parseInt(x, 10) || 0);
    const pb = String(b || "0").replace(/^v/i, "").split(".").map((x) => parseInt(x, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d !== 0) return d > 0 ? 1 : -1;
    }
    return 0;
  }
  async function checkPluginUpdate() {
    const cap = getNetCapability();
    if (!cap.canBypassCsp && typeof location !== "undefined" && /pokecatch-online/i.test(location.hostname)) {
      return { ok: false, restricted: true, current: PLUGIN_VERSION, latest: null, msg: "\u5F53\u524D\u7BA1\u7406\u5668\u672A\u63D0\u4F9B\u8DE8\u57DF\u6743\u9650\uFF0C\u8BF7\u5728\u6CB9\u7334\u7BA1\u7406\u5668\u4E2D\u624B\u52A8\u68C0\u67E5\u66F4\u65B0" };
    }
    let lastErr = "";
    for (const base of UPDATE_MIRRORS) {
      try {
        const res = await httpRequest({ url: `${base}?t=${Date.now()}`, timeout: 8e3 });
        if (!res.ok) {
          lastErr = `HTTP ${res.status}`;
          continue;
        }
        const m = /\/\/\s*@version\s+([0-9.]+)/.exec(res.text.slice(0, 32768));
        if (!m) {
          lastErr = "\u672A\u89E3\u6790\u5230\u7248\u672C\u53F7";
          continue;
        }
        const latest = m[1];
        const hasUpdate = compareVersion(latest, PLUGIN_VERSION) > 0;
        return { ok: true, current: PLUGIN_VERSION, latest, hasUpdate, downloadUrl: base };
      } catch (e) {
        lastErr = e.message || String(e);
      }
    }
    return { ok: false, current: PLUGIN_VERSION, latest: null, msg: `\u955C\u50CF\u68C0\u67E5\u5931\u8D25\uFF08${lastErr || "\u7F51\u7EDC\u5F02\u5E38"}\uFF09` };
  }
  function buildSyncPayload(dayKey) {
    return {
      v: 3,
      updatedAt: Date.now(),
      settings: {
        theme: settings.theme,
        candyAt: settings.candyAt,
        megaAlert: settings.megaAlert,
        towerRuns: settings.towerRuns,
        megaForecast2h: settings.megaForecast2h
      },
      ledger: readLedger(dayKey)
    };
  }
  function applySyncPayload(payload, dayKey) {
    if (!payload || typeof payload !== "object") throw new Error("\u540C\u6B65\u6570\u636E\u683C\u5F0F\u65E0\u6548");
    if (payload.settings && typeof payload.settings === "object") {
      const safe = {};
      for (const k of ["theme", "candyAt", "megaAlert", "towerRuns", "megaForecast2h"]) {
        if (payload.settings[k] !== void 0) safe[k] = payload.settings[k];
      }
      updateSettings(safe);
    }
    if (payload.ledger && payload.ledger.day === dayKey) {
      const cur = readLedger(dayKey);
      const merged = Object.assign({}, cur, payload.ledger);
      merged.money = Math.max(Number(cur.money) || 0, Number(payload.ledger.money) || 0);
      merged.xp = Math.max(Number(cur.xp) || 0, Number(payload.ledger.xp) || 0);
      merged.shards = Math.max(Number(cur.shards) || 0, Number(payload.ledger.shards) || 0);
      merged.mineCollects = Math.max(Number(cur.mineCollects) || 0, Number(payload.ledger.mineCollects) || 0);
      merged.items = Object.assign({}, cur.items || {});
      for (const [k, v] of Object.entries(payload.ledger.items || {})) {
        merged.items[k] = Math.max(Number(merged.items[k]) || 0, Number(v) || 0);
      }
      writeLedger(merged);
    }
  }
  function exportOfflineCode(dayKey) {
    const json = JSON.stringify(buildSyncPayload(dayKey));
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return "PD3:" + btoa(bin);
  }
  function importOfflineCode(code, dayKey) {
    const s = String(code || "").trim();
    if (!s) throw new Error("\u8BF7\u8F93\u5165\u540C\u6B65\u7801");
    const raw = s.startsWith("PD3:") ? s.slice(4) : s;
    const bin = atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const payload = JSON.parse(json);
    applySyncPayload(payload, dayKey);
    updateSettings({ lastSyncAt: Date.now(), syncMsg: "\u79BB\u7EBF\u540C\u6B65\u7801\u5BFC\u5165\u6210\u529F" });
    return payload;
  }
  async function pushGistSync(dayKey) {
    const token = String(settings.gistToken || "").trim();
    if (!token) throw new Error("\u8BF7\u5148\u586B\u5199 GitHub Token");
    const cap = getNetCapability();
    if (!cap.canBypassCsp) throw new Error("\u5F53\u524D\u73AF\u5883\u65E0\u8DE8\u57DF\u6743\u9650\uFF0C\u8BF7\u6539\u7528\u79BB\u7EBF\u540C\u6B65\u7801");
    const payload = JSON.stringify(buildSyncPayload(dayKey), null, 2);
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
    let gistId = String(settings.gistId || "").trim();
    const body = {
      description: `\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F V${PLUGIN_VERSION} \u8DE8\u8BBE\u5907\u540C\u6B65\u914D\u7F6E`,
      public: false,
      files: { "paoye-diao-v3-sync.json": { content: payload } }
    };
    const url = gistId ? `https://api.github.com/gists/${encodeURIComponent(gistId)}` : "https://api.github.com/gists";
    const method = gistId ? "PATCH" : "POST";
    const res = await httpRequest({ url, method, headers, body, timeout: 12e3 });
    if (!res.ok) throw new Error(`GitHub \u8FD4\u56DE HTTP ${res.status}`);
    const data = res.json();
    if (data && data.id && data.id !== gistId) gistId = data.id;
    updateSettings({ gistId, lastSyncAt: Date.now(), syncMsg: "\u4E91\u7AEF\u540C\u6B65\u5DF2\u4E0A\u4F20" });
    return { gistId };
  }
  async function pullGistSync(dayKey) {
    const token = String(settings.gistToken || "").trim();
    const gistId = String(settings.gistId || "").trim();
    if (!token || !gistId) throw new Error("\u8BF7\u5148\u586B\u5199 Token \u4E0E Gist ID");
    const cap = getNetCapability();
    if (!cap.canBypassCsp) throw new Error("\u5F53\u524D\u73AF\u5883\u65E0\u8DE8\u57DF\u6743\u9650\uFF0C\u8BF7\u6539\u7528\u79BB\u7EBF\u540C\u6B65\u7801");
    const res = await httpRequest({
      url: `https://api.github.com/gists/${encodeURIComponent(gistId)}`,
      method: "GET",
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}` },
      timeout: 12e3
    });
    if (!res.ok) throw new Error(`GitHub \u8FD4\u56DE HTTP ${res.status}`);
    const data = res.json();
    const file = data?.files?.["paoye-diao-v3-sync.json"] || Object.values(data?.files || {})[0];
    if (!file || !file.content) throw new Error("Gist \u4E2D\u672A\u627E\u5230\u540C\u6B65\u6587\u4EF6");
    const payload = JSON.parse(file.content);
    applySyncPayload(payload, dayKey);
    updateSettings({ lastSyncAt: Date.now(), syncMsg: "\u5DF2\u4ECE\u4E91\u7AEF\u62C9\u53D6\u5E76\u5408\u5E76" });
    return payload;
  }

  // src/core/scheduler.js
  var activeScrollingUntil = 0;
  var scrollHooked = false;
  function installScrollGuard() {
    if (scrollHooked || typeof window === "undefined") return;
    scrollHooked = true;
    const markScroll = () => {
      activeScrollingUntil = performance.now() + 80;
    };
    try {
      window.addEventListener("touchmove", markScroll, { passive: true, capture: true });
      window.addEventListener("wheel", markScroll, { passive: true, capture: true });
    } catch {
    }
  }
  var _mcQueue = [];
  var _mcPort = null;
  function initMessageChannel() {
    if (_mcPort || typeof MessageChannel !== "function") return;
    try {
      const ch = new MessageChannel();
      ch.port1.onmessage = () => {
        const fn = _mcQueue.shift();
        if (fn) fn();
      };
      _mcPort = ch.port2;
    } catch {
      _mcPort = null;
    }
  }
  function yieldTask() {
    initMessageChannel();
    if (_mcPort) {
      return new Promise((resolve) => {
        _mcQueue.push(resolve);
        _mcPort.postMessage(0);
      });
    }
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
  function yieldFrame(ms = 0) {
    return new Promise((resolve) => {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      const wait = now < activeScrollingUntil ? Math.max(12, ms) : ms;
      if (wait <= 0 && typeof requestAnimationFrame === "function" && (typeof document === "undefined" || !document.hidden)) {
        let done = false;
        const fin = () => {
          if (!done) {
            done = true;
            resolve();
          }
        };
        const t = setTimeout(fin, 20);
        requestAnimationFrame(() => {
          clearTimeout(t);
          fin();
        });
      } else if (wait <= 0) {
        yieldTask().then(resolve);
      } else {
        setTimeout(resolve, Math.max(0, wait));
      }
    });
  }
  function createBudget(budgetMs = 24) {
    let sliceStart = performance.now();
    let lastPaint = sliceStart;
    let cancelled = false;
    return {
      cancel() {
        cancelled = true;
      },
      get cancelled() {
        return cancelled;
      },
      get signal() {
        return { aborted: cancelled };
      },
      async yieldFrame() {
        if (cancelled) throw new DOMException("TaskCancelled", "AbortError");
        await yieldFrame(0);
        const now = performance.now();
        sliceStart = now;
        lastPaint = now;
        if (cancelled) throw new DOMException("TaskCancelled", "AbortError");
      },
      async maybeYield() {
        if (cancelled) throw new DOMException("TaskCancelled", "AbortError");
        const now = performance.now();
        const scrolling = now < activeScrollingUntil;
        const effBudget = scrolling ? Math.min(8, budgetMs) : budgetMs;
        if (now - sliceStart < effBudget) return;
        const visible = typeof document === "undefined" || !document.hidden;
        if (visible && (scrolling || now - lastPaint >= 90)) {
          await yieldFrame(0);
          lastPaint = performance.now();
        } else {
          await yieldTask();
        }
        sliceStart = performance.now();
        if (cancelled) throw new DOMException("TaskCancelled", "AbortError");
      }
    };
  }
  var TaskRunner = class {
    constructor() {
      this._jobs = /* @__PURE__ */ new Map();
    }
    isBusy() {
      return this._jobs.size > 0;
    }
    cancel(channel) {
      const cur = this._jobs.get(channel);
      if (cur) {
        cur.cancel();
        this._jobs.delete(channel);
      }
    }
    cancelAll() {
      for (const cur of this._jobs.values()) cur.cancel();
      this._jobs.clear();
    }
    async run(channel, fn, budgetMs = 24) {
      this.cancel(channel);
      const budget = createBudget(budgetMs);
      this._jobs.set(channel, budget);
      try {
        return await fn(budget);
      } finally {
        if (this._jobs.get(channel) === budget) this._jobs.delete(channel);
      }
    }
  };
  var taskRunner = new TaskRunner();

  // src/engine/sim-port.js
  function paoyeMakeBattlePort(NS) {
    if (!NS || !NS.Game || !NS.CONFIG) return null;
    const VIVILLON = 666;
    const drawBase = (id) => NS.FORMS?.baseOf?.(id) ?? id;
    const previewInRegion = (id, ch) => (NS.FORMS?.baseOf(id) ?? id) <= (NS.STORY.regionOf(ch)?.dex?.[1] ?? 151);
    const previewInNode = (id, node) => !node.dex || id >= node.dex[0] && id <= node.dex[1];
    function previewChain(id, level, ch, item = false, limit = 3) {
      const chain = [id];
      while (chain.length < limit) {
        const evo = (NS.EVOLUTIONS[id] || []).find((e) => previewInRegion(e.to, ch) && (e.level ? e.level <= level : item && level >= NS.CONFIG.TRAINER_ITEM_EVO_LEVEL));
        if (!evo) break;
        id = evo.to;
        chain.push(id);
      }
      return chain;
    }
    function previewAreas(areas, ch, lv) {
      const pool = [], game = NS.Game, story = NS.STORY;
      for (const area of areas || []) {
        const entries = NS.ENCOUNTERS[area] || [], allStatic = entries.every((e) => /static/.test(e[4]));
        for (const [id, low, high, weight, method, when] of entries) {
          if (/gift|static|npc-trade|pokeflute|squirt-bottle|roaming|honey-tree|pokemon-ranger|feebas-tile/.test(method) && !/walk|surf|rod/.test(method) && !(allStatic && /static/.test(method)) || high >= 100) continue;
          let w = NS.DAYTIME ? NS.DAYTIME.weight(id, weight, when, area) : weight, max = high;
          if (!w) continue;
          if (/rod/.test(method) && !/walk|surf/.test(method)) {
            w *= 0.15;
            max = Math.min(max, low + 10);
          } else if (/surf/.test(method) && !/walk/.test(method)) w *= 0.5;
          else if (/headbutt|rock-smash/.test(method) && !/walk/.test(method)) w *= 0.25;
          if (!game.isLegend(id) && !game.DEX[id]?.baby) pool.push({ id, min: lv ? lv[0] : story.levelAt(ch, low), max: lv ? lv[1] : story.levelAt(ch, max), w });
        }
      }
      const rare = (areas || []).flatMap((a) => story.RARE_WILD[a] || []);
      if (pool.length && rare.length) {
        const total = pool.reduce((n, e) => n + e.w, 0), min = Math.min(...pool.map((e) => e.min)), max = Math.max(...pool.map((e) => e.max));
        for (const value of rare) {
          const e = typeof value === "number" ? { id: value } : value;
          const id = lv ? previewChain(e.id, (lv[0] + lv[1]) / 2, ch, false, Infinity).at(-1) : e.id;
          const share = e.final != null && id !== e.id && !(NS.EVOLUTIONS[id] || []).length ? e.final : e.share ?? story.RARE_SHARE;
          pool.push({ id, min, max, w: total * share });
        }
      }
      const ids = new Set(pool.map((e) => e.id)), extra = [];
      for (const e of pool) {
        let id = e.id;
        while (game.PREVO[id] && !game.DEX[game.PREVO[id].from]?.baby) id = game.PREVO[id].from;
        if (id !== e.id && !ids.has(id) && !game.isLegend(id)) {
          ids.add(id);
          e.w /= 2;
          extra.push({ ...e, id });
        }
      }
      return pool.concat(extra);
    }
    const previewExplicit = (node) => node.pool || (node.species && node.lv ? node.species.filter((id) => !NS.Game.DEX[id]?.baby).map((id) => ({ id, min: node.lv[0], max: node.lv[1], w: 1 })) : null);
    function previewConditions(node) {
      const out = /* @__PURE__ */ new Set(), day = NS.DAYTIME;
      if (!day || day.indoorNode(node)) return out;
      const phase = day.phase().key;
      out.add(phase === "morning" ? "day" : phase);
      const weather = NS.WEATHER?.current(node.special ? { ...node, bg: "prairie", climate: null } : node);
      if (weather) out.add(weather);
      if (day.season) out.add(day.season().key);
      return out;
    }
    const previewSeenAt = /* @__PURE__ */ new Map();
    function previewSeen(ch) {
      let seen = previewSeenAt.get(ch);
      if (seen) return seen;
      const story = NS.STORY;
      seen = /* @__PURE__ */ new Set();
      for (let c = Math.max(0, story.firstChapterOf(story.regionOf(ch)?.key || "kanto")); c <= ch; c++) {
        for (const step of story.CHAPTERS[c]?.steps || []) for (const e of previewExplicit(step) || (step.areas ? previewAreas(step.areas, c, step.lv) : [])) seen.add(e.id);
      }
      previewSeenAt.set(ch, seen);
      return seen;
    }
    function previewConditional(pool, node, ch) {
      if (!NS.WEATHER || !pool.length) return pool;
      pool = pool.map((e) => ({ ...e, w: e.w * NS.WEATHER.encounterMult(node, e.id) }));
      if (!node.bg) return pool;
      const cfg = NS.CONFIG.CONDITIONAL_WILD, story = NS.STORY, game = NS.Game;
      const indoor = NS.DAYTIME.indoorNode(node), conditions = /* @__PURE__ */ new Set([NS.DAYTIME.phase().key, NS.WEATHER.current(node)]);
      const dexMax = node.dex?.[1] ?? story.regionOf(ch)?.dex?.[1] ?? 151, seen = previewSeen(ch);
      const total = pool.reduce((n, e) => n + e.w, 0), min = Math.min(...pool.map((e) => e.min)), max = Math.max(...pool.map((e) => e.max));
      for (const rule of cfg.RULES) {
        if (rule.area || rule.place ? !(rule.area ? (node.areas || []).includes(rule.area) : node.name === rule.place) : indoor || rule.bg && rule.bg !== node.bg) continue;
        const on = rule.when.every((k) => conditions.has(k));
        if (on && rule.drop) pool = pool.map((e) => rule.drop.includes(e.id) ? { ...e, w: e.w * cfg.DROP } : e);
        for (const [base, share] of rule.add || []) {
          const id = rule.evolve ? previewChain(base, (min + max) / 2, ch, false, Infinity).at(-1) : base;
          if (id <= dexMax && !game.isLegend(id) && !game.DEX[id]?.baby && (rule.only || seen.has(id))) pool.push({ id, min, max, w: total * share * (on ? 1 : cfg.OFF) });
        }
      }
      return pool;
    }
    function previewPool(node, ch) {
      const key = NS.Adventure.habitatKey(node);
      const top = NS.CONFIG.MAX_LEVEL;
      if (NS.HABITATS?.[key] && (!node.way || NS.Adventure.zonePool({ ...node, lv: [top, top] }, ch, false, null, false, false).some((e) => e.min === top))) {
        const pool2 = NS.Adventure.zonePool(node, ch, false, null, false, false).filter((e) => e.on && e.w > 0).map((e) => drawBase(e.id) === VIVILLON ? { ...e, id: VIVILLON } : e).sort((a, b) => a.id - b.id);
        if (pool2.length) return pool2.filter((e) => previewInNode(e.id, node));
      }
      let pool;
      if (node.special && node.pool) {
        const conditions = previewConditions(node);
        pool = node.pool.filter((e) => !e.when || e.when.some((k) => conditions.has(k)));
      }
      if (!pool?.length) {
        const explicit = previewExplicit(node), areas = explicit ? null : previewAreas(node.areas, ch, node.lv);
        pool = explicit || areas.length ? previewConditional(explicit || areas, node, ch) : previewAreas(NS.STORY.CHAPTERS[ch].steps.flatMap((s) => s.areas || []), ch, NS.STORY.bandOf(ch));
      }
      return pool.filter((e) => previewInNode(e.id, node));
    }
    function previewDraw(pool, roll) {
      if (!pool.length) throw new Error("No encounter pool");
      let value = roll() * pool.reduce((n, e) => n + e.w, 0);
      for (const e of pool) if ((value -= e.w) <= 0) return { id: e.id, level: e.min + Math.floor(roll() * (e.max - e.min + 1)) };
      return { id: pool[0].id, level: pool[0].min };
    }
    function btMakeEngine() {
      const G = NS.Game, C = NS.CONFIG, STORY = NS.STORY, MOVES = NS.MOVES, CHART = NS.TYPE_CHART, ST = NS.STATUS, LZ = NS.LegendZones, WX = NS.WEATHER, DITTO = 132;
      const reads = ["random", "statsOf", "maxHp", "lvl", "learnOf", "movePower", "moveAcc", "minPower", "hitPowers", "bestMoveAgainst", "activeTeam", "teamMons", "getMon"];
      if (!G?.DEX || !C || !MOVES || !CHART || !ST || !LZ || reads.some((k) => typeof G[k] !== "function")) return null;
      const rnd = () => G.random(), pick = (list) => list[Math.floor(rnd() * list.length)];
      let soulAt;
      const soulStep = () => soulAt !== void 0 ? soulAt : soulAt = STORY.CHAPTERS.flatMap((c) => c.steps || []).find((s) => s.once === C.SOULS?.once) || null;
      const unported = (what) => Object.assign(new Error(what), { unported: true });
      const runs = /* @__PURE__ */ new WeakMap();
      const runOf = (adv) => {
        let r = runs.get(adv);
        if (!r) runs.set(adv, r = { by: null, noMiss: /* @__PURE__ */ new WeakSet(), caps: null, capsAt: null });
        return r;
      };
      function capsOf(adv) {
        const run = runOf(adv), at = `${adv.unlocked}|${adv.badges?.length}`;
        if (run.capsAt !== at) {
          run.capsAt = at;
          run.caps = /* @__PURE__ */ new Map();
        }
        return run.caps;
      }
      function sortAs(way, a, cmp) {
        const n = a.length;
        let i = 1;
        if (way === "run" && n > 1) {
          const desc = cmp(a[1], a[0]) < 0;
          let prev = a[1];
          for (i = 2; i < n; i++) {
            const o = cmp(a[i], prev);
            if (desc ? o >= 0 : o < 0) break;
            prev = a[i];
          }
          if (desc) for (let x = 0, y = i - 1; x < y; x++, y--) {
            const t = a[x];
            a[x] = a[y];
            a[y] = t;
          }
        }
        for (; i < n; i++) {
          const x = a[i];
          let lo = 0, hi = i;
          if (way === "linear") for (lo = i; lo > 0 && cmp(a[lo - 1], x) > 0; ) lo--;
          else while (lo < hi) {
            const mid = lo + (hi - lo >> 1);
            if (cmp(x, a[mid]) < 0) hi = mid;
            else lo = mid + 1;
          }
          for (let j = i; j > lo; j--) a[j] = a[j - 1];
          a[lo] = x;
        }
      }
      const sortWay = (() => {
        let s = 7;
        const r = () => (s = s * 16807 % 2147483647) / 2147483647, out = [];
        for (let n = 2; n <= 24; n++) {
          let ways = ["binary", "linear", "run"];
          for (let t = 0; t < 6 && ways.length; t++) {
            const items = Array.from({ length: n }, (_, i) => ({ i, v: Math.floor(r() * 3) })), draws = Array.from({ length: 4 * n * n }, r);
            const log = (sort) => {
              const q = items.slice(), got = [];
              let k = 0;
              sort(q, (x, y) => {
                const d = y.v - x.v || draws[k++] - 0.5;
                got.push(x.i, y.i, d);
                return d;
              });
              return got.join();
            };
            const real = log((q, c) => q.sort(c));
            ways = ways.filter((way) => real === log((q, c) => sortAs(way, q, c)));
          }
          out[n] = ways[0];
        }
        return out;
      })();
      function megaShut(z) {
        if (!z || !LZ.get(z.id)?.mega) return false;
        const MR = NS.MegaRaid;
        return z.mcap ? !!MR?.capDone(z.id) : z.chroma ? LZ.chromaStage(z.id) !== 2 : !!z.elite && (!MR?.capDone(z.id) || !LZ.eliteCan(z.id, z.elite));
      }
      const dmvCache = /* @__PURE__ */ new Map();
      const smvCache = /* @__PURE__ */ new Map();
      function monLearnKey(a) {
        const banStr = Array.isArray(a.ban) && a.ban.length ? a.ban.join(",") : "";
        return `${a.id}|${a.level}|${a.learn ? 1 : 0}|${banStr}`;
      }
      function damagingMovesOf(a) {
        const dk = monLearnKey(a);
        let list = dmvCache.get(dk);
        if (list) return list;
        const ownTypes = G.DEX[a.id].types;
        list = [];
        for (const [lv, key] of G.learnOf(a)) {
          if (lv > a.level || C.MOVE_BLACKLIST.includes(key)) continue;
          const mv = MOVES[key], power = mv ? G.movePower(key, a) : 0;
          if (power <= 0) continue;
          const acc = G.moveAcc(key, a);
          const minPower = G.minPower(key);
          const stab = ownTypes.includes(mv.type) ? 1.5 : 1;
          const mvObj = { key, name: mv.name, type: mv.type, cat: mv.cat, power, acc };
          const minMvObj = minPower === power ? mvObj : { key, name: mv.name, type: mv.type, cat: mv.cat, power: minPower, acc };
          list.push({
            key,
            type: mv.type,
            phys: mv.cat === "phys",
            power,
            baseW: acc / 100 * stab,
            mv: mvObj,
            minMv: minMvObj
          });
        }
        dmvCache.set(dk, list);
        return list;
      }
      function statusMovesOf(a) {
        const sk = monLearnKey(a);
        let list = smvCache.get(sk);
        if (list) return list;
        list = [];
        for (const [lv, key] of G.learnOf(a)) {
          if (lv > a.level || G.movePower(key) > 0) continue;
          const fx = ST.MOVES[key];
          const mv = MOVES[key];
          if (fx && mv) list.unshift({ key, type: mv.type, status: fx[0], chance: Math.min(mv.acc || fx[1], ST.capOf(key)) });
        }
        smvCache.set(sk, list);
        return list;
      }
      function world(adv, elite, fix = elite, gone = false, share = null) {
        const S = G.S, noMiss = runOf(adv).noMiss, ugFast = !!adv._ugFast;
        const ugAllMaxLv = !!adv._ugAllMaxLv && !S.buddy;
        const foeFigCache = adv._ugFoeFig || null;
        const EMPTY_ARR = [];
        const NO_SKIP = { ev: EMPTY_ARR, skip: false };
        let ugFoeSeq = 0;
        let ended = null, ties = 0, tied = null;
        const figs = ugFast ? null : /* @__PURE__ */ new WeakMap();
        const fig = (m) => {
          let x = ugFast ? m._fig : figs.get(m);
          if (!x || x.id !== m.id || x.lv !== m.level || x.rk !== m.rank || x.sm !== m.statMult || x.hm !== m.hpMult) {
            if (foeFigCache && m.foe && !m.ban && !m.src) {
              const fk = `${m.id}|${m.level}|${m.rank || 0}|${m.statMult || 1}|${m.hpMult || 1}`;
              let cx = foeFigCache.get(fk);
              if (!cx) {
                cx = { id: m.id, lv: m.level, rk: m.rank, sm: m.statMult, hm: m.hpMult, s: G.statsOf(m), hp: G.maxHp(m), l: G.lvl(m) };
                foeFigCache.set(fk, cx);
              }
              if (ugFast) m._fig = cx;
              else figs.set(m, cx);
              return cx;
            }
            x = { id: m.id, lv: m.level, rk: m.rank, sm: m.statMult, hm: m.hpMult, s: G.statsOf(m), hp: G.maxHp(m), l: G.lvl(m) };
            if (ugFast) m._fig = x;
            else figs.set(m, x);
          }
          return x;
        };
        const statsOf = (m) => fig(m).s, maxHp = (m) => fig(m).hp, lvl = (m) => fig(m).l;
        const part = (m) => {
          const x = fig(m), s = x.s;
          return x.part ?? (x.part = m.foe && (m.ban || m.src) ? "" : `${m.foe ? "" : `${m.uid}|${m.ban || ""}|`}${m.id}|${m.level}|${x.l}|${x.hp}|${s.atk}|${s.def}|${s.spa}|${s.spd}`);
        };
        const curHp = (m) => m.hp == null ? maxHp(m) : Math.min(m.hp, maxHp(m));
        let fixIn = null, fixMons = null, byUid = null;
        const ugByUid = ugFast ? new Map((S.mons || []).map((m) => [m.uid, m])) : null;
        let ugTeamRef = null, ugTeamMons = null;
        const fresh = () => {
          if (fix) {
            fixIn = G.activeTeam();
            fixMons = G.teamMons();
            byUid = new Map(fixMons.map((m) => [m.uid, m]));
          }
        };
        fresh();
        const getMon = (u) => ugByUid ? ugByUid.get(u) : byUid?.get(u) ?? G.getMon(u);
        const TW = NS.Tower, CR = NS.CandyRun, margin = C.TOWER?.MARGIN, above = C.TOWER?.ABOVE;
        const total = (m) => {
          const s = statsOf(m);
          return s.hp + s.atk + s.def + s.spa + s.spd + s.spe;
        };
        let towerRun = null, towerAt = 0, towerKinds = [], towerRise = [], towerList = [];
        function runTeam() {
          if (adv.tower.kind === "candy") return (CR.run()?.mons || []).filter((m) => curHp(m) > 0).slice(0, C.CANDY_RUN.TEAM).map((m) => m.uid);
          const run = TW.run();
          if (!run) return [];
          if (run !== towerRun) {
            const seen = /* @__PURE__ */ new Set();
            towerRun = run;
            towerAt = 0;
            towerKinds = (run.mons || []).filter((m) => {
              if (G.DEX[m.id]?.unique) return false;
              const k = G.singleOf(m.id) || m.id;
              return !seen.has(k) && !!seen.add(k);
            });
            towerRise = above == null ? [] : [...towerKinds].sort((a, b) => a.level - b.level || total(a) - total(b));
          }
          if (run.floor !== towerAt) {
            const lv = TW.levelOf(run.floor), low = margin == null ? -Infinity : lv - margin, top = above == null ? Infinity : lv + above;
            towerAt = run.floor;
            towerList = [...towerKinds.filter((m) => m.level >= low && m.level <= top), ...towerRise.filter((m) => m.level > top)];
          }
          const out = [];
          for (const m of towerList) if (curHp(m) > 0 && out.push(m.uid) >= C.TEAM_SIZE) break;
          return out;
        }
        const ugHasLink = !!(ugFast && S.link);
        const activeTeam = () => {
          if (ugFast && !ugHasLink) {
            if (!S.road || !S.road.length) S.road = S.team.slice();
            return S.road;
          }
          return fixIn || (adv.tower ? runTeam() : G.activeTeam());
        };
        const teamMons = () => {
          if (ugFast && !ugHasLink) {
            const road = activeTeam();
            if (ugTeamRef !== road) {
              ugTeamRef = road;
              const out = [];
              for (let i = 0; i < road.length; i++) {
                const m = ugByUid.get(road[i]);
                if (m) out.push(m);
              }
              ugTeamMons = out;
            }
            return ugTeamMons;
          }
          return fixMons || (adv.tower ? runTeam().map(getMon).filter(Boolean) : G.teamMons());
        };
        let fightOf = null;
        const ugCaches = ugFast && adv._ugCaches ? adv._ugCaches : null;
        const memo = ugCaches ? ugCaches.memo : /* @__PURE__ */ new Map();
        const picks = ugCaches ? ugCaches.picks : /* @__PURE__ */ new Map();
        const picksN = /* @__PURE__ */ new Map();
        const sure = ugCaches ? ugCaches.sure : /* @__PURE__ */ new Map();
        const ails = ugCaches ? ugCaches.ails : /* @__PURE__ */ new Map();
        const weathers = /* @__PURE__ */ new Map();
        let pools = /* @__PURE__ */ new WeakMap();
        const poolOf = (n) => {
          let v = pools.get(n);
          if (!v) pools.set(n, v = previewPool(n, adv.chapter));
          return v;
        };
        let sky = null;
        const skyKey = () => sky ?? (sky = String(WX?.current?.(node()) ?? ""));
        const newSky = () => {
          if (!ugFast) {
            picks.clear();
            picksN.clear();
            sure.clear();
            ails.clear();
            weathers.clear();
            sky = null;
          }
        };
        const newHour = () => {
          pools = /* @__PURE__ */ new WeakMap();
          weathers.clear();
          sky = null;
          newSky();
        };
        const onFight = () => {
          if (fightOf !== adv.battle) {
            fightOf = adv.battle;
            if (!ugFast) {
              memo.clear();
              newSky();
            }
          }
        };
        const node = () => adv.nodes?.[adv.node];
        const STAT_FX = C.STATUS_FX.STAT;
        function typeEff(type, defTypes, raw = false) {
          const row = CHART[type];
          let m = 1;
          if (row) {
            const len = defTypes.length;
            if (len === 1) m = row[defTypes[0]] ?? 1;
            else if (len === 2) m = (row[defTypes[0]] ?? 1) * (row[defTypes[1]] ?? 1);
            else for (let i = 0; i < len; i++) m *= row[defTypes[i]] ?? 1;
          }
          return raw ? m : m > C.TYPE_EFF_MAX ? C.TYPE_EFF_MAX : m < C.TYPE_EFF_MIN ? C.TYPE_EFF_MIN : m;
        }
        const statMult = (mon, stat) => {
          if (!mon.status) return 1;
          const x = STAT_FX[mon.status];
          return x && x[0] === stat ? x[1] : 1;
        };
        function struggle() {
          const m = MOVES.struggle;
          return { key: "struggle", name: m.name, type: m.type, cat: m.cat, power: G.movePower("struggle"), acc: G.moveAcc("struggle"), typeless: true };
        }
        const weatherMult = (type) => {
          let v = weathers.get(type);
          if (v === void 0) weathers.set(type, v = WX?.damageMult(node(), type) ?? 1);
          return v;
        };
        const whos = ugFast ? null : /* @__PURE__ */ new WeakMap();
        const who = (m) => {
          let x = ugFast ? m._who : whos.get(m);
          if (!x || x.id !== m.id || x.lv !== m.level || x.rk !== m.rank || x.st !== m.status || ugFast && (x.sm !== m.statMult || x.hm !== m.hpMult)) {
            const k = ugFast && m.foe ? `f|${m.id}|${m.level}|${m.rank || 0}|${m.statMult || 1}|${m.hpMult || 1}|${m.status || ""}` : `${m.uid}|${m.id}|${m.level}|${m.rank || 0}|${m.status || ""}`;
            x = { id: m.id, lv: m.level, rk: m.rank, st: m.status, sm: m.statMult, hm: m.hpMult, k };
            if (ugFast) m._who = x;
            else whos.set(m, x);
          }
          return x.k;
        };
        const inner = (map, m) => {
          const k = who(m);
          let x = map.get(k);
          if (!x) map.set(k, x = /* @__PURE__ */ new Map());
          return x;
        };
        const weighs = (m) => !!C.STATUS_FX.STAT[m.status];
        function known(what, a, b, work) {
          const x = share && !weighs(a) && !weighs(b) ? part(a) : "", y = x && part(b);
          if (!y) return work(a, b);
          const key = `${what}|${x}|${y}|${skyKey()}`;
          let v = share.get(key);
          if (v === void 0) share.set(key, v = work(a, b));
          return v;
        }
        function inFight(map, what, a, b, work) {
          const by = inner(map, a), k = who(b);
          let v = by.get(k);
          if (!v) by.set(k, v = known(what, a, b, work));
          return v;
        }
        function bestMove(att, targets) {
          if (Array.isArray(targets)) {
            let key = who(att);
            for (const d of targets) key += `|${who(d)}`;
            let mv = picksN.get(key);
            if (!mv) picksN.set(key, mv = pickMove(att, targets));
            return mv;
          }
          return inFight(picks, "pick", att, targets, pickOne);
        }
        const pickOne = (att, def) => pickMove(att, [def]);
        function pickMove(att, targets) {
          const st = statsOf(att);
          const defs = targets.map((d) => {
            const s = statsOf(d);
            return { types: G.DEX[d.id].types, def: s.def * statMult(d, "def"), spd: s.spd * statMult(d, "spd") };
          });
          const dmvs = damagingMovesOf(att);
          if (!dmvs.length) return G.bestMoveAgainst(att, defs[0].types);
          const atkVal = st.atk * statMult(att, "atk");
          const spaVal = st.spa * statMult(att, "spa");
          const lvFactor = 2 * lvl(att) / 5 + 2;
          let best = null, top = 0;
          for (let i = 0; i < dmvs.length; i++) {
            const mv = dmvs[i];
            const a = mv.phys ? atkVal : spaVal;
            const w = mv.baseW * weatherMult(mv.type);
            let sum = 0;
            for (let j = 0; j < defs.length; j++) {
              const d = defs[j];
              sum += (lvFactor * mv.power * a / Math.max(1, mv.phys ? d.def : d.spd) / 50 + 2) * w * typeEff(mv.type, d.types);
            }
            if (sum > top) {
              top = sum;
              best = mv;
            }
          }
          if (!best) return struggle();
          return best.mv;
        }
        function roll(att, def, move = null, by = att) {
          if (!move && att.id === DITTO && def.id !== DITTO) att = { ...att, id: def.id };
          const mv = move || bestMove(att, def), r = { move: mv, damage: 0, miss: false, crit: false, eff: 1, nothing: false };
          if (mv.power <= 0) {
            r.nothing = true;
            return r;
          }
          if (by && noMiss.has(by)) noMiss.delete(by);
          else if (rnd() * 100 > mv.acc) {
            if (by) noMiss.add(by);
            r.miss = true;
            return r;
          }
          r.eff = mv.typeless ? 1 : typeEff(mv.type, G.DEX[def.id].types);
          if (r.eff === 0) return r;
          const powers = mv.typeless ? null : G.hitPowers(mv.key);
          if (powers) {
            r.hits = powers.map((p) => {
              const crit = rnd() < C.CRIT_CHANCE;
              return { d: damage(att, def, { ...mv, power: p }, r.eff, crit, 0.85 + rnd() * 0.15), crit };
            });
            sumHits(r);
            return r;
          }
          r.crit = rnd() < C.CRIT_CHANCE;
          r.damage = damage(att, def, mv, r.eff, r.crit, 0.85 + rnd() * 0.15);
          return r;
        }
        function sumHits(r) {
          r.damage = r.hits.reduce((s, h) => s + h.d, 0);
          r.crit = r.hits.some((h) => h.crit);
        }
        function scale(r, k) {
          if (!r.damage) return;
          if (!r.hits) {
            r.damage = Math.max(1, Math.round(r.damage * k));
            return;
          }
          for (const h of r.hits) h.d = Math.max(1, Math.round(h.d * k));
          sumHits(r);
        }
        function trimHits(r, def) {
          if (!r.hits || !r.damage) return;
          let hp = r.from = curHp(def), n = 0;
          for (; n < r.hits.length && hp > 0; ) hp -= r.hits[n++].d;
          r.hits.length = n;
          sumHits(r);
        }
        function damage(att, def, mv, eff, crit, k) {
          const a = statsOf(att), d = statsOf(def), phys = mv.cat === "phys";
          const atk = phys ? a.atk * statMult(att, "atk") : a.spa * statMult(att, "spa"), dfn = phys ? d.def * statMult(def, "def") : d.spd * statMult(def, "spd");
          const stab = mv.typeless ? 1 : (G.DEX[att.id].types.includes(mv.type) ? 1.5 : 1) * weatherMult(mv.type);
          const base = (2 * lvl(att) / 5 + 2) * mv.power * atk / dfn / 50 + 2, gap = C.LEVEL_GAP ** (lvl(att) - lvl(def));
          return Math.max(1, Math.floor(base * stab * eff * gap * (crit ? C.CRIT_MULT : 1) * k));
        }
        const foeDamage = (b) => b.kind === "gym" ? C.GYM_DAMAGE * (b.gym.power || 1) : (C.ENEMY_DAMAGE[b.kind] ?? 1) * (b.power || 1);
        function finisher(b, att, def, ally) {
          const a = att.id === DITTO && def.id !== DITTO ? { ...att, id: def.id } : att, hp = curHp(def), k = ally ? 1 : foeDamage(b);
          const got = inFight(sure, "sure", a, def, knocks).find(([, dmg]) => (ally ? dmg : Math.max(1, Math.round(dmg * k))) >= hp);
          return got && { att: a, mv: got[0] };
        }
        function knocks(a, def) {
          const types = G.DEX[def.id].types, list = [];
          const dmvs = damagingMovesOf(a);
          for (let i = 0; i < dmvs.length; i++) {
            const dmv = dmvs[i];
            const eff = typeEff(dmv.type, types);
            if (eff !== 0) {
              list.push([dmv.mv, damage(a, def, dmv.minMv, eff, false, 0.85)]);
            }
          }
          let top = 0;
          return list.sort(([x], [y]) => y.acc - x.acc || y.power - x.power).filter(([, dmg]) => dmg > top && (top = dmg));
        }
        const resist = (n) => Math.max(C.STATUS_RESIST.FLOOR, C.STATUS_RESIST.STEP ** n);
        const resistAvg = () => {
          const n = C.STATUS_RESIST.EDGE_LANDS;
          let s = 0;
          for (let i = 0; i < n; i++) s += resist(i);
          return s / n;
        };
        const resisted = (s) => C.STATUS_RESIST.ON.includes(s);
        const chanceMult = (mon, b, s) => (mon?.elite ? C.ELITE.RESIST[mon.elite] ?? 1 : 1) * (resisted(s) ? b ? resist(b.sr?.[mon.uid] || 0) : resistAvg() : 1);
        const fade = (s, n) => {
          const f = C.BOSS_STATUS.FADE?.[s];
          return f?.length ? f[Math.min(n, f.length) - 1] : null;
        };
        function landed(b, mon, s) {
          if (!resisted(s)) return;
          const n = (b.sr || (b.sr = {}))[mon.uid] = (b.sr[mon.uid] || 0) + 1, cap = mon.rageMax != null && fade(s, n);
          if (cap) {
            mon.stCap = cap;
            if (s === "sleep") mon.sleep = 1 + Math.floor(rnd() * cap);
          }
        }
        const paraTurns = (mon) => mon.stCap ?? C.STATUS_FX.PARA_TURNS;
        const bossHurt = (mon) => mon.elite ? C.ELITE.HURT[mon.elite] ?? C.BOSS_STATUS.HURT : C.BOSS_STATUS.HURT;
        const alive = () => teamMons().filter((m) => curHp(m) > 0);
        const enemiesUp = (b) => b.enemies.filter((m) => m.hp > 0);
        const alliesIn = (b) => {
          const t = activeTeam();
          return b.allies.map((u) => getMon(u)).filter((m) => m && curHp(m) > 0 && t.includes(m.uid));
        };
        const foesIn = (b) => b.foes.map((u) => b.enemies.find((m) => m.uid === u)).filter((m) => m && m.hp > 0);
        const foeSlots = (b) => b.foeSlots || Math.min(b.slots, 3);
        const calm = (m) => m.status ? { ...m, status: null } : m;
        function hits(a, d) {
          const x = a.id === DITTO && d.id !== DITTO ? { ...a, id: d.id } : a, mv = bestMove(x, d);
          const eff = mv.power <= 0 ? 0 : mv.typeless ? 1 : typeEff(mv.type, G.DEX[d.id].types);
          const per = eff ? damage(x, d, mv, eff, false, 0.925) * (mv.acc ?? 100) / 100 : 0;
          return per > 0 ? Math.max(1, maxHp(d) / per) : 1e3;
        }
        const meets = (mon, foe) => Math.log2(hits(foe, mon) / hits(mon, foe));
        function matchup(mon, foe) {
          const key = ugFast ? `${mon.uid}|${mon.id}|${mon.level}|${mon.rank || 0}|${foe.id}|${foe.level}|${foe.rank || 0}|${foe.statMult || 1}|${foe.hpMult || 1}` : `${mon.uid}|${mon.id}|${mon.level}|${mon.rank || 0}|${foe.uid}|${foe.id}`;
          let v = memo.get(key);
          if (v == null) memo.set(key, v = known("meet", calm(mon), calm(foe), meets));
          return v;
        }
        function order(mons, foes, cur = []) {
          if (S.autoSwitch === false || !foes.length) return mons;
          const s = (m) => foes.reduce((t, f) => t + matchup(m, f), 0) / foes.length + (cur.includes(m.uid) ? 0.1 : 0);
          return mons.map((m, i) => ({ m, i, s: s(m) })).sort((x, y) => y.s - x.s || x.i - y.i).map((x) => x.m);
        }
        function fill(slots, want, n) {
          const out = [];
          for (let i = 0; i < n; i++) {
            const cur = slots[i];
            if (cur && want.includes(cur)) continue;
            const next = want.find((u) => !slots.includes(u)) || null;
            if (next || cur) {
              slots[i] = next;
              out.push({ slot: i, out: cur || null, uid: next });
            }
          }
          while (slots.length && !slots[slots.length - 1]) slots.pop();
          return out;
        }
        function forms(foes) {
          const ev = [];
          if (!adv.tower || (adv.tower.kind || "tower") !== "tower" || !foes.length) return ev;
          for (const m of alive()) {
            if (!(m.forms?.length > 1)) continue;
            const score = (id) => foes.reduce((s, f) => s + matchup(id === m.id ? m : { ...m, id }, f), 0) / foes.length + (id === m.id ? 0.05 : 0);
            let best = m.id, top = score(m.id);
            for (const id of m.forms) {
              if (id === m.id || !G.DEX[id]) continue;
              const v = score(id);
              if (v > top) {
                best = id;
                top = v;
              }
            }
            if (best !== m.id) {
              ev.push({ type: "plate", uid: m.uid, from: m.id, to: best });
              m.id = best;
            }
          }
          return ev;
        }
        function sendIn(b) {
          const ev = [], foes = enemiesUp(b).slice(0, foeSlots(b));
          ev.push(...forms(foes));
          let mons = order(alive(), foes, b.allies);
          const pk = mons.find((m) => m.uid === b.pick);
          if (pk) mons = [pk, ...mons.filter((m) => m !== pk)];
          for (const x of fill(b.allies, mons.slice(0, b.slots).map((m) => m.uid), b.slots)) {
            const was = x.out && getMon(x.out);
            if (was) delete was.confused;
            ev.push({ type: "send", side: "ally", ...x, outKo: !was || curHp(was) <= 0 || !activeTeam().includes(was.uid) });
          }
          const n = foeSlots(b);
          for (const x of fill(b.foes, enemiesUp(b).slice(0, n).map((m) => m.uid), n)) ev.push({ type: "send", side: "enemy", ...x, outKo: true });
          if (ev.length) b.queue = b.queue.filter((q) => (q.side === "ally" ? b.allies : b.foes).includes(q.uid));
          return ev;
        }
        const speOf = (m) => statsOf(m).spe * (m.status === "paralysis" ? 0.25 : 1);
        function queue(b) {
          const q = alliesIn(b).map((m) => ({ side: "ally", uid: m.uid, spe: speOf(m) }));
          for (const m of foesIn(b)) q.push({ side: "enemy", uid: m.uid, spe: speOf(m) });
          const way = wayOf(q.length);
          let drawn = false;
          sortAs(way, q, (x, y) => y.spe - x.spe || (drawn = true, rnd() - 0.5));
          const open = drawn && unset(q, way);
          if (open) {
            ties++;
            tied || (tied = open);
          }
          b.queue = q.map((x) => ({ side: x.side, uid: x.uid }));
        }
        const wayOf = (n) => sortWay[Math.min(n, sortWay.length - 1)];
        const unset = (q, way) => way === "linear" ? void 0 : q.map((x) => q.filter((y) => y.spe === x.spe)).find((g) => g.length > (way === "binary" ? 2 : 1))?.map((x) => x.uid);
        function opened(b) {
          const q = (b.queue || []).map((x) => ({ ...x, m: x.side === "ally" ? getMon(x.uid) : b.enemies.find((e) => e.uid === x.uid) })).filter((x) => x.m);
          for (const x of q) x.spe = speOf(x.m);
          return unset(q, wayOf(q.length)) ? 1 : 0;
        }
        function target(att, foes) {
          let best = foes[0], top = -1;
          for (const f of foes) {
            const types = G.DEX[f.id].types, mv = bestMove(att.id === DITTO && f.id !== DITTO ? { ...att, id: f.id } : att, f);
            const s = Math.max(0, mv.power) * (mv.typeless ? 1 : typeEff(mv.type, types)) / Math.max(1, f.hp) * (0.95 + rnd() * 0.1);
            if (s > top) {
              top = s;
              best = f;
            }
          }
          return best;
        }
        function hurt(mon, n) {
          mon.hp = Math.max(0, curHp(mon) - n);
          if (n > 0 && mon.mask) {
            delete mon.mask;
            mon.unmasked = true;
          }
          return mon.hp;
        }
        const reveal = (mon) => mon.unmasked ? (delete mon.unmasked, [{ type: "reveal", uid: mon.uid }]) : [];
        function drain(att, r, hpBefore) {
          const k = C.DRAIN[r.move.key], got = Math.min(r.damage, hpBefore);
          if (!k || !got || curHp(att) <= 0) return;
          const n = Math.min(maxHp(att) - curHp(att), Math.max(1, Math.ceil(maxHp(att) * k)));
          if (n > 0) {
            att.hp = curHp(att) + n;
            if (adv.tower && att.src) att.dr = (att.dr || 0) + n;
            Object.assign(r, { drain: n, attHp: att.hp });
          }
        }
        const flees = (b, mon) => (G.DEX[mon.id].legendary || G.DEX[mon.id].mythical) && !b.event && !b.zone && !b.roam || !!mon.veiled || !!mon.spirit;
        function eliteDown(mon) {
          ended = mon.spirit || mon.nocatch || !flees({ zone: true }, mon) ? "win" : "lose";
          adv.battle = null;
          return [{ type: ended === "win" ? "victory" : "fled" }];
        }
        function ko(b, mon, mine) {
          if (curHp(mon) > 0) return [];
          if (!mine) return elite ? enemiesUp(b).length ? [] : eliteDown(mon) : foeDown(b, mon, flees(b, mon));
          const ev = [{ type: "allyKo", uid: mon.uid }];
          if (!alive().length) {
            if (elite) {
              ended = "lose";
              adv.battle = null;
              ev.push({ type: "defeat" });
            } else if (b.kind === "static" && !b.raid && !b.chapterBoss) {
              adv.battle = null;
              adv.node++;
              ev.push({ type: "fled", enemy: b.enemies[0], lost: true });
            } else ev.push(...defeat());
          }
          return ev;
        }
        const caps = gone ? /* @__PURE__ */ new Map() : capsOf(adv), xpNext = /* @__PURE__ */ new Map(), xpLevel = /* @__PURE__ */ new Map(), once = {};
        const capOf = (m) => {
          let v = caps.get(m.uid);
          if (v === void 0) caps.set(m.uid, v = gone ? Math.min(G.capFor(m), m.level + C.OFFLINE_MAX_LEVELS) : G.capFor(m));
          return v;
        };
        const xpFor = (level, m) => {
          const k = `${level}|${G.rankOf(m)}`;
          let v = xpNext.get(k);
          if (v === void 0) xpNext.set(k, v = G.xpForNext(level, m));
          return v;
        };
        const levelXp = (level) => {
          let v = xpLevel.get(level);
          if (v === void 0) xpLevel.set(level, v = G.levelXp(level));
          return v;
        };
        const fixed = (k, f) => k in once ? once[k] : once[k] = f();
        const buff = (k) => gone ? G.buffMult(k) : fixed(`${k}Buff`, () => G.buffMult(k));
        function gainXp(m, n) {
          const out = { levels: 0, evolve: null }, cap = capOf(m);
          if (m.level >= cap || m.lent) return out;
          const hp0 = curHp(m), max0 = maxHp(m);
          for (m.xp += Math.round(n); m.level < cap && m.xp >= xpFor(m.level, m); ) {
            m.xp -= xpFor(m.level, m);
            m.level++;
            out.levels++;
          }
          if (m.level >= cap) m.xp = 0;
          if (out.levels) {
            if (m.hp != null) m.hp = hp0 > 0 ? hp0 + (maxHp(m) - max0) : 0;
            const e = G.levelEvolution(m);
            if (e) out.evolve = { uid: m.uid, from: m.id, to: e.to };
          }
          return out;
        }
        const region = () => fixed("region", () => STORY.regionOf(adv.chapter)?.key);
        function foeDown(b, w, flee) {
          if (ugFast && ugAllMaxLv && !flee && b.kind === "trainer") {
            S.stats.ko = (S.stats.ko || 0) + 1;
            return enemiesUp(b).length ? [] : trainerDown(b, false);
          }
          const ev = flee ? [] : [{ type: "enemyKo", uid: w.uid }], away2 = !!adv.event || !!adv.tower || !!b.elite;
          if (!flee) S.stats.ko = (S.stats.ko || 0) + 1;
          if (flee && b.kind === "gym") {
            w.hp = 0;
            ev.push({ type: "fled", enemy: w, legend: true });
          } else if (flee) w.hp = 1;
          if (!away2) {
            const low = C.XP_LOW, fight2 = b.kind === "trainer" || b.kind === "gym";
            const base = (low && w.level < low.BELOW ? 1 + (low.MAX - 1) * Math.min(1, (low.BELOW - w.level) / (low.BELOW - 2)) : 1) * levelXp(w.level) / C.XP_WINS_PER_LEVEL * Math.sqrt((fixed("exp", () => NS.BASE_EXP)[w.id] || C.XP_BASE_REF) / C.XP_BASE_REF) * (fight2 ? 1.5 : 1) * (b.league ? C.LEAGUE_TRAINERS.xp[region()] ?? 1 : 1);
            const more = buff("xp"), buddy = S.buddy?.uid;
            for (const m of teamMons()) {
              const capped = m.level >= capOf(m), on = b.allies.includes(m.uid);
              if (on && !flee) m.wins = (m.wins || 0) + 1;
              const n = base * (on ? C.XP_ACTIVE_BONUS : 1) * (m.uid === buddy ? C.BUDDY_XP_MULT : 1) * (gone ? C.OFFLINE_XP_MULT : 1) * more, got = gainXp(m, n);
              ev.push({ type: "xp", uid: m.uid, amount: capped ? 0 : Math.round(n), levels: got.levels, level: m.level, evolve: got.evolve, active: on });
            }
            const fed = G.buddyKo();
            if (fed) ev.push({ type: "buddyCandy", ...fed });
          }
          if (b.kind === "wild" || b.kind === "static") return [...ev, ...wildDown(b, w, flee, away2)];
          return enemiesUp(b).length ? ev : [...ev, ...trainerDown(b, away2)];
        }
        function wildDown(b, w, flee, away2) {
          const money = away2 ? 0 : Math.round(C.WILD_MONEY(w.level) * C.MONEY_GAIN * buff("money"));
          G.earn(money);
          const left = b.horde ? enemiesUp(b).length : 0;
          if (left) {
            const got2 = catchOf(w);
            return [...got2 ? [got2] : [], { type: "hordeKo", uid: w.uid, money, left }];
          }
          if (w.spirit || w.nocatch) {
            if (b.reward) throw unported("reward");
            if (b.once) adv.gifts[b.once] = true;
            adv.battle = null;
            adv.node++;
            return [{ type: "fled", enemy: w, ...w.spirit ? { spirit: true } : { calm: true }, money }];
          }
          if (b.raid && !gone || b.event || b.roam) throw unported(`down ${b.kind}`);
          if (flee) {
            adv.battle = null;
            adv.node++;
            return [{ type: "fled", enemy: w, legend: !w.veiled, veiled: !!w.veiled, money }];
          }
          const team = b.zone ? [...activeTeam()] : null;
          if (megaShut(adv.zone) || b.chroma || adv.zone?.mcap || b.elite) throw unported("zone");
          if (b.megaRaid) {
            const MC = NS.MegaChapters, gem = MC.won(b.megaRaid, w.shiny);
            S.stats.wins++;
            const by = MC.trainerOf(b.megaRaid), place = adv.nodes[adv.node]?.name;
            adv.battle = null;
            adv.node++;
            return [{ type: "victory", kind: b.kind, money: 0 }, gem ? { type: "megaGem", enemy: w, place, ...gem, ...by ? { trainer: by } : {} } : { type: "megaRaidWon", enemy: w }];
          }
          const special = b.raid ? raidSure() && { prob: 1, ball: "master-ball" } : b.zone && LZ.get(b.zone)?.wb && { prob: C.WORLDBOSS.CATCH };
          const ev = [], got = (away2 || adv.zone) && !b.zone && !b.raid ? null : catchOf(w, !!b.zone || !!b.raid, special || null);
          if (ended === "caught") {
            adv.battle = null;
            return [got];
          }
          if (b.raid && got?.type === "capture") raidMiss();
          if (b.zone && got?.success) LZ.record(b.zone, team);
          if (b.zone && got?.type === "capture") {
            const t = S.legTries || (S.legTries = {});
            t[w.id] = (t[w.id] || 0) + 1;
          }
          if (got) ev.push(b.zone ? Object.assign(got, { zone: true }) : got);
          if (b.once && got?.success) adv.gifts[b.once] = true;
          if (b.pay && got?.success) G.addItem(b.pay[0], -Math.min(b.pay[1], G.itemCount(b.pay[0])));
          S.stats.wins++;
          ev.push({ type: "victory", kind: b.kind, money });
          if (b.kind === "wild" && !away2 && !adv.zone) ev.push(...drops(w));
          adv.battle = null;
          adv.node++;
          return ev;
        }
        const raidRun = () => {
          var _a;
          const { reg, date } = adv.event, all = (_a = S.raids || (S.raids = {})).pity || (_a.pity = {});
          return all[reg]?.date === date ? all[reg] : all[reg] = { n: 0, whole: true, date };
        };
        const raidSure = () => (raidRun().n || 0) >= C.RAID.PITY - 1;
        const raidMiss = () => {
          const p = raidRun();
          p.n = Math.min((p.n || 0) + 1, C.RAID.PITY - 1);
        };
        function catchOf(w, force, opts) {
          const home = adv.zone ? LZ.get(adv.zone.id)?.region || null : adv.event?.reg || null, cap = adv.capture;
          const enemy = { id: w.id, level: w.level, shiny: w.shiny, uid: w.uid };
          if (!force && cap.on && (G.isDup(w, home) || G.overRoom(w, home))) {
            const got = G.receive({ uid: w.uid, id: w.id, level: w.level, xp: 0, shiny: w.shiny }, { home, room: true, rise: !adv.event && !adv.zone, caught: true });
            S.stats.caught++;
            G.tally("caught", got.mon.reg);
            return { type: "capture", ball: null, shakes: 3, success: true, prob: 1, isNew: false, inTeam: false, enemy, candy: got.dup };
          }
          if (!force && !(cap.on && (w.shiny && cap.shiny ? true : cap.target === "new" || cap.target === "missing" ? !G.ownsHere(w.id) || G.fitsFamily(w, home) : true))) return null;
          if (!G.hasRoom()) return { type: "captureSkip", reason: "full", shiny: w.shiny };
          const ball = opts?.ball || G.tierOf(w.id).ball;
          S.stats.throws++;
          const rate = () => {
            const d = G.DEX[w.id], r = adv.battle?.rate ?? (d.legendary || d.mythical ? C.LEGENDARY_CAPTURE_RATE : null), k2 = G.buffMult("capture");
            return Math.min(C.CAPTURE_MAX * k2, (r != null ? r / 255 : d.captureRate * C.CAPTURE_BONUS / 255) * k2);
          };
          const prob = opts?.prob ?? rate(), k = Math.pow(prob, 0.25);
          let n = 0, i = 0;
          const draw = w.wk != null && !opts ? () => G.fixedRoll("wildcatch", w.wk, i++) : rnd;
          while (n < 4 && draw() < k) n++;
          if (n === 4 && !gone) throw unported("caught");
          if (n === 4) ended = "caught";
          return { type: "capture", ball, shakes: Math.min(3, n), success: n === 4, enemy, prob };
        }
        const give = (item, n = 1) => (item === "coin" ? G.coinIn(n) : G.addItem(item, n), n);
        function drops(w) {
          const ev = [], so = C.SOULS, ce = C.CELLS, reg = region(), at = adv.nodes[adv.node], souls = soulStep();
          if (!adv.gifts?.[so.once] && G.DEX[w.id]?.types.includes(so.type) && reg === so.region && G.itemCount(so.item) < so.need && !!souls && souls.caught.every((id) => S.dex[id]) && rnd() < so.rate && give(so.item)) ev.push({ type: "soul", enemy: w, n: G.itemCount(so.item), need: so.need });
          if (reg === ce.region && ce.owns.every((id) => G.owns(id)) && G.keyHeld(ce.item) < ce.need && rnd() < ce.rate && give(ce.item)) ev.push({ type: "cell", enemy: w, n: G.keyHeld(ce.item), need: ce.need });
          const gem = at && NS.Mega?.drop(w.id, at.name, reg, conds(at));
          if (gem) ev.push({ type: "megaGem", enemy: w, place: at.name, ...gem });
          return ev;
        }
        function conds(c) {
          const D = NS.DAYTIME, out = /* @__PURE__ */ new Set();
          if (!D || D.indoorNode(c)) return out;
          const p = D.phase().key;
          out.add(p === "morning" ? "day" : p);
          const w = NS.WEATHER?.current(c.special ? { ...c, bg: "prairie", climate: null } : c);
          if (w) out.add(w);
          if (D.season) out.add(D.season().key);
          return out;
        }
        function trainerDown(b, away2) {
          var _a, _b;
          if (ugFast && b.kind === "trainer" && !away2) {
            S.stats.wins++;
            const casino2 = fixed("casino", () => C.CASINOS.some((c) => c.regions.includes(region()) && (adv.badges || []).includes(c.after)));
            if (casino2 && rnd() < C.COINS.trainerChance) G.rand(...C.COINS.trainer);
            adv.battle = null;
            adv.node++;
            return [];
          }
          gymRecord(b, true);
          const ch = adv.chapter, key = b.kind === "gym" && `${ch}:${b.gym.leader}`;
          const paid = key && (b.gym.badge && adv.badges.includes(b.gym.badge) || adv.paidLeaders?.[key]);
          const lg = !!STORY.CHAPTERS[ch]?.league, won = (b.league || lg) && G.regionDone(STORY.regionOf(ch).key), again = lg && !won ? C.LEAGUE_TRAINERS.replayMoney : C.LEADER_REPLAY_MONEY;
          const bonus = b.league && !won && !away2 && !(b.lpay && adv.leaguePaid?.[b.lpay]);
          const money = away2 ? 0 : Math.round((b.kind === "gym" ? b.gym.reward * (lg ? C.LEAGUE_TRAINERS.reward : 1) * (paid ? again : 1) : C.TRAINER_MONEY(Math.max(...b.enemies.map((m) => m.level))) * (b.league ? bonus ? C.LEAGUE_TRAINERS.money : C.LEAGUE_TRAINERS.moneyWon : 1)) * fixed("behind", () => G.behindMoney(ch)) * C.MONEY_GAIN * fixed("moneyBuff", () => G.buffMult("money")));
          if (key && !away2) (adv.paidLeaders || (adv.paidLeaders = {}))[key] = 1;
          if (bonus && b.lpay) (adv.leaguePaid || (adv.leaguePaid = {}))[b.lpay] = 1;
          G.earn(money);
          let badge = null;
          if (b.kind === "gym" && !away2 && b.gym.badge && !adv.badges.includes(b.gym.badge)) {
            adv.badges.push(b.gym.badge);
            badge = b.gym;
            questEggs();
          }
          const feat = b.kind === "gym" && ({ Giovanni: "giovanni", "Admin Rocket": "archer", "Admin Aqua": "aquaadmin", Louka: "barry" }[b.gym.leader] || b.gym.leader === "Tcheren" && b.gym.name === "Route Victoire" && "cheren");
          if (feat && !away2 && alive().length === teamMons().length) ((_a = S.trainer).feats || (_a.feats = {}))[feat] = true;
          if (b.kind === "gym" && b.gym.keep && !away2) ((_b = adv.kept)[ch] || (_b[ch] = [])).push(b.gym.leader);
          S.stats.wins++;
          if (!away2) G.tally("trainers", region());
          const casino = b.kind === "trainer" && !away2 && fixed("casino", () => C.CASINOS.some((c) => c.regions.includes(region()) && (adv.badges || []).includes(c.after)));
          const coins = casino && rnd() < C.COINS.trainerChance ? G.rand(...C.COINS.trainer) : 0;
          if (coins > 0) give("coin", coins);
          adv.battle = null;
          adv.node++;
          return [{ type: "victory", kind: b.kind, trainer: b.trainer, sprite: b.sprite, money, coins, badge, gym: b.gym }];
        }
        function gymRecord(b, won) {
          var _a, _b, _c, _d;
          if (b?.kind !== "gym" || !b.gym?.leader || adv.event || adv.zone || adv.tower || adv.league) return;
          const ch = adv.chapter, g = b.gym;
          if (ch < (adv.unlocked || 0) || g.badge && adv.badges?.includes(g.badge) || adv.paidLeaders?.[`${ch}:${g.leader}`]) return;
          const r = (_b = (_a = adv.gyms || (adv.gyms = {}))[ch] || (_a[ch] = {}))[_c = g.leader] || (_b[_c] = { w: 0, l: 0, m: {} });
          if (r.w) return;
          const team = teamMons();
          if (won) Object.assign(r, { w: 1, lv: Math.round(team.reduce((s, m) => s + m.level, 0) / (team.length || 1)), t: Math.round(adv.chTime?.[ch] || 0) });
          else r.l++;
          for (const id of new Set(team.map((m) => m.id))) ((_d = r.m)[id] || (_d[id] = [0, 0]))[won ? 0 : 1]++;
        }
        function questEggs() {
          for (const c of STORY.CHAPTERS) for (const s of c.steps || []) for (const [k, x] of Object.entries(s.loot || {})) if (x?.eggs && x.badge && adv.badges.includes(x.badge) && adv.questFrom?.[k] == null) G.questEggs(k, x.badge);
          for (const c of LZ.eggConds?.() || []) if (adv.badges.includes(c.badge) && adv.questFrom?.[c.key] == null) G.questEggs(c.key, c.badge);
        }
        function defeat(reason) {
          if (adv.tower) {
            adv.battle = null;
            return towerEnd();
          }
          const g = adv.battle?.kind === "gym" && !adv.event && !adv.zone && !adv.league && !STORY.CHAPTERS[adv.chapter]?.league && adv.battle.gym;
          if (g && (g.badge && adv.badges.includes(g.badge) || adv.paidLeaders?.[`${adv.chapter}:${g.leader}`])) {
            adv.battle = null;
            G.healTeam();
            adv.node++;
            return [{ type: "skip", node: adv.nodes[adv.node - 1] }];
          }
          ended = "lose";
          adv.battle = null;
          return [{ type: "defeat", ...reason ? { reason } : {} }];
        }
        function stall(b) {
          if (elite) {
            ended = "lose";
            adv.battle = null;
            return [{ type: "defeat", reason: "stall" }];
          }
          const share2 = (list, size = list.length) => list.reduce((s, m) => s + Math.max(0, curHp(m)), 0) / (list.reduce((s, m) => s + maxHp(m), 0) * Math.max(size, list.length) / Math.max(1, list.length) || 1);
          if (share2(teamMons(), adv.tower ? C.TEAM_SIZE : 0) > share2(b.enemies) && !b.elite) return enemiesUp(b).flatMap((m) => (m.hp = 0, adv.battle === b ? foeDown(b, m, flees(b, m)) : []));
          if ((b.kind === "wild" || b.kind === "static") && !b.raid && !b.elite && !b.chapterBoss) {
            adv.battle = null;
            adv.node++;
            return [{ type: "fled", enemy: b.enemies[0] }];
          }
          if (b.kind === "trainer" && !adv.tower) {
            adv.battle = null;
            adv.node++;
            return [{ type: "fled", enemy: b.enemies[0], trainer: b.trainer }];
          }
          return defeat("stall");
        }
        function before(b, mon, mine) {
          if (ugFast && !mon.status && !mon.confused) return NO_SKIP;
          const ev = [], e = { type: "status", uid: mon.uid, side: mine ? "ally" : "enemy" };
          if ((mon.status === "sleep" || mon.status === "freeze") && !mine && mon.rageMax != null) {
            const s = mon.status, lost = mon.lost || 0;
            if (lost < Math.min(C.BOSS_STATUS.LOCK_MAX, mon.stCap ?? Infinity) && (s === "sleep" ? lost < mon.sleep : rnd() >= C.THAW_CHANCE)) {
              mon.lost = lost + 1;
              return { ev: [{ ...e, status: s, what: "stuck" }], skip: true };
            }
            unstatus(mon);
            ev.push({ ...e, status: s, what: "end" });
          } else if (mon.status === "sleep") {
            if (mon.sleep > 0) {
              mon.sleep--;
              return { ev: [{ ...e, status: "sleep", what: "stuck" }], skip: true };
            }
            delete mon.status;
            delete mon.sleep;
            ev.push({ ...e, status: "sleep", what: "end" });
          } else if (mon.status === "freeze") {
            if (rnd() >= C.THAW_CHANCE) return { ev: [{ ...e, status: "freeze", what: "stuck" }], skip: true };
            delete mon.status;
            ev.push({ ...e, status: "freeze", what: "end" });
          } else if (mon.status === "paralysis" && (mon.bit = (mon.bit || 0) + 1, rnd() < C.FULL_PARA_CHANCE)) return { ev: [{ ...e, status: "paralysis", what: "stuck" }], skip: true };
          if (mon.confused) {
            if (--mon.confused <= 0) {
              delete mon.confused;
              ev.push({ ...e, status: "confusion", what: "end" });
            } else if (rnd() < C.CONFUSION_SELF_HIT) {
              const s = statsOf(mon), n = Math.max(1, Math.floor((2 * lvl(mon) / 5 + 2) * 40 * s.atk / s.def / 50 + 2));
              b.calm = 0;
              ev.push({ ...e, status: "confusion", what: "hurt", damage: n, hp: hurt(mon, n) }, ...ko(b, mon, mine));
              return { ev, skip: true };
            }
          }
          return { ev, skip: false };
        }
        function unstatus(mon) {
          delete mon.status;
          delete mon.sleep;
          delete mon.lost;
          delete mon.stCap;
          if (mon.rageMax != null) mon.lockCd = C.BOSS_STATUS.LOCK_CD + 1;
        }
        function after(b, mon, mine) {
          if (mon.status === "paralysis") {
            const n2 = paraTurns(mon);
            if (!n2 || (mon.bit || 0) < n2) return [];
            delete mon.status;
            delete mon.bit;
            delete mon.stCap;
            return [{ type: "status", uid: mon.uid, side: mine ? "ally" : "enemy", status: "paralysis", what: "end" }];
          }
          if (mon.status !== "burn" && mon.status !== "poison") return [];
          const boss = !mine && (b.boss || mon.rageMax != null), n = Math.max(1, Math.floor(maxHp(mon) / (boss ? bossHurt(mon) : 8)));
          b.calm = 0;
          const e = { type: "status", uid: mon.uid, side: mine ? "ally" : "enemy", status: mon.status };
          const ev = [{ ...e, what: "hurt", damage: n, hp: hurt(mon, n) }, ...ko(b, mon, mine)], turns = boss ? C.BOSS_STATUS.DOT_TURNS : C.STATUS_FX.DOT_TURNS;
          mon.bit = (mon.bit || 0) + 1;
          if (turns && mon.bit >= turns && curHp(mon) > 0) {
            delete mon.status;
            delete mon.bit;
            ev.push({ ...e, what: "end" });
          }
          return ev;
        }
        function ailing(att, def) {
          const smvs = statusMovesOf(att);
          if (!smvs.length) return EMPTY_ARR;
          const types = G.DEX[def.id].types;
          const list = [];
          for (let i = 0; i < smvs.length; i++) {
            const x = smvs[i];
            if (typeEff(x.type, types, true) !== 0) list.push(x);
          }
          return list;
        }
        function statusMove(att, def) {
          const ak = monLearnKey(att);
          let by = ails.get(ak);
          if (!by) ails.set(ak, by = /* @__PURE__ */ new Map());
          let list = by.get(def.id);
          if (!list) by.set(def.id, list = ailing(att, def));
          for (let i = 0; i < list.length; i++) {
            if (ST.canGet(def, list[i].status)) return list[i];
          }
          return void 0;
        }
        function landEffect(b, def, r) {
          if (def.status === "freeze" && r.move.type === "fire") {
            unstatus(def);
            r.thaw = true;
          }
          const fx = ST.effectOf(r.move.key);
          if (fx && rnd() * 100 < fx.chance * chanceMult(def, b, fx.status) && ST.canGet(def, fx.status)) {
            ST.inflict(def, fx.status);
            landed(b, def, fx.status);
            r.inflict = fx.status;
          }
        }
        function attack(b, att, def, mine) {
          const fin = finisher(b, att, def, mine), sm = !fin && statusMove(att, def);
          if (sm && (rnd() < C.STATUS_MOVE_CHANCE || bestMove(att.id === DITTO && def.id !== DITTO ? { ...att, id: def.id } : att, def).typeless)) {
            const mv = MOVES[sm.key];
            if (ugFast) {
              if (typeEff(mv.type, G.DEX[def.id].types, true) !== 0 && rnd() * 100 < sm.chance * chanceMult(def, b, sm.status)) {
                ST.inflict(def, sm.status);
                landed(b, def, sm.status);
                b.calm = 0;
              }
              return EMPTY_ARR;
            }
            const e2 = { type: "attack", side: mine ? "ally" : "enemy", uid: att.uid, target: def.uid };
            const r2 = { move: { key: sm.key, type: mv.type, power: 0, acc: sm.chance }, damage: 0, miss: false, crit: false, eff: 1, statusMove: true };
            if (typeEff(mv.type, G.DEX[def.id].types, true) === 0) r2.eff = 0;
            else if (rnd() * 100 >= sm.chance * chanceMult(def, b, sm.status)) r2.miss = true;
            else {
              ST.inflict(def, sm.status);
              landed(b, def, sm.status);
              r2.inflict = sm.status;
              b.calm = 0;
            }
            return [{ ...e2, ...r2, hp: curHp(def) }];
          }
          const r = fin ? roll(fin.att, def, fin.mv, att) : roll(att, def);
          if (!mine) scale(r, foeDamage(b));
          if (r.damage) b.calm = 0;
          trimHits(r, def);
          const hp0 = curHp(def);
          hurt(def, r.damage);
          drain(att, r, hp0);
          if (r.damage && curHp(def) > 0) landEffect(b, def, r);
          if (ugFast) {
            if (def.unmasked) delete def.unmasked;
            ko(b, def, !mine);
            return EMPTY_ARR;
          }
          const e = { type: "attack", side: mine ? "ally" : "enemy", uid: att.uid, target: def.uid };
          return [{ ...e, ...r, hp: curHp(def) }, ...reveal(def), ...ko(b, def, !mine)];
        }
        function aoe(b, att, mons) {
          if (statusMove(att, mons[0]) && rnd() < C.STATUS_MOVE_CHANCE) return attack(b, att, pick(mons), false);
          const mv = bestMove(att, mons), k = foeDamage(b) * (C.BOSS_ZONE_TOTAL / mons.length), ev = [];
          if (mv.power <= 0) return attack(b, att, pick(mons), false);
          mons.forEach((def, i) => {
            const r = roll(att, def, mv, null);
            if (r.damage) {
              scale(r, k);
              b.calm = 0;
            }
            trimHits(r, def);
            const hp0 = curHp(def);
            hurt(def, r.damage);
            drain(att, r, hp0);
            if (r.damage && curHp(def) > 0) landEffect(b, def, r);
            ev.push({ type: "attack", side: "enemy", kind: b.kind, uid: att.uid, target: def.uid, zone: true, zoneFollow: i > 0, zoneLast: i === mons.length - 1, ...r, hp: curHp(def), maxHp: maxHp(def) });
          });
          for (const def of mons) if (adv.battle === b) ev.push(...ko(b, def, true));
          return ev;
        }
        function moveFor(att, def, key = null) {
          if (key && MOVES[key] && !(def && typeEff(MOVES[key].type, G.DEX[def.id].types, true) === 0)) {
            const m2 = MOVES[key];
            return { key, name: m2.name, type: m2.type, cat: m2.cat, power: G.movePower(key, att), acc: G.moveAcc(key, att) };
          }
          const top = def ? bestMove(att, def) : null, dt = def ? G.DEX[def.id].types : [];
          const keys = G.learnOf(att).filter(([lv, k2]) => lv <= att.level && !C.MOVE_BLACKLIST.includes(k2) && MOVES[k2] && G.movePower(k2, att) > 0 && k2 !== top?.key && typeEff(MOVES[k2].type, dt, true) !== 0).map(([, k2]) => k2);
          const own = G.DEX[att.id].types, off = keys.filter((k2) => !own.includes(MOVES[k2].type));
          const k = (off.length ? off : keys).sort((x, y) => G.movePower(x, att) - G.movePower(y, att))[0];
          if (!k) return top;
          const m = MOVES[k];
          return { key: k, name: m.name, type: m.type, cat: m.cat, power: G.movePower(k, att), acc: G.moveAcc(k, att) };
        }
        function midMove(att, def) {
          const own = G.DEX[att.id].types, dt = G.DEX[def.id].types;
          const keys = [...new Set(G.learnOf(att).filter(([lv, k2]) => lv <= att.level && !C.MOVE_BLACKLIST.includes(k2) && MOVES[k2] && G.movePower(k2, att) > 0 && own.includes(MOVES[k2].type) && typeEff(MOVES[k2].type, dt, true) !== 0).map(([, k2]) => k2))].sort((x, y) => G.movePower(x, att) - G.movePower(y, att));
          if (!keys.length) return moveFor(att, def);
          const k = keys[keys.length - 1 >> 1], m = MOVES[k];
          return { key: k, name: m.name, type: m.type, cat: m.cat, power: G.movePower(k, att), acc: G.moveAcc(k, att) };
        }
        function rage(b, done) {
          const boss = foesIn(b).find((m) => m.rageMax);
          if (!boss || !done.some((x) => x.type === "attack" && x.target === boss.uid && x.damage > 0)) return [];
          if (boss.status === "sleep" || boss.status === "freeze") return [];
          if (boss.status === "paralysis" && rnd() < C.BOSS_STATUS.PARA_BLOCK) return [{ type: "status", uid: boss.uid, side: "enemy", status: "paralysis", what: "block" }];
          const LEG = C.LEGEND_ZONE, ev = [], z = LZ.get(b.zone) || {}, mons = alliesIn(b);
          boss.rage = Math.min(boss.rageMax, boss.rage + C.TEAM_SIZE / (LEG.RAGE_TEAM ? Math.max(1, Math.min(C.TEAM_SIZE, mons.length)) : C.TEAM_SIZE));
          const full = boss.rage >= boss.rageMax - 1e-9;
          ev.push({ type: "rage", uid: boss.uid, rage: boss.rage, full });
          if (!mons.length) return ev;
          const strike = (def, k, n) => {
            const dodge = z.burst && typeEff(MOVES[z.burst]?.type, G.DEX[def.id].types, true) === 0;
            const mv = full ? z.burst && !dodge ? moveFor(boss, def, z.burst) : bestMove(boss, dodge ? def : mons) : z.counter || !b.zone ? moveFor(boss, def, z.counter) : midMove(boss, def);
            const r = roll(boss, def, mv);
            if (r.damage) {
              scale(r, (C.ENEMY_DAMAGE.static ?? 1) * (b.power || 1) * k);
              b.calm = 0;
            }
            trimHits(r, def);
            hurt(def, r.damage);
            return { type: "attack", side: "enemy", uid: boss.uid, target: def.uid, counter: !full, rage: full, ...n > 1 ? { zone: true } : {}, ...r, hp: curHp(def) };
          };
          if (full) {
            boss.rage = 0;
            mons.forEach((def) => ev.push(strike(def, LEG.BURST, mons.length)));
            ev.push({ type: "rage", uid: boss.uid, rage: 0 });
            for (const def of mons) if (adv.battle === b) ev.push(...ko(b, def, true));
          } else {
            const def = pick(mons);
            ev.push(strike(def, LEG.COUNTER, 1));
            if (adv.battle === b) ev.push(...ko(b, def, true));
          }
          return ev;
        }
        function riposte(b, foe, done) {
          const hit = done.find((x) => x.type === "attack" && x.side === "enemy" && x.uid === foe.uid && x.damage > 0), mon = hit && alliesIn(b).find((m) => m.uid === hit.target);
          if (!mon || curHp(foe) <= 0 || mon.status === "sleep" || mon.status === "freeze") return [];
          const r = roll(mon, foe);
          if (r.damage) {
            scale(r, C.HORDE.RIPOSTE);
            b.calm = 0;
          }
          trimHits(r, foe);
          hurt(foe, r.damage);
          return [{ type: "attack", side: "ally", uid: mon.uid, target: foe.uid, counter: true, ...r, hp: curHp(foe) }, ...adv.battle === b ? ko(b, foe, false) : []];
        }
        function fieldSize(kind, n, double, reg) {
          if (kind === "static") return C.TEAM_SIZE;
          if (double && n >= 2) return 2;
          if (kind === "trainer" && n >= 3 && C.TRIPLE?.REGIONS?.includes(reg) && rnd() < C.TRIPLE.CHANCE) return 3;
          return kind === "trainer" && n >= 2 && rnd() < C.DOUBLE_CHANCE ? 2 : 1;
        }
        function enemyHp(c) {
          const g = c.kind === "gym" ? C.GYM_HP_MULT * (c.gym.power || 1) * Math.max(1, C.TEAM_SIZE / c.enemies.length) ** C.GYM_TEAM_EXP : 1;
          const k = (c.slots >= C.TEAM_SIZE ? 1 + C.ENEMY_HP_PER_ALLY * (C.TEAM_SIZE - 1) : 1) * g * (c.hpPower ?? c.power ?? 1) * (c.horde ? C.HORDE.HP : 1);
          for (const m of enemiesUp(c)) {
            m.hpMult = k;
            m.hp = maxHp(m);
          }
        }
        function startFight(c) {
          const reg = adv.tower ? null : STORY.regionOf(adv.chapter)?.key;
          Object.assign(c, { turn: 0, calm: 0, slots: c.boss ? C.TEAM_SIZE : fieldSize(c.kind, c.enemies.length, c.gym?.double, reg), allies: [], foes: [], queue: [] });
          if (c.horde) c.foeSlots = c.enemies.length;
          for (const m of teamMons()) delete m.confused;
          enemyHp(c);
          adv.battle = c;
          onFight();
          sendIn(c);
          c.brought = Math.min(C.TEAM_SIZE, activeTeam().length);
          queue(c);
          S.stats.battles++;
        }
        function aura(list, v = C.LEGEND_ZONE.AURA || 0) {
          return !v || !list.length ? 1 : (list.reduce((s, m) => s + (!m || m.shiny ? 1 : Math.max(1, Math.min(m.level, C.MAX_LEVEL) / C.MAX_LEVEL * C.UNDERGROUND.RANK_STAT ** G.rankOf(m))), 0) / list.length) ** v;
        }
        const raidAura = () => aura(NS.Raids.team().map((u) => NS.Raids.allyMon(u) ? null : getMon(u)), C.RAID.AURA || 0);
        function meet(n) {
          const LEG = C.LEGEND_ZONE, MC = NS.MegaChapters, x = n.megaRaid ? MC.foe(n.megaRaid) : n, up = n.elite ? 1 : n.raid ? raidAura() : aura(teamMons());
          ended = null;
          if (n.type === "wild" && !n.megaRaid) return startFight({ kind: "wild", enemies: [wayFoe(n)] });
          if (n.type !== "static" && !n.megaRaid) throw new Error(`meet ${n.type}`);
          const m = Object.assign(G.makeMon(n.raid ? NS.Raids.formOf(n.id, adv.event.reg, adv.event.date) : x.id, x.level, { shiny: !!x.shiny }), { foe: true, hp: 1 });
          if (n.elite) Object.assign(m, { rank: n.elite, elite: n.elite });
          if (n.chroma && C.ELITE?.CHROMA?.STAT) m.sb = C.ELITE.CHROMA.STAT * 100;
          if (up > 1) m.aura = up;
          if (n.megaRaid) {
            const k2 = MC.knobs(n.megaRaid);
            Object.assign(m, { rage: 0, rageMax: LEG.RAGE });
            return startFight({ kind: "wild", enemies: [m], megaRaid: n.megaRaid, boss: true, power: k2.power * up ** 2, hpPower: k2.hp * up });
          }
          const k = n.raid ? null : n.elite ? LZ.eliteKnobs(n.zone, n.id, n.elite, !!n.chroma) : LZ.knobs(n.zone, n.id);
          startFight({ kind: "static", enemies: [m], rate: n.rate, zone: n.zone, ...n.elite ? { elite: n.elite } : {}, ...n.raid ? { raid: true, boss: true, power: n.power, hpPower: n.hpPower * up } : { power: (k.power ?? LEG.POWER) * up ** 2, hpPower: (k.hp ?? LEG.HP) * up } });
          Object.assign(m, { rage: 0, rageMax: LEG.RAGE });
        }
        function wayFoe(n) {
          const FO = NS.FORMS, D = NS.DAYTIME, pool = poolOf(n), e = previewDraw(pool, rnd);
          let id = previewChain(e.id, e.level, n.dexCh ?? adv.chapter, true, Infinity).at(-1);
          while (!previewInNode(id, n) && G.PREVO[id]) id = G.PREVO[id].from;
          const key = `r${Math.floor(rnd() * 1e9)}`;
          id = FO?.vivillonHere?.(id, key) ?? id;
          id = FO?.femaleHere?.(id, key) ?? id;
          const m = makeFoe(id, e.level);
          if (C.ILLUSION?.includes(id)) {
            const as = pool.map((x) => x.id).filter((x) => !C.ILLUSION.includes(x) && !G.isLegend(x));
            if (as.length) m.mask = as[Math.floor(rnd() * as.length)];
          }
          if (D?.phase().key === "night" && !D.indoorNode(n) && D.diurnal(id) && rnd() < C.NIGHT_SLEEP) ST.inflict(m, "sleep");
          return m;
        }
        function makeFoe(id, level) {
          if (ugFast) {
            rnd();
            const m2 = { uid: "uf" + ++ugFoeSeq, id, level: Math.min(C.MAX_LEVEL, Math.max(1, level ?? 5)), xp: 0, shiny: false, foe: true, hp: 0 };
            m2.hp = maxHp(m2);
            return m2;
          }
          const m = G.makeMon(id, level, { shiny: false });
          m.foe = true;
          m.hp = maxHp(m);
          S.seen[id] = true;
          if (m.shiny) S.seenShiny[id] = true;
          return m;
        }
        const towerOf = () => adv.tower?.kind === "candy" ? NS.CandyRun : NS.Tower;
        function towerEnd() {
          const kind = adv.tower?.kind || "tower", T = towerOf();
          adv.tower = null;
          const run = T.finish();
          ended = "end";
          return [{ type: "towerEnd", kind, floor: run?.floor ?? 0, best: kind === "candy" ? NS.CandyRun.best() : run?.best?.floor ?? 0, ...kind === "candy" ? { got: run?.got || {}, from: run?.from } : {} }];
        }
        function floorDone(drop) {
          const T = towerOf(), kind = adv.tower.kind || "tower", left = T.left(), got = T.cleared();
          const e = { type: "towerFloor", kind, floor: got.floor, record: got.record, bp: got.bp, ...got.step ? { step: got.step } : {}, ...got.got ? { got: got.got, camp: got.camp, ...drop ? { drop, node: adv.nodes[adv.node] } : {} } : {} };
          if (!T.run() || !T.left()) return kind === "candy" ? [e, ...towerEnd()] : towerEnd();
          Object.assign(adv, { nodes: [T.floorNode(T.run().floor)], node: 0, battle: null, pending: null });
          return [{ ...e, next: T.run().floor, left: T.left(), rested: Math.max(0, left - T.left()) }];
        }
        function stop() {
          const w = adv.nodes[adv.node];
          if (!w) {
            if (adv.tower) return floorDone(false);
            ended = "end";
            return [{ type: "chapterEnd" }];
          }
          if (w.event) throw new Error("event");
          if (w.type === "candy") return floorDone(true);
          if (w.type === "heal") {
            G.healTeam();
            if (ugFast) {
              adv.node++;
              return [];
            }
            const ev = [{ type: "heal", node: w }], had = S.npcOffers || (S.npcOffers = []);
            const offers = (STORY.TOWN_TRADES[w.name] || []).filter(([g, t]) => !had.some((o) => o.give === g && o.get === t)).map(([g, t]) => ({ give: g, get: t, town: w.name, reg: STORY.regionOf(adv.chapter).key, seen: false, ready: false }));
            had.push(...offers);
            if (offers.length) ev.push({ type: "npcOffer", node: w, offers });
            adv.node++;
            return ev;
          }
          if (w.type !== "trainer" || !w.team) throw new Error(`stop ${w.type}`);
          let name, sprite;
          if (ugFast) {
            name = w.trainer || "Sauvage";
            sprite = w.sprite || "hiker";
          } else {
            const cls = STORY.classesOf(adv.chapter, w.classes, w);
            const pt = w.sprite && (cls.find((x) => x.sprite === w.sprite) || STORY.classesOf(adv.chapter, [w.sprite])[0]);
            const et = pt || STORY.classesOf(adv.chapter, [w.sprite])[0] || { name: w.trainer, sprite: w.sprite };
            name = w.trainer ? STORY.trainerLabel(w.trainer) : STORY.trainerName(et);
            sprite = et.sprite;
          }
          const foes = w.team.map(([id, lv, rk]) => {
            const m = makeFoe(id, lv);
            if (rk) {
              m.rank = rk;
              m.hp = maxHp(m);
            }
            return m;
          });
          if (w.statMult > 1 || w.rank) for (const m of foes) {
            if (w.rank) m.rank = w.rank;
            if (w.statMult > 1) m.statMult = w.statMult;
            m.hp = maxHp(m);
          }
          startFight({ kind: "trainer", enemies: foes, trainer: name, sprite, edge: void 0, power: w.gymTrainer ? C.GYM_TRAINERS.damage : w.power, league: w.league, lpay: w.lpay, tower: w.tower });
          return ugFast ? [] : [{ type: "battleStart", kind: "trainer", node: w, enemy: foes[0], enemies: foes, trainer: name }];
        }
        function step() {
          if (!elite && (adv.pending || adv.event && !adv.event.raid)) throw new Error("state");
          const b = adv.battle;
          if (!b) {
            if (elite) return [];
            if (adv.nodes[adv.node]?.type === "gift") throw new Error("gift");
            if (!teamMons().length) return adv.tower ? towerEnd() : [{ type: "noTeam" }];
            if (!alive().length) G.healTeam();
            return stop();
          }
          if (!teamMons().length) return adv.tower ? towerEnd() : [{ type: "noTeam" }];
          if (b.megaRaid && !NS.MegaChapters?.active(b.megaRaid)) {
            if (adv.zone) throw unported("gone");
            adv.battle = null;
            adv.node++;
            return [{ type: "megaRaidGone", enemy: b.enemies[0] }];
          }
          onFight();
          if (!b.allies) Object.assign(b, { slots: 1, calm: 0, allies: [], foes: [], queue: [] });
          if (b.enemies?.length && !enemiesUp(b).length) {
            const m = b.enemies[b.enemies.length - 1];
            return elite ? eliteDown(m) : foeDown(b, m, flees(b, m));
          }
          const sent = sendIn(b);
          if (sent.some((x) => x.uid)) return sent;
          if (sent.length) return [...sent, ...step()];
          if (!b.queue.length) {
            b.turn++;
            for (const m of b.enemies) if (m.lockCd > 0) m.lockCd--;
            if (++b.calm > C.STALL_ROUNDS || b.turn > C.MAX_ROUNDS) return stall(b);
            queue(b);
          }
          const q = b.queue.shift();
          if (!q) return [];
          const mine = q.side === "ally", mon = mine ? getMon(q.uid) : b.enemies.find((m) => m.uid === q.uid), foes = mine ? foesIn(b) : alliesIn(b);
          if (!mon || curHp(mon) <= 0 || !(mine ? b.allies : b.foes).includes(mon.uid) || !foes.length) return step();
          const pre = before(b, mon, mine), ev = pre.ev;
          if (!pre.skip) ev.push(...!mine && !b.zone && !b.boss && C.BOSS_ZONE_TOTAL && b.slots >= C.TEAM_SIZE && foes.length > 1 ? aoe(b, mon, foes) : attack(b, mon, mine ? target(mon, foes) : pick(foes), mine));
          if (adv.battle === b && curHp(mon) > 0) ev.push(...after(b, mon, mine));
          if (mine && (b.zone || b.boss) && adv.battle === b && !pre.skip) ev.push(...rage(b, ev));
          if (!mine && b.horde && adv.battle === b && !pre.skip) ev.push(...riposte(b, mon, ev));
          return ev;
        }
        return { step, curHp, maxHp, opened, meet, fresh, newSky, newHour, get ended() {
          return ended;
        }, get ties() {
          return ties;
        }, get tied() {
          return tied;
        } };
      }
      function fight(adv, max, share = null) {
        const b0 = adv.battle;
        if (!b0) return null;
        const elite = !!(b0.zone && b0.elite), run = runOf(adv);
        if (adv.event && !adv.event.raid || adv.pending || adv.tower || adv.zone?.mcap || b0.event || b0.reward || b0.chroma && !b0.enemies?.[0]?.nocatch || elite && (b0.megaRaid || b0.enemies?.length !== 1)) {
          if (run.by === "port") throw unported("fight");
          run.by = "game";
          return null;
        }
        if (run.by === "game") return null;
        run.by = "port";
        const w = world(adv, elite, true, false, share), open = w.opened(b0);
        let steps = 0, ev = [];
        while (adv.battle === b0 && !w.ended && steps < max) {
          if (adv.event?.loopSteps != null) adv.event.loopSteps++;
          ev = w.step();
          steps++;
        }
        return { ev, steps, ties: w.ties + open };
      }
      function away(adv, from, every, steps, loose = 0) {
        const z = adv.zone, v = adv.event, climb = adv.tower, elite = !!z?.elite, w = world(adv, elite, !climb, true), RD = NS.Raids, zone = z && LZ.get(z.id), hold = Math.pow(C.ELITE.CHROMA.CATCH, 0.25);
        const out = { steps: 0, won: 0, lost: 0, end: null, tied: null, foes: 0, gem: null, floor: null };
        let minute = -1, sky = null, up = true, past = false;
        const again = () => {
          adv.node = 0;
          G.healTeam();
          w.fresh();
        };
        const isUp = () => !z?.mch || NS.MegaChapters.active(z.mch), isPast = () => !!zone?.mega && NS.MegaRaid.closed();
        const skyAt = (at) => {
          G.setClock(at);
          return [WX?.current(adv.nodes[0]), NS.DAYTIME?.phase().key, isUp(), isPast(), ...elite || climb ? [] : [G.buffMult("capture"), G.buffMult("xp")]].join("|");
        };
        const closed = () => v ? RD.stale(v.date) || !!RD.stray?.() : elite && zone?.mega ? past || megaShut(z) : LZ.over(z.id) || LZ.shut(z.id);
        const done = () => v ? RD.done(v.reg, v.date, v.id) || v.date !== RD.dateKey() : !elite && !z.mch && (["done", "wait"].includes(LZ.state(zone)) || !!zone.forms && z.foe != null && LZ.foe(zone) !== z.foe);
        function over(ev) {
          const last = ev.at(-1);
          if (!elite) {
            const gem = ev.find((x) => x.type === "megaGem");
            if (w.ended === "lose") {
              out.lost++;
              if (z?.mch) NS.MegaChapters.lost?.(z.mch);
              again();
            } else if (last.type === "fled") out.lost += last.lost ? 1 : 0;
            else {
              out.won++;
              if (gem || w.ended === "caught") {
                out.end = "caught";
                out.gem = gem ? { key: gem.key, shiny: !!gem.shiny } : null;
              }
            }
            return;
          }
          if (last.reason === "stall") {
            out.lost++;
            again();
            return;
          }
          adv.node++;
          if (w.ended !== "win") {
            out.lost++;
            return;
          }
          out.won++;
          if (megaShut(z)) {
            out.end = "shut";
            return;
          }
          let k = 0;
          while (k < 4 && rnd() < hold) k++;
          if (k === 4) out.end = "caught";
        }
        function step() {
          const at = from + out.steps * every, min = Math.floor(at / 6e4), b = adv.battle, foes = b?.enemies, n = adv.nodes[adv.node];
          if (min !== minute) {
            const now = skyAt(at);
            if (loose && ((sky ?? now) !== now || skyAt(at + loose) !== now)) {
              out.end = "turn";
              return;
            }
            if (now !== sky || Math.floor(min / 60) !== Math.floor(minute / 60)) {
              sky = now;
              w.newHour();
            }
            minute = min;
            G.setClock(at);
            up = isUp();
            past = isPast();
          }
          G.setClock(at);
          if (!up) {
            out.end = "shut";
            return;
          }
          let ev = null;
          if (b || climb) ev = w.step();
          else if (closed()) out.end = "shut";
          else if (n) w.meet(n);
          else if (done()) out.end = "shut";
          else {
            if (v && typeof RD.lentJoin === "function") RD.lentJoin(v.reg);
            again();
          }
          if (w.ties) {
            const met = foes || adv.battle?.enemies || [], theirs = met.filter((m) => w.tied.includes(m.uid));
            Object.assign(out, { end: "tie", tied: [...w.tied.filter((u) => !theirs.some((m) => m.uid === u)).map((u) => G.getMon(u)), ...theirs].map((m) => m.id), foes: theirs.length });
          } else if (climb) {
            const end = ev.find((x) => x.type === "towerEnd");
            if (end) Object.assign(out, { end: "over", floor: end.floor });
          } else if (b && !adv.battle) over(ev);
        }
        return { out, run(until) {
          while (!out.end && out.steps < steps) {
            step();
            if (!out.end && !(++out.steps & 31) && Date.now() >= until) return false;
          }
          if (climb && !out.end) out.floor = (climb.kind === "candy" ? NS.CandyRun : NS.Tower).run()?.floor ?? null;
          return true;
        } };
      }
      function tower(adv, max) {
        if (!adv.tower) return null;
        const run = runOf(adv), w = run.world || (run.world = world(adv, false)), was = w.ties;
        let steps = 0, end = null;
        while (!end && adv.tower && steps < max) {
          end = w.step().find((e) => e.type === "towerEnd") || null;
          steps++;
        }
        return { end, steps, ties: w.ties - was };
      }
      const UG = NS.Underground, UC = C.UNDERGROUND;
      const ugReads = ["awayDice", "setDice", "sandbox", "freshState", "fixedRoll", "capFor", "rankOf", "xpForNext", "levelXp", "levelEvolution", "buddyKo", "buffMult", "behindMoney", "earn", "tally", "coinIn", "rand", "makeMon", "healTeam", "curHp", "regionDone", "famIds", "regionOfDex", "owns"];
      const ugOk = !!UG && !!UC?.LOOT && typeof UG.levelOf === "function" && typeof UG.wallMs === "function" && typeof UG.bandOf === "function" && typeof NS.Adventure?.ensure === "function" && ugReads.every((k) => typeof G[k] === "function");
      function ugPools(theme) {
        const regs = STORY.REGIONS, done = regs.filter((r) => r.dex && !r.follows && G.regionDone(r.key)), top = Math.max(151, ...done.map((r) => r.dex[1]));
        const pool = (lo, hi) => Object.values(G.DEX).filter((d) => d.id >= lo && d.id <= hi && !d.legendary && !d.mythical && !d.baby && !d.unique && d.types.some((t) => theme.types.includes(t)) && !(NS.EVOLUTIONS[d.id] || []).some((e) => e.to <= hi && G.DEX[e.to])).map((d) => d.id);
        const wild = pool(1, top), sin = regs.find((r) => r.key === "sinnoh")?.dex || [387, 493], total = (id) => Object.values(G.DEX[id].stats).reduce((s, v) => s + v, 0);
        const guard = pool(sin[0], sin[1]).sort((a, b) => total(b) - total(a)).slice(0, UC.GUARD_POOL);
        return { wild: wild.length ? wild : guard, guard: guard.length ? guard : wild };
      }
      function ugFloorMult(f) {
        const R = UC.FOE_RANKS;
        if (R) return 1 + Math.max(0, f - (R.FROM + UC.RANK_MAX * R.EVERY)) * (R.AFTER || 0);
        const deep = UC.DEEP_FROM || Infinity, deep2 = Math.max(deep, UC.DEEP2_FROM || Infinity), over = UC.DEEP_OVER ?? UC.OVER, flat = Math.ceil((100 - UC.LV0) / UC.STEP) + 1;
        return 1 + Math.max(0, Math.min(f, deep) - flat) * UC.OVER + Math.max(0, Math.min(f, deep2) - deep) * over + Math.max(0, f - deep2) * (UC.DEEP2_OVER ?? over);
      }
      function ugRanks(f) {
        const R = UC.FOE_RANKS;
        if (!R || f < R.FROM) return null;
        const x = (f - R.FROM) / R.EVERY, max = UC.RANK_MAX;
        if (x >= max) return { low: max, high: max, p: 1 };
        const hi = Math.floor(x) + 1;
        return { low: hi - 1, high: hi, p: x % 1 };
      }
      function ugPlan(pools, start, r, floorLimit = UC.FLOORS) {
        const lim = Math.min(UC.FLOORS, Math.max(start, Number(floorLimit) || UC.FLOORS));
        const nodes = [], floorAt = [], foes = [], gfoes = {}, camps = [], ranks = {}, granks = {}, extra = {};
        const base = { name: UC.PLACE, scene: UC.SCENE, bg: "cave" }, one = (list) => list[Math.floor(r() * list.length)];
        const entry = (id, f, rk) => rk ? [id, UG.levelOf(f), rk] : [id, UG.levelOf(f)];
        for (let f = 1; f <= lim; f++) {
          if (f < start) {
            foes.push(null);
            continue;
          }
          const foe = one(pools.wild);
          foes.push(foe);
          const R = ugRanks(f), rk = R ? R.p >= 1 || R.low === R.high || r() < R.p ? R.high : R.low : 0;
          if (rk) ranks[f] = rk;
          nodes.push({ ...base, type: "trainer", trainer: "Sauvage", sprite: "hiker", team: [entry(foe, f, rk)], statMult: ugFloorMult(f) });
          floorAt.push(f);
          const X = UC.EXTRA_FIGHTS, more = X && f > X.FROM ? X.MAX * Math.min(1, (f - X.FROM) / (X.TO - X.FROM)) : 0;
          for (let k = 0, n = Math.floor(more) + (more % 1 && r() < more % 1 ? 1 : 0); k < n; k++) {
            const id = one(pools.wild), rk2 = R ? R.p >= 1 || R.low === R.high || r() < R.p ? R.high : R.low : 0;
            (extra[f] || (extra[f] = [])).push(rk2 ? [id, rk2] : [id]);
            nodes.push({ ...base, type: "trainer", trainer: "Sauvage", sprite: "hiker", team: [entry(id, f, rk2)], statMult: ugFloorMult(f) });
            floorAt.push(f);
          }
          if (r() < UC.CAMP) {
            nodes.push({ ...base, type: "heal", name: "Campement" });
            floorAt.push(f);
            camps.push(f);
          }
          if (UC.GUARD_EVERY && f % UC.GUARD_EVERY === 0) {
            nodes.push({ ...base, type: "heal", name: "Campement" });
            floorAt.push(f);
            const id = one(pools.guard), rk3 = R?.high || 0;
            gfoes[f] = id;
            if (rk3) granks[f] = rk3;
            nodes.push({ ...base, type: "trainer", trainer: "Gardien", sprite: "hiker", guard: true, team: [entry(id, f, rk3)], statMult: ugFloorMult(f) * UC.GUARD_MULT });
            floorAt.push(f);
          }
        }
        return { nodes, floorAt, foes, gfoes, camps, ranks, granks, extra };
      }
      function ugLootTable() {
        const L = UC.LOOT, adv = G.S.adv, open = (reg) => STORY.regionUnlocked(reg, adv), seen = (id) => G.famIds(id).some((x) => G.S.dex[x]);
        const fossils = Object.entries(L.FOSSILS).filter(([reg]) => open(reg)).flatMap(([reg, list]) => list.filter(([id]) => !L.FOSSIL_AFTER?.includes(reg) || seen(id)).map(([id, lv]) => ({ id, lv, reg })));
        const itemOk = (it) => {
          if (it.endsWith("-stone") && !/^(fire|water|thunder|leaf|moon)-/.test(it)) return open(it === "sun-stone" ? "johto" : "sinnoh");
          const evos = Object.values(NS.EVOLUTIONS).flatMap((list) => list.filter((e) => e.item === it));
          return !evos.length || evos.some((e) => open(G.regionOfDex(e.to)));
        };
        const platesOn = () => {
          const WB = NS.WorldBoss, s = G.S, st = WB?.state();
          return !!WB?.open() && (!!s.wb?.live || !!st && st.phase !== "soon" && !(st.phase === "calm" && !st.n) || !!s.seen?.[493] || !!s.dex?.[493]);
        };
        return L.ITEMS.map((x) => ({ ...x, of: x.kind === "item" ? (x.of || [x.id]).filter(itemOk) : x.kind === "fossil" ? fossils : null })).filter((x) => (!x.of || x.of.length) && (x.kind !== "plate" || platesOn()));
      }
      function ugPlatesLeft() {
        const U = G.S.under || {}, held = new Set((U.slots || []).flatMap((s) => (Array.isArray(s?.res?.loot) ? s.res.loot : []).flat()).filter((x) => x?.k === "plate").map((x) => x.type));
        return Object.keys(UC.LOOT.PLATES).filter((t) => !U.plates?.[t] && !G.owns(NS.FORMS?.plateForm(t)) && !held.has(t));
      }
      function ugLoot(n, theme, start, seed, job) {
        var _a;
        const L = UC.LOOT, table = job.table || (job.table = ugLootTable()), mega = !!NS.Mega?.open?.();
        const mult = (+UC.START_BONUS?.[start] || 1) * (+UC.LOOT_MULT || 1);
        const basePlates = job.plates || (job.plates = ugPlatesLeft());
        const _lk = basePlates.length === 0 ? `*|${start}|${seed}` : `${theme.key}|${start}|${seed}`;
        const _lc = (_a = job.loots || (job.loots = {}))[_lk] || (_a[_lk] = { out: [], plates: basePlates.length ? [...basePlates] : [] });
        if (_lc.out.length >= n) return _lc.out.slice(0, n);
        let lp = job._lootPools;
        if (!lp || lp.mega !== mega) {
          const bandsN = (L.BANDS || [1]).length;
          const pn = [], pg = [], tn = [], tg = [], gn = [], gg = [], gtn = [], gtg = [];
          for (let b = 0; b < bandsN; b++) {
            const a = table.filter((x) => x.w[b] > 0 && (x.tier !== 4 || mega));
            const g = a.filter((x) => !!x.guard);
            const ga = a.filter((x) => x.kind === "geode");
            const gg0 = g.filter((x) => x.kind === "geode");
            pn.push(a);
            pg.push(g);
            gn.push(ga);
            gg.push(gg0);
            tn.push(a.reduce((s, x) => s + x.w[b], 0));
            tg.push(g.reduce((s, x) => s + x.w[b], 0));
            gtn.push(ga.reduce((s, x) => s + x.w[b], 0));
            gtg.push(gg0.reduce((s, x) => s + x.w[b], 0));
          }
          lp = job._lootPools = { mega, pn, pg, tn, tg, gn, gg, gtn, gtg };
        }
        const plates = _lc.plates, out = _lc.out, thTypes = theme.types || [];
        let curFKey = "", curK = 0, curBand = 0;
        const r = () => G.fixedRoll("under", curFKey, curK++);
        const weighArr = (list, tot) => {
          let v = r() * tot;
          for (let i = 0; i < list.length; i++) {
            v -= list[i].w[curBand];
            if (v < 0) return list[i];
          }
          return list[list.length - 1];
        };
        const weighPlates = () => {
          let tot = 0;
          for (let i = 0; i < plates.length; i++) tot += thTypes.includes(plates[i]) ? L.PLATE_THEME : 1;
          let v = r() * tot;
          for (let i = 0; i < plates.length; i++) {
            v -= thTypes.includes(plates[i]) ? L.PLATE_THEME : 1;
            if (v < 0) return plates[i];
          }
          return plates[plates.length - 1];
        };
        const count = (x) => {
          const v = x * mult;
          return Math.floor(v) + (r() < v % 1 ? 1 : 0);
        };
        const draw = (guard) => {
          const can = guard ? lp.pg[curBand] : lp.pn[curBand];
          if (!can || !can.length) return null;
          const got = weighArr(can, guard ? lp.tg[curBand] : lp.tn[curBand]), m = guard ? L.GUARD_MULT : 1;
          switch (got.kind) {
            case "money":
              return { k: "money", n: L.MONEY[curBand] * m };
            case "shards":
              return { k: "shards", n: L.SHARDS[curBand] * m };
            case "item":
              return { k: "item", id: got.of[Math.floor(r() * got.of.length)] };
            case "geode":
              return { k: "geode", t: got.tier };
            case "fossil": {
              const x = got.of[Math.floor(r() * got.of.length)];
              return { k: "fossil", id: x.id, lv: x.lv, reg: x.reg };
            }
            case "plate": {
              if (!plates.length) return null;
              const p = weighPlates();
              plates.splice(plates.indexOf(p), 1);
              const gCan = guard ? lp.gg[curBand] : lp.gn[curBand];
              const gTot = guard ? lp.gtg[curBand] : lp.gtn[curBand];
              return { k: "plate", type: p, t: gCan && gCan.length ? weighArr(gCan, gTot).tier : 0 };
            }
          }
          return null;
        };
        const rolls = (list, guard, times) => {
          for (let i = 0; i < times; i++) for (let t = 0; t < (r() < mult - 1 ? 2 : 1); t++) {
            const x = draw(guard);
            if (x) list.push(guard ? { ...x, guard: true } : x);
          }
        };
        for (let f = out.length + 1; f <= n; f++) {
          if (f < start) {
            out.push([]);
            continue;
          }
          curFKey = `${seed}:${f}`;
          curK = 0;
          curBand = UG.bandOf(f);
          const list = [{ k: "money", n: count(L.FIGHT[curBand]) }];
          rolls(list, false, L.WALL_ROLLS);
          if (UC.GUARD_EVERY && f % UC.GUARD_EVERY === 0) {
            list.push({ k: "shards", n: count(L.GUARD_SHARDS[curBand]), guard: true });
            rolls(list, true, L.GUARD_ROLLS);
          }
          out.push(list);
        }
        return out.slice(0, n);
      }
      const UG_KNOWN = 1e5;
      let ugParityChecked = false;
      let ugParityFailed = false;
      function canonMonForMemo(m) {
        if (!m) return "";
        const ban = Array.isArray(m.ban) && m.ban.length ? m.ban.slice().sort().join(",") : "";
        const t = m.taste;
        const tk = t ? `${t.h || ""}:${t.n || 0}:${t.up ? Object.keys(t.up).sort().map((k) => k + "=" + t.up[k]).join(",") : ""}` : "";
        const shKey = m.shiny ? m.sb != null ? `s${m.sb}` : "so" : "0";
        const lentKey = m.lent ? "L" : "O";
        const xpKey = !m.lent && (Number(m.level) || 1) < C.MAX_LEVEL ? `@x${Number(m.xp) || 0}` : "";
        return `${m.id}@${m.level || 1}@${m.rank || 0}@${shKey}@${lentKey}${xpKey}@${ban}@${tk}`;
      }
      async function verifyUgParity(team, theme, start, seed) {
        if (!ugOk || typeof UG?.simulate !== "function") return { ok: true, skipped: true };
        const simRes = ugSim(team, theme, start, seed, {}, true, true);
        const offRes = await UG.simulate(team, theme, start, seed);
        if (!simRes || !offRes) return { ok: true, skipped: true };
        const ok = Number(simRes.floors) === Number(offRes.floors);
        if (!ok) ugParityFailed = true;
        return { ok, fastFloors: simRes.floors, offFloors: offRes.floors };
      }
      function ugSim(team, theme, start = 1, seed = null, job = {}, fast = false, skipLoot = false) {
        var _a, _b, _c;
        if (!ugOk || !(Number.isInteger(seed) || typeof seed === "string" && seed !== "")) return null;
        let memoKey = "";
        if (fast && skipLoot && job && job.simMemo && !G.S?.link) {
          memoKey = `${theme.key}|${start}|${seed}|${team.map(canonMonForMemo).sort().join("|")}`;
          const hit = job.simMemo.get(memoKey);
          if (hit) return hit;
        }
        if (!(job.share?.size < UG_KNOWN)) job.share = /* @__PURE__ */ new Map();
        const fLim = fast && job.maxFloors ? Math.min(UC.FLOORS, Math.max(420, Number(job.maxFloors) + 20)) : UC.FLOORS;
        const dice = G.awayDice(`under|${seed}|fight`), _pk = `${theme.key}|${start}|${seed}|${fLim}`, plan = (_c = job.plans || (job.plans = {}))[_pk] || (_c[_pk] = ugPlan((_a = job.pools || (job.pools = {}))[_b = theme.key] || (_a[_b] = ugPools(theme)), start, G.awayDice(`under|${seed}|plan`), fLim));
        const real = G.S, fresh = G.freshState();
        const cloneMonFast = (m) => {
          const c = Object.assign({}, m);
          delete c.hp;
          delete c.status;
          if (c.ban) c.ban = c.ban.slice();
          if (c.taste) c.taste = { h: c.taste.h, n: c.taste.n, up: c.taste.up ? Object.assign({}, c.taste.up) : {}, sw: c.taste.sw ? Object.assign({}, c.taste.sw) : {} };
          return c;
        };
        fresh.mons = team.map((m) => fast ? cloneMonFast(m) : (() => {
          const c = JSON.parse(JSON.stringify(m));
          delete c.hp;
          delete c.status;
          return c;
        })());
        const lent = fresh.mons.filter((m) => m.lent).map((m) => [m.uid, m]);
        if (lent.length) fresh.fl = { copies: Object.fromEntries(lent) };
        fresh.team = fresh.mons.map((m) => m.uid);
        fresh.link = real.link ? fast ? real.link : JSON.parse(JSON.stringify(real.link)) : fresh.link;
        fresh.trainer = real.trainer;
        fresh.muted = true;
        const uids = fresh.team, from = real.adv, link = fresh.link && (fast ? fresh.link : JSON.parse(JSON.stringify(fresh.link)));
        const allMaxLv = fast && team.every((m) => (Number(m.level) || 0) >= C.MAX_LEVEL);
        if (fast && !(job.foeFig?.size < 5e4)) job.foeFig = /* @__PURE__ */ new Map();
        if (fast && (!job.ugCaches || job.ugCaches.memo.size > 16e4 || job.ugCaches.picks.size > 28e3)) {
          job.ugCaches = { memo: /* @__PURE__ */ new Map(), picks: /* @__PURE__ */ new Map(), sure: /* @__PURE__ */ new Map(), ails: /* @__PURE__ */ new Map() };
        }
        const xp = fast ? null : Object.fromEntries(uids.map((u) => [u, []]));
        const hp = fast ? null : Object.fromEntries(uids.map((u) => [u, []]));
        const got = fast ? null : Object.fromEntries(uids.map((u) => [u, 0]));
        const at = fast ? null : [];
        let steps = 0, floors = 0, guards = 0, lost = null, wall = 0;
        const shuffle = (a) => {
          const v = [...a];
          for (let i = v.length - 1; i > 0; i--) {
            const j = Math.floor(G.random() * (i + 1));
            [v[i], v[j]] = [v[j], v[i]];
          }
          return v;
        };
        G.sandbox(fresh, () => {
          const adv = NS.Adventure.ensure();
          G.S.team = [...uids];
          G.S.link = link;
          Object.assign(adv, { unlocked: from?.unlocked || 0, badges: [...from?.badges || []], chapter: from?.chapter || 0 });
          Object.assign(adv, { nodes: plan.nodes, node: 0, battle: null, pending: null, event: null, zone: null, tower: null, _ugFast: !!fast, _ugAllMaxLv: allMaxLv, _ugFoeFig: fast ? job.foeFig : null, _ugCaches: fast ? job.ugCaches : null });
          NS.Adventure.ensure();
          G.setDice(dice);
          try {
            const S = G.S, w = world(adv, false, false, false, fast ? null : job.share);
            const mark = fast ? null : (n) => {
              for (; at.length < n; ) {
                if (at.length + 1 < start) {
                  at.push(0);
                  for (const u of uids) {
                    xp[u].push(0);
                    hp[u].push(1);
                  }
                  continue;
                }
                const f = at.length, up = uids.filter((u) => (hp[u][f - 1] ?? 1) > 0).length;
                wall += UC.FLOOR_EXTRA + UG.wallMs(up, start, at.length + 1) / UC.STEP_MS;
                at.push(Math.round(steps + wall));
                for (const u of uids) xp[u].push(got[u]);
                for (const m of S.mons) hp[m.uid]?.push(Math.round(w.curHp(m) / w.maxHp(m) * 100) / 100);
              }
            };
            for (; ; ) {
              if (!adv.battle) {
                if (Array.isArray(S.team)) S.team = shuffle(S.team);
                if (Array.isArray(S.road)) S.road = shuffle(S.road);
              }
              const was = adv.node, ev = w.step();
              steps++;
              if (fast) {
                if (w.ended === "lose") {
                  lost = plan.nodes[was]?.guard ? "guard" : "wild";
                  break;
                }
                if (w.ended === "end") {
                  floors = UC.FLOORS;
                  break;
                }
                const f = (plan.floorAt[adv.node] ?? UC.FLOORS + 1) - 1;
                if (f > floors) floors = f;
              } else {
                for (const x of ev) if (x.type === "xp" && got[x.uid] != null) got[x.uid] += x.amount || 0;
                if (ev.some((x) => x.type === "defeat")) {
                  lost = plan.nodes[was]?.guard ? "guard" : "wild";
                  break;
                }
                if (w.ended === "end") {
                  mark(UC.FLOORS);
                  floors = UC.FLOORS;
                  break;
                }
                if (adv.node > was && plan.nodes[was]?.guard) guards++;
                const f = (plan.floorAt[adv.node] ?? UC.FLOORS + 1) - 1;
                if (f > floors) {
                  floors = f;
                  mark(floors);
                }
              }
              if (steps > 2e5) break;
            }
            job.ties = w.ties;
          } finally {
            G.setDice(null);
          }
        });
        if (fast) {
          const outRes = { floors, loot: skipLoot ? null : ugLoot(floors, theme, start, seed, job), steps, lost };
          if (!ugParityChecked && !lent.length && !job.ties && typeof UG?.simulate === "function" && typeof window !== "undefined") {
            ugParityChecked = true;
            const snapTeam = team.slice();
            const snapFloors = floors;
            setTimeout(() => {
              try {
                const p = UG.simulate(snapTeam, theme, start, seed);
                if (p && typeof p.then === "function") {
                  p.then((off) => {
                    if (off && Number.isFinite(Number(off.floors)) && Number(off.floors) !== Number(snapFloors)) {
                      ugParityFailed = true;
                    }
                  }).catch(() => {
                  });
                }
              } catch {
              }
            }, 1800);
          }
          if (memoKey && job?.simMemo && !ugParityFailed) {
            if (job.simMemo.size > 3e4) job.simMemo.clear();
            job.simMemo.set(memoKey, outRes);
          }
          return outRes;
        }
        const last = at[at.length - 1] ?? 0, keep = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => +k <= floors + 1));
        const ranks = keep(plan.ranks), granks = keep(plan.granks), extra = keep(plan.extra);
        return {
          floors,
          guards,
          loot: ugLoot(floors, theme, start, seed, job),
          foes: plan.foes.slice(0, floors + 1),
          gfoes: keep(plan.gfoes),
          camps: plan.camps.filter((f) => f <= floors + 1),
          ...Object.keys(ranks).length ? { ranks } : {},
          ...Object.keys(granks).length ? { granks } : {},
          ...Object.keys(extra).length ? { extra } : {},
          at,
          xp,
          hp,
          steps,
          end: floors >= UC.FLOORS ? last : Math.max(last, Math.round(steps + wall)),
          lost
        };
      }
      return {
        fight,
        tower,
        away,
        ugSim: ugOk ? ugSim : null,
        ugLoot: ugOk ? (n, theme, start, seed, job = {}) => ugLoot(n, theme, start, seed, job) : null,
        ugPools: ugOk ? ugPools : null,
        ugLootTable: ugOk ? ugLootTable : null,
        ugPlatesLeft: ugOk ? ugPlatesLeft : null,
        verifyUgParity: ugOk ? verifyUgParity : null,
        isUgParityFallback: () => ugParityFailed
      };
    }
    try {
      return btMakeEngine();
    } catch (e) {
      return null;
    }
  }
  function ugTopFloor(T, slot) {
    if (!slot) return 0;
    try {
      if (slot.recalled != null && T?.Underground && typeof T.Underground.progress === "function") {
        const p = T.Underground.progress(slot);
        if (p && Number.isFinite(Number(p.floor))) return Number(p.floor);
      }
    } catch {
    }
    return Number(slot?.res?.floors) || 0;
  }
  var _simPortByT = /* @__PURE__ */ new WeakMap();
  function createSimPort(T) {
    if (!T || typeof T !== "object") return paoyeMakeBattlePort(T);
    let p = _simPortByT.get(T);
    if (!p) {
      p = paoyeMakeBattlePort(T);
      if (p) _simPortByT.set(T, p);
    }
    return p;
  }

  // src/engine/ug-solver.js
  function getOfficialGeodeWeights(T) {
    const UC = T?.CONFIG?.UNDERGROUND || {};
    const prices = Array.isArray(UC.GEM_PRICE) && UC.GEM_PRICE.length >= 5 ? UC.GEM_PRICE : [100, 170, 340, 1e3, 5e3];
    const up = Array.isArray(UC.GEODE_UP) ? UC.GEODE_UP : [0.1, 0.06, 0.03];
    const legPrice = Number(prices[3]) || 1e3;
    const supPrice = Math.round(legPrice * 3);
    const megaOpen = !!(T?.Mega && typeof T.Mega.open === "function" ? T.Mega.open() : true);
    const w4 = megaOpen ? supPrice : 0;
    const w3 = legPrice;
    const u2 = Number(up[2]) || 0;
    const u1 = Number(up[1]) || 0;
    const u0 = Number(up[0]) || 0;
    const w2 = (Number(prices[2]) || 340) * (1 - u2) + w3 * u2;
    const w1 = (Number(prices[1]) || 170) * (1 - u1) + w2 * u1;
    const w0 = (Number(prices[0]) || 100) * (1 - u0) + w1 * u0;
    return {
      weights: [w0, w1, w2, w3, w4],
      legPrice,
      supPrice,
      megaOpen
    };
  }
  function computeTierUnit(allStarts, { legPrice, megaOpen }) {
    const maxStart = allStarts.length ? Math.max(...allStarts) : 1;
    const stageK = maxStart >= 150 ? 1 : maxStart >= 100 ? 0.8 : maxStart >= 75 ? 0.62 : maxStart >= 50 ? 0.48 : maxStart >= 25 ? 0.36 : 0.28;
    const megaK = megaOpen ? 1 : 0.85;
    return Math.max(1, legPrice * stageK * megaK);
  }
  var MINE_TIERS = [
    { key: "SSS", rank: 6, badge: "\u2604\uFE0FSSS\xB7\u7956\u575F\u5192\u9752\u70DF", sub: "\u5929\u547D\u6838\u7206\u795E\u77FF \xB7 \u738B\u724C\u503E\u5DE2\u800C\u51FA\uFF0C\u4E0D\u6316\u8840\u4E8F\u4E00\u4E2A\u4EBF", cls: "pd-mine-sss", tone: "tier-4" },
    { key: "SS", rank: 5, badge: "\u{1F451}SS\xB7\u6316\u7A7F\u5370\u949E\u673A", sub: "\u7206\u4ED3\u4F20\u8BF4\u91D1\u8109 \xB7 \u91CD\u5175\u8F70\u70B8\uFF0C\u76F4\u63A5\u628A\u5730\u5FC3\u62BD\u5E72", cls: "pd-mine-ss", tone: "tier-3" },
    { key: "S", rank: 4, badge: "\u{1F525}S\xB7\u80A5\u5230\u6D41\u6CB9", sub: "\u9AD8\u80FD\u5BCC\u77FF \xB7 \u4E3B\u529B\u4F18\u5148\u5403\u5E72\u62B9\u51C0", cls: "pd-mine-s", tone: "tier-3" },
    { key: "A", rank: 3, badge: "\u{1F48E}A\xB7\u7A33\u8D5A\u5C0F\u91D1\u5E93", sub: "\u4F18\u8D28\u4E2D\u575A\u77FF \xB7 \u7A33\u63A8\u7A33\u8FDB\u8D26\uFF0C\u6027\u4EF7\u6BD4\u5F88\u9999", cls: "pd-mine-a", tone: "tier-2" },
    { key: "B", rank: 2, badge: "\u2696\uFE0FB\xB7\u6E29\u9971\u6253\u5DE5\u4EBA", sub: "\u5E38\u89C4\u4FDD\u5E95\u77FF \xB7 \u4E0D\u4E8F\u4E0D\u8D5A\uFF0C\u738B\u724C\u7559\u7ED9\u5927\u77FF", cls: "pd-mine-b", tone: "tier-1" },
    { key: "C", rank: 1, badge: "\u{1FAA8}C\xB7\u4E10\u5E2E\u5403\u571F\u77FF", sub: "\u6E05\u6C64\u5BE1\u6C34\u8D2B\u77FF \xB7 \u66FF\u8865\u6253\u5DE5\u51D1\u6570\uFF0C\u7EDD\u4E0D\u4EA4\u738B\u724C", cls: "pd-mine-c", tone: "tier-0" },
    { key: "D", rank: 0, badge: "\u{1F480}D\xB7\u77FF\u6E23\u5929\u5751", sub: "\u8840\u4E8F\u7FFB\u8F66\u9884\u8B66\uFF01\u5EFA\u8BAE\u8DF3\u8FC7\u6362\u69FD\u522B\u9001\u4EBA\u5934", cls: "pd-mine-d", tone: "danger" }
  ];
  function classifyMineTier(worth, tierUnit, { supCount = 0, pushed = 999, mode = "online" } = {}) {
    const eqL = (Number(worth) || 0) / Math.max(1, tierUnit);
    if (mode === "offline") {
      if (pushed < 15 && eqL < 4) return { ...MINE_TIERS[6], eqL };
      if (eqL >= 10.2 || supCount >= 2 && eqL >= 8.8) return { ...MINE_TIERS[0], eqL };
      if (eqL >= 8.5) return { ...MINE_TIERS[1], eqL };
      if (eqL >= 6.8) return { ...MINE_TIERS[2], eqL };
      if (eqL >= 5.3) return { ...MINE_TIERS[3], eqL };
      if (eqL >= 4) return { ...MINE_TIERS[4], eqL };
      if (eqL >= 2.8) return { ...MINE_TIERS[5], eqL };
      return { ...MINE_TIERS[6], eqL };
    }
    if (pushed < 15 && eqL < 3.4) return { ...MINE_TIERS[6], eqL };
    if (eqL >= 7.9) return { ...MINE_TIERS[0], eqL };
    if (eqL >= 6.7) return { ...MINE_TIERS[1], eqL };
    if (eqL >= 5.7) return { ...MINE_TIERS[2], eqL };
    if (eqL >= 4.6) return { ...MINE_TIERS[3], eqL };
    if (eqL >= 3.4) return { ...MINE_TIERS[4], eqL };
    if (eqL >= 2.2) return { ...MINE_TIERS[5], eqL };
    return { ...MINE_TIERS[6], eqL };
  }
  function isUndergroundServerSeeded(T) {
    if (!T) return false;
    if (T.CONFIG?.SOLO) return false;
    if (T.Cloud && T.Cloud.eggServer) return true;
    try {
      const host = typeof location !== "undefined" ? String(location.hostname || "") : "";
      if (host && host !== "localhost" && host !== "127.0.0.1" && localStorage.getItem("pokecatch-cloud-user")) return true;
    } catch {
    }
    return false;
  }
  function getUndergroundMaxDay(T) {
    const U = T?.Underground, UC = T?.CONFIG?.UNDERGROUND || {}, under = T?.Game?.S?.under || {};
    try {
      if (U && typeof U.perDay === "function") {
        const n = Number(U.perDay());
        if (Number.isFinite(n) && n > 0) return n;
      }
    } catch {
    }
    const base = Number(UC.PER_DAY) || 8;
    const perBought = Array.isArray(UC.PER_BOUGHT) ? UC.PER_BOUGHT : [1, 1, 0];
    const extra = Math.min(Number(under.extra) || 0, perBought.length);
    let sum = base;
    for (let i = 0; i < extra; i++) sum += Number(perBought[i]) || 0;
    return sum;
  }
  function buildExpectedLootCurve(T, start, maxFloors = 500, portOverride = null) {
    const UC = T?.CONFIG?.UNDERGROUND || {};
    const L = UC.LOOT || {};
    const { weights, megaOpen } = getOfficialGeodeWeights(T);
    const bands = Array.isArray(L.BANDS) ? L.BANDS : [1, 25, 50, 75, 100, 150, 200];
    const port = portOverride || createSimPort(T);
    const tableItems = port && typeof port.ugLootTable === "function" ? (() => {
      try {
        return port.ugLootTable() || [];
      } catch {
        return L.ITEMS || [];
      }
    })() : Array.isArray(L.ITEMS) ? L.ITEMS : [];
    const platesLeft = port && typeof port.ugPlatesLeft === "function" ? (() => {
      try {
        return port.ugPlatesLeft() || [];
      } catch {
        return [];
      }
    })() : [];
    const hasPlatesLeft = platesLeft.length > 0;
    const moneyBase = Array.isArray(L.MONEY) ? L.MONEY : [150, 300, 450, 600, 800, 1e3, 1e3];
    const fightMoney = Array.isArray(L.FIGHT) ? L.FIGHT : [100, 150, 200, 250, 300, 350, 350];
    const shardBase = Array.isArray(L.SHARDS) ? L.SHARDS : [1, 1, 1, 1, 2, 2, 2];
    const guardShard = Array.isArray(L.GUARD_SHARDS) ? L.GUARD_SHARDS : [1, 1, 1, 1, 2, 3, 3];
    const guardEvery = Number(UC.GUARD_EVERY) || 10;
    const wallRolls = Number(L.WALL_ROLLS) || 2;
    const guardRolls = Number(L.GUARD_ROLLS) || 2;
    const guardMult = Number(L.GUARD_MULT) || 3;
    const lootMult = Number(UC.LOOT_MULT) || 1.2;
    const startBonus = Number(UC.START_BONUS?.[start]) || 1;
    const mult = startBonus * lootMult;
    const rollPasses = 1 + Math.min(1, Math.max(0, mult - 1));
    const worth = new Float64Array(maxFloors + 1);
    const hiWorth = new Float64Array(maxFloors + 1);
    const worthWithPlates = new Float64Array(maxFloors + 1);
    const money = new Float64Array(maxFloors + 1);
    const shards = new Float64Array(maxFloors + 1);
    const geodes = [
      new Float64Array(maxFloors + 1),
      new Float64Array(maxFloors + 1),
      new Float64Array(maxFloors + 1),
      new Float64Array(maxFloors + 1),
      new Float64Array(maxFloors + 1)
    ];
    const exactBand = bands.map((_, bi) => {
      const calcPool = (guardOnly) => {
        let tot = 0;
        const g = [0, 0, 0, 0, 0];
        let mp = 0, sp = 0, pp = 0;
        for (const it of tableItems) {
          const wt = Number(it.w?.[bi]) || 0;
          if (wt <= 0) continue;
          if (it.kind === "geode" && it.tier === 4 && !megaOpen) continue;
          if (guardOnly && !it.guard) continue;
          tot += wt;
          if (it.kind === "geode") g[Number(it.tier) || 0] += wt;
          else if (it.kind === "money") mp += wt;
          else if (it.kind === "shards") sp += wt;
          else if (it.kind === "plate") pp += wt;
        }
        const d = Math.max(1e-9, tot);
        return { g: g.map((v) => v / d), mp: mp / d, sp: sp / d, pp: pp / d };
      };
      return { wall: calcPool(false), guard: calcPool(true) };
    });
    let wAcc = 0, hiAcc = 0, mAcc = 0, sAcc = 0;
    const gAcc = [0, 0, 0, 0, 0];
    for (let f = 1; f <= maxFloors; f++) {
      if (f >= start) {
        let bi = 0;
        for (let i = 0; i < bands.length; i++) if (f >= bands[i]) bi = i;
        const isGuard = guardEvery > 0 && f % guardEvery === 0;
        const wRolls = wallRolls * rollPasses;
        const wp = exactBand[bi].wall;
        let floorW = 0, floorHi = 0;
        for (let ti = 0; ti < 5; ti++) {
          const eg = wp.g[ti] * wRolls;
          gAcc[ti] += eg;
          floorW += eg * weights[ti];
          if (ti === 3 || ti === 4) floorHi += eg * weights[ti];
        }
        mAcc += (Number(fightMoney[bi]) || 300) * mult + wp.mp * wRolls * (Number(moneyBase[bi]) || 1e3);
        sAcc += wp.sp * wRolls * (Number(shardBase[bi]) || 2);
        if (isGuard) {
          const gRolls = guardRolls * rollPasses;
          const gp = exactBand[bi].guard;
          for (let ti = 0; ti < 5; ti++) {
            const eg = gp.g[ti] * gRolls;
            gAcc[ti] += eg;
            floorW += eg * weights[ti];
            if (ti === 3 || ti === 4) floorHi += eg * weights[ti];
          }
          mAcc += gp.mp * gRolls * (Number(moneyBase[bi]) || 1e3) * guardMult;
          sAcc += (Number(guardShard[bi]) || 3) * mult + gp.sp * gRolls * (Number(shardBase[bi]) || 2) * guardMult;
        }
        wAcc += floorW;
        hiAcc += floorHi;
      }
      worth[f] = wAcc;
      hiWorth[f] = hiAcc;
      worthWithPlates[f] = wAcc + (hasPlatesLeft ? 0 : 0);
      money[f] = mAcc;
      shards[f] = sAcc;
      for (let ti = 0; ti < 5; ti++) geodes[ti][f] = gAcc[ti];
    }
    return { worth, hiWorth, worthWithPlates, money, shards, geodes, mult };
  }
  function getTypeFit(T, mon, themeTypes) {
    const dex = T.Game?.DEX?.[mon.id];
    if (!dex || !dex.types) return 1;
    const chart = T.TYPE_CHART || {};
    let best = 0.7;
    for (const mt of dex.types) {
      let sum = 0;
      for (const tt of themeTypes) sum += chart[mt]?.[tt] ?? 1;
      const avg = sum / Math.max(1, themeTypes.length);
      if (avg > best) best = avg;
    }
    let defPen = 0;
    for (const tt of themeTypes) {
      let m = 1;
      for (const mt of dex.types) m *= chart[tt]?.[mt] ?? 1;
      defPen += m;
    }
    const defAvg = defPen / Math.max(1, themeTypes.length);
    return best / Math.sqrt(Math.max(0.45, defAvg));
  }
  var _themeRepCache = /* @__PURE__ */ new Map();
  var _counterScoreCache = /* @__PURE__ */ new Map();
  function buildThemeCounterPool(T, themeObj, portOverride = null) {
    const cached = _themeRepCache.get(themeObj?.key);
    if (cached) return cached;
    const pickEven = (arr, n) => {
      if (arr.length <= n) return arr;
      const out = [];
      const step = arr.length / n;
      for (let i = 0; i < n; i++) out.push(arr[Math.floor(i * step)]);
      return out;
    };
    let wild = [], guard = [];
    const port = portOverride || createSimPort(T);
    if (port && typeof port.ugPools === "function" && themeObj) {
      try {
        const p = port.ugPools(themeObj);
        if (p?.wild?.length) wild = p.wild.slice();
        if (p?.guard?.length) guard = p.guard.slice();
      } catch {
      }
    }
    if (!wild.length || !guard.length) {
      const G = T.Game;
      const types = new Set(themeObj?.types || []);
      for (const [idStr, d] of Object.entries(G?.DEX || {})) {
        const id = Number(idStr);
        if (!d || !d.types || d.mega || d.legendary || d.mythical) continue;
        if (!d.types.some((tp) => types.has(tp))) continue;
        const bst = Object.values(d.stats || {}).reduce((a, b) => a + b, 0);
        if (bst >= 500) guard.push(id);
        else if (bst >= 380) wild.push(id);
      }
    }
    const res = { wild: pickEven(wild, 5), guard: pickEven(guard, 3) };
    if (themeObj?.key) _themeRepCache.set(themeObj.key, res);
    return res;
  }
  function getMonPower(T, mon) {
    const G = T.Game;
    if (G && typeof G.statsOf === "function") {
      try {
        const s = G.statsOf(mon, true);
        if (s) {
          const sum = (s.hp || 0) + (s.atk || 0) + (s.def || 0) + (s.spa || 0) + (s.spd || 0) + (s.spe || 0);
          if (sum > 0) return sum;
        }
      } catch {
      }
    }
    const dex = G?.DEX?.[mon.id];
    if (!dex || !dex.stats) return 0;
    const lv = Number(mon.level) || 1;
    const rk = G?.rankOf ? G.rankOf(mon) : Number(mon.rank) || 0;
    const bst = Object.values(dex.stats).reduce((a, b) => a + b, 0);
    const shinyM = mon.shiny ? 1.15 : 1;
    const rankM = Math.pow(T.CONFIG?.UNDERGROUND?.RANK_STAT || 1.15, rk);
    return bst * (lv / 100) * rankM * shinyM;
  }
  function getThemeCounterScore(T, mon, themeObj, poolCache, powerMap) {
    const friendBias = mon.lent ? 1 + ((Number(mon.lent.lootMult) || 1) - 1) * 0.35 + ((Number(mon.lent.fpLv) || 0) === 0 ? 0.01 : 0) : 1;
    const banStr = Array.isArray(mon.ban) && mon.ban.length ? mon.ban.join(",") : "";
    const tasteStr = mon.taste ? `${mon.taste.h || ""}:${mon.taste.n || 0}` : "";
    const ck = `${mon.id}|${themeObj.key}|${mon.level}|${mon.rank || 0}|${mon.shiny ? mon.sb ?? 1 : 0}|${banStr}|${tasteStr}`;
    const cachedScore = _counterScoreCache.get(ck);
    if (cachedScore !== void 0) return cachedScore * friendBias;
    const cp = T?.Adventure?.counterParts;
    if (typeof cp === "function") {
      try {
        let rep = poolCache.get(themeObj.key);
        if (!rep) {
          rep = buildThemeCounterPool(T, themeObj);
          poolCache.set(themeObj.key, rep);
        }
        const evalList = (ids, rankVal) => {
          if (!ids.length) return 0;
          let sum = 0;
          for (const fid of ids) {
            const r = cp(mon, { id: fid, level: 100, rank: rankVal }, 100);
            sum += Math.max(0, Number(r?.value) || 0);
          }
          return sum / ids.length;
        };
        const wVal = evalList(rep.wild, 2);
        const gVal = evalList(rep.guard, 4);
        const combined = wVal * 0.82 + gVal * 0.18;
        if (combined > 0) {
          if (_counterScoreCache.size > 24e3) _counterScoreCache.clear();
          _counterScoreCache.set(ck, combined);
          return combined * friendBias;
        }
      } catch {
      }
    }
    const basePow = powerMap.get(mon.uid) ?? getMonPower(T, mon);
    return basePow * Math.pow(Math.max(0.35, getTypeFit(T, mon, themeObj.types || [])), 0.78) * friendBias;
  }
  function isValidUgTeam(T, trio, friendUseCount = null) {
    if (!trio || trio.length !== 3) return false;
    return isTeamLegalApart(T, trio, { maxMega: 1, maxLent: 1, friendUseCount, maxPerFriend: 3 });
  }
  function getTeamFriendPriority(team) {
    let best = 0;
    for (const m of team || []) {
      if (!m || !m.lent) continue;
      const pct = Number(m.lent.lootBonusPct) || 0;
      const fpLv = Number(m.lent.fpLv) || 0;
      const sc = pct > 0 ? 100 + pct * 10 + fpLv : 10;
      if (sc > best) best = sc;
    }
    return best;
  }
  function getTeamFriendLootBonus(team) {
    let best = 1;
    for (const m of team || []) {
      if (m && m.lent && Number(m.lent.lootMult) > best) best = Number(m.lent.lootMult);
    }
    return best;
  }
  function initFriendUsedMap(T) {
    const map = /* @__PURE__ */ new Map();
    try {
      const st = T?.FriendLend?.st?.() || T?.Game?.S?.fl;
      const usedObj = st?.used || {};
      for (const [k, raw] of Object.entries(usedObj)) {
        if (!raw) continue;
        const ks = String(k);
        if (ks.startsWith("f:")) {
          const fid = ks.split(":")[1] || "";
          if (fid) map.set(fid, (map.get(fid) || 0) + 1);
        } else {
          const n = Number(raw) || 0;
          if (n > 0) map.set(ks, (map.get(ks) || 0) + n);
        }
      }
    } catch {
    }
    return map;
  }
  function formatFriendGainNote(borrowedMon, extraMoney, extraShards) {
    if (!borrowedMon) return "";
    const name = borrowedMon.lent?.name || "\u597D\u53CB";
    const fpLv = Number(borrowedMon.lent?.fpLv) || 0;
    const pct = Number(borrowedMon.lent?.lootBonusPct) || 0;
    const gainParts = [];
    if (extraMoney >= 1e3) {
      gainParts.push(extraMoney >= 1e4 ? `+${(extraMoney / 1e4).toFixed(1)}\u4E07\u20BD` : `+${Math.round(extraMoney).toLocaleString("en-US")}\u20BD`);
    }
    if (extraShards >= 1) {
      gainParts.push(`+${Math.round(extraShards)}\u788E\u7247`);
    }
    const lvTxt = fpLv > 0 ? ` \xB7 \u53CB\u8C0ALv.${fpLv}` : "";
    const bonusTxt = pct > 0 ? ` (+${pct}%${gainParts.length ? ` \xB7 \u591A\u8D5A ${gainParts.join(" / ")}` : "\u6536\u76CA"})` : "";
    return `\u501F\u81EA ${name}${lvTxt}${bonusTxt}`;
  }
  function compute12ThemeAtlas(T, ownedMons = null) {
    const G = T?.Game, UC = T?.CONFIG?.UNDERGROUND;
    const themes = UC?.THEMES || [];
    if (!G || !themes.length) return { byTheme: {}, monCoverage: /* @__PURE__ */ new Map(), weakThemes: [], avgScore: 0 };
    const rawMons = Array.isArray(ownedMons) ? ownedMons : getAllOwnedMons(T).filter((m) => m && m.id && !m.lent && (Number(m.level) || 1) >= 40);
    const powerMap = /* @__PURE__ */ new Map();
    for (const m of rawMons) powerMap.set(m.uid, getMonPower(T, m));
    let mons = rawMons;
    if (rawMons.length > 96) {
      const sortedPow = rawMons.slice().sort((a, b) => (powerMap.get(b.uid) || 0) - (powerMap.get(a.uid) || 0));
      const sel = [];
      const seen = /* @__PURE__ */ new Set();
      const tpCnt = /* @__PURE__ */ Object.create(null);
      for (let i = 0; i < sortedPow.length; i++) {
        const m = sortedPow[i];
        if (i < 72) {
          sel.push(m);
          seen.add(m.uid);
          for (const tp of G.DEX?.[m.id]?.types || []) tpCnt[tp] = (tpCnt[tp] || 0) + 1;
        } else {
          const tps = G.DEX?.[m.id]?.types || [];
          if (tps.some((tp) => (tpCnt[tp] || 0) < 6) && !seen.has(m.uid)) {
            sel.push(m);
            seen.add(m.uid);
            for (const tp of tps) tpCnt[tp] = (tpCnt[tp] || 0) + 1;
          }
        }
      }
      mons = sel;
    }
    const poolCache = /* @__PURE__ */ new Map();
    const byTheme = /* @__PURE__ */ Object.create(null);
    const monCoverage = /* @__PURE__ */ new Map();
    const themeScores = [];
    for (const th of themes) {
      const ranked = mons.map((m) => ({ m, sc: getThemeCounterScore(T, m, th, poolCache, powerMap) })).sort((a, b) => b.sc - a.sc);
      const main = [];
      const sub = [];
      const pickValid = (dst, exclSet) => {
        for (const item of ranked) {
          if (dst.length >= 3) break;
          if (exclSet.has(item.m.uid)) continue;
          const cand = dst.concat([item.m]);
          if (isTeamLegalApart(T, cand, { maxMega: 1, maxLent: 1 })) {
            dst.push(item.m);
            exclSet.add(item.m.uid);
          }
        }
      };
      const takenMain = /* @__PURE__ */ new Set();
      pickValid(main, takenMain);
      pickValid(sub, new Set(takenMain));
      const mainPower = main.reduce((s, m) => s + getThemeCounterScore(T, m, th, poolCache, powerMap), 0);
      const subPower = sub.reduce((s, m) => s + getThemeCounterScore(T, m, th, poolCache, powerMap), 0);
      const dropRatio = mainPower > 0 ? (mainPower - subPower) / mainPower : 0;
      byTheme[th.key] = {
        key: th.key,
        types: th.types || [],
        main,
        sub,
        mainPower: Math.round(mainPower),
        subPower: Math.round(subPower),
        dropRatio
      };
      themeScores.push({ key: th.key, power: mainPower });
      for (const m of main) {
        let rec = monCoverage.get(String(m.uid));
        if (!rec) {
          rec = { mainThemes: [], subThemes: [] };
          monCoverage.set(String(m.uid), rec);
        }
        rec.mainThemes.push(th.key);
      }
      for (const m of sub) {
        let rec = monCoverage.get(String(m.uid));
        if (!rec) {
          rec = { mainThemes: [], subThemes: [] };
          monCoverage.set(String(m.uid), rec);
        }
        rec.subThemes.push(th.key);
      }
    }
    themeScores.sort((a, b) => a.power - b.power);
    const avgScore = themeScores.reduce((s, x) => s + x.power, 0) / Math.max(1, themeScores.length);
    const weakThemes = themeScores.slice(0, Math.min(3, themeScores.length)).map((x) => x.key);
    return { byTheme, monCoverage, weakThemes, avgScore };
  }
  function buildLootPrefix(port, themeObj, start, seed, maxFloors, weights, plateWorth, job) {
    const noPlates = Array.isArray(job.plates) && job.plates.length === 0;
    const key = noPlates ? `pfx|*|${start}|${seed}` : `pfx|${themeObj.key}|${start}|${seed}`;
    if (job._pfx && job._pfx[key]) return job._pfx[key];
    const lootArr = port.ugLoot(maxFloors, themeObj, start, seed, job);
    const keyAfter = Array.isArray(job.plates) && job.plates.length === 0 ? `pfx|*|${start}|${seed}` : key;
    if (keyAfter !== key && job._pfx && job._pfx[keyAfter]) return job._pfx[keyAfter];
    const worth = new Float64Array(maxFloors + 1);
    const hiWorth = new Float64Array(maxFloors + 1);
    const high = new Int32Array(maxFloors + 1);
    const sup = new Int32Array(maxFloors + 1);
    const money = new Float64Array(maxFloors + 1);
    const shards = new Int32Array(maxFloors + 1);
    let wSum = 0, hiSum = 0, hSum = 0, supSum = 0, mSum = 0, sSum = 0;
    for (let f = 1; f <= maxFloors; f++) {
      const row = lootArr[f - 1] || [];
      for (let i = 0; i < row.length; i++) {
        const x = row[i];
        if (!x) continue;
        if (x.k === "geode") {
          const w = weights[x.t] || weights[0];
          wSum += w;
          if (x.t >= 3) {
            hSum++;
            hiSum += w;
          }
          if (x.t === 4) supSum++;
        } else if (x.k === "plate") {
          wSum += plateWorth;
          hSum++;
        } else if (x.k === "money") {
          mSum += x.n || 0;
        } else if (x.k === "shards") {
          sSum += x.n || 0;
        }
      }
      worth[f] = wSum;
      hiWorth[f] = hiSum;
      high[f] = hSum;
      sup[f] = supSum;
      money[f] = mSum;
      shards[f] = sSum;
    }
    const res = { worth, hiWorth, high, sup, money, shards, lootArr };
    (job._pfx || (job._pfx = /* @__PURE__ */ Object.create(null)))[keyAfter] = res;
    if (keyAfter !== key) job._pfx[key] = res;
    return res;
  }
  function extractMineralMap(lootArr, maxFloors) {
    const sup = [], leg = [], rare = [], plates = [];
    const lim = Math.min(maxFloors, Array.isArray(lootArr) ? lootArr.length : 0);
    for (let f = 1; f <= lim; f++) {
      const row = lootArr[f - 1];
      if (!row) continue;
      for (let i = 0; i < row.length; i++) {
        const x = row[i];
        if (!x) continue;
        if (x.k === "geode") {
          if (x.t === 4) sup.push(f);
          else if (x.t === 3) leg.push(f);
          else if (x.t === 2) rare.push(f);
        } else if (x.k === "plate") {
          plates.push(f);
        }
      }
    }
    return { sup, leg, rare, plates };
  }
  function computeHiddenThemeProbs(allThemes, excludedKeys, futureDraws) {
    const excl = new Set(excludedKeys || []);
    const pool = allThemes.filter((t) => !excl.has(t.key));
    const usePool = pool.length ? pool : allThemes;
    const k = Math.min(usePool.length, Math.max(0, futureDraws));
    const p = usePool.length ? k / usePool.length : 0;
    const out = /* @__PURE__ */ new Map();
    for (const t of usePool) out.set(t.key, p);
    return out;
  }
  function sortedUidsKey(team) {
    const a = String(team[0].uid), b = String(team[1].uid), c = String(team[2].uid);
    if (a <= b) {
      if (b <= c) return `${a},${b},${c}`;
      return a <= c ? `${a},${c},${b}` : `${c},${a},${b}`;
    }
    if (a <= c) return `${b},${a},${c}`;
    return b <= c ? `${b},${c},${a}` : `${c},${b},${a}`;
  }
  function quantileOf(sortedArr, q) {
    if (!sortedArr.length) return 0;
    const pos = (sortedArr.length - 1) * q;
    const lo = Math.floor(pos), hi = Math.ceil(pos);
    if (lo === hi) return sortedArr[lo];
    return Math.round(sortedArr[lo] + (sortedArr[hi] - sortedArr[lo]) * (pos - lo));
  }
  function buildPrunedPool(T, eligOwn, eligLend, themeObj, takenSet, poolCache, powerMap, limitOwn = 16, limitLend = 8) {
    const scoreOf = (m) => getThemeCounterScore(T, m, themeObj, poolCache, powerMap);
    const own = eligOwn.filter((m) => !takenSet.has(m.uid));
    const lend = eligLend.filter((m) => !takenSet.has(m.uid));
    const byFit = own.slice().sort((a, b) => scoreOf(b) - scoreOf(a));
    const byPow = own.slice().sort((a, b) => (powerMap.get(b.uid) || 0) - (powerMap.get(a.uid) || 0));
    const megas = byFit.filter((m) => isMegaMon(T, m)).slice(0, 6);
    const topLends = lend.slice().sort((a, b) => {
      const sa = scoreOf(a) * (1 + (Number(a.lent?.lootBonusPct) || 0) * 8e-3);
      const sb = scoreOf(b) * (1 + (Number(b.lent?.lootBonusPct) || 0) * 8e-3);
      return sb - sa;
    }).slice(0, limitLend);
    const beingCount = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    const pushMon = (m, cap) => {
      if (!m || seen.has(m.uid) || out.length >= cap) return;
      const bk = beingKeyOf(T, m);
      const cnt = beingCount.get(bk) || 0;
      if (cnt >= 3) return;
      beingCount.set(bk, cnt + 1);
      seen.add(m.uid);
      out.push(m);
    };
    for (const m of byFit.slice(0, 10)) pushMon(m, limitOwn);
    for (const m of megas) pushMon(m, limitOwn);
    for (const m of byPow.slice(0, 8)) pushMon(m, limitOwn);
    for (const m of byFit.slice(10, limitOwn + 6)) pushMon(m, limitOwn);
    for (const m of topLends) pushMon(m, limitOwn + limitLend);
    return out;
  }
  function buildDiverseSeeds(T, pool, powerMap, friendUsed) {
    const megas = pool.filter((m) => isMegaMon(T, m));
    const nonMegas = pool.filter((m) => !isMegaMon(T, m));
    const ownMegas = megas.filter((m) => !m.lent);
    const ownNonMegas = nonMegas.filter((m) => !m.lent);
    const lendsOnly = pool.filter((m) => m.lent);
    const seeds = [];
    const seenKeys = /* @__PURE__ */ new Set();
    const pushSeed = (arr) => {
      if (!isValidUgTeam(T, arr, friendUsed)) return;
      const k = sortedUidsKey(arr);
      if (!seenKeys.has(k)) {
        seenKeys.add(k);
        seeds.push(arr);
      }
    };
    if (ownMegas[0] && ownNonMegas[0] && ownNonMegas[1]) pushSeed([ownMegas[0], ownNonMegas[0], ownNonMegas[1]]);
    if (ownNonMegas[0] && ownNonMegas[1] && ownNonMegas[2]) pushSeed([ownNonMegas[0], ownNonMegas[1], ownNonMegas[2]]);
    for (let li = 0; li < Math.min(3, lendsOnly.length); li++) {
      const l = lendsOnly[li];
      if (isMegaMon(T, l) && ownNonMegas[0] && ownNonMegas[1]) pushSeed([l, ownNonMegas[0], ownNonMegas[1]]);
      else if (ownMegas[0] && ownNonMegas[0]) pushSeed([ownMegas[0], l, ownNonMegas[0]]);
      else if (ownNonMegas[0] && ownNonMegas[1]) pushSeed([l, ownNonMegas[0], ownNonMegas[1]]);
    }
    if (ownMegas[1] && ownNonMegas[0] && ownNonMegas[1]) pushSeed([ownMegas[1], ownNonMegas[0], ownNonMegas[1]]);
    if (ownMegas[0] && ownNonMegas[0] && ownNonMegas[2]) pushSeed([ownMegas[0], ownNonMegas[0], ownNonMegas[2]]);
    if (ownNonMegas[0] && ownNonMegas[1] && ownNonMegas[3]) pushSeed([ownNonMegas[0], ownNonMegas[1], ownNonMegas[3]]);
    const byPow = pool.filter((m) => !m.lent).sort((a, b) => (powerMap.get(b.uid) || 0) - (powerMap.get(a.uid) || 0));
    const pNon = byPow.filter((m) => !isMegaMon(T, m));
    const pMeg = byPow.filter((m) => isMegaMon(T, m));
    if (pMeg[0] && pNon[0] && pNon[1]) pushSeed([pMeg[0], pNon[0], pNon[1]]);
    if (pNon[0] && pNon[1] && pNon[2]) pushSeed([pNon[0], pNon[1], pNon[2]]);
    if (!seeds.length) {
      for (let i = 0; i < pool.length && seeds.length < 3; i++)
        for (let j = i + 1; j < pool.length && seeds.length < 3; j++)
          for (let k = j + 1; k < pool.length && seeds.length < 3; k++)
            pushSeed([pool[i], pool[j], pool[k]]);
    }
    return seeds;
  }
  async function solveUndergroundGlobal(T, {
    lends = null,
    budget = null,
    onProgress = null,
    maxStepsOverride = null,
    singleBayOnly = null,
    excludeUids = null,
    seedOverride = null,
    modeOverride = null,
    // 'online' | 'offline' | null
    mcSamples = null
  } = {}) {
    const G = T.Game, U = T.Underground, UC = T.CONFIG?.UNDERGROUND;
    if (!G || !U || !UC) return { error: "\u5730\u4E0B\u6A21\u5757\u5C1A\u672A\u5C31\u7EEA" };
    const port = createSimPort(T);
    if (!port || !port.ugSim || !port.ugLoot) return { error: "\u5730\u4E0B\u6A21\u62DF\u5F15\u64CE\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const occ = getUndergroundOccupancy(T);
    const under = occ.under;
    const dayKey = String(under.day || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
    const themes = UC.THEMES || [];
    const themeByKey = Object.fromEntries(themes.map((t) => [t.key, t]));
    const weightMeta = getOfficialGeodeWeights(T);
    const { weights, legPrice } = weightMeta;
    const plateWorth = Math.round(legPrice * 0.45);
    const serverSeeded = modeOverride === "online" ? true : modeOverride === "offline" ? false : isUndergroundServerSeeded(T);
    const deepest = typeof U.deepest === "function" ? U.deepest() : Math.max(Number(under.top) || 0, Number(under.best) || 0);
    const maxFloors = Math.min(Number(UC.FLOORS) || 1e3, Math.max(500, (deepest || 320) + 120));
    const allStarts = typeof U.starts === "function" ? U.starts() : [1, ...(UC.START_FLOORS || [25, 50, 75, 100, 150]).filter((sf) => deepest >= sf)];
    const descStarts = allStarts.slice().sort((a, b) => b - a);
    const tierUnit = computeTierUnit(allStarts, weightMeta);
    const slotsMax = occ.slotsMax;
    const maxDay = getUndergroundMaxDay(T);
    const runningSlots = occ.runningSlots;
    const claimableSlots = occ.claimableSlots;
    const busyBays = occ.occupiedBays;
    const busyUids = occ.occupiedUids;
    const usedToday = new Set(Object.keys(under.used || {}).filter((k) => under.used[k]));
    const leftToday = typeof U.left === "function" ? Math.max(0, Number(U.left()) || 0) : Math.max(0, maxDay - (Number(under.sent) || 0));
    const isTomorrowPreview = leftToday <= 0;
    const isNextWavePreview = !isTomorrowPreview && singleBayOnly == null && runningSlots.length >= slotsMax && claimableSlots.length === 0;
    const isPreviewMode = isTomorrowPreview || isNextWavePreview;
    const extraExcl = new Set(
      excludeUids instanceof Set ? Array.from(excludeUids, String) : Array.isArray(excludeUids) ? excludeUids.map(String) : []
    );
    const rawOwnPool = isPreviewMode ? getAllOwnedMons(T).filter((m) => m._pdLoc === "box" || m._pdLoc === "mining" || m._pdLoc === "claimable") : getBattleAvailableMons(T, { mode: "underground" });
    const eligOwn = rawOwnPool.filter((m) => {
      if (!m || !m.id || m.lent) return false;
      if (extraExcl.has(String(m.uid))) return false;
      if (!isPreviewMode) {
        if (busyUids.has(String(m.uid)) || usedToday.has(String(m.uid))) return false;
      } else if (isNextWavePreview) {
        if (usedToday.has(String(m.uid)) || busyUids.has(String(m.uid))) return false;
      }
      return true;
    });
    const lendRaw = Array.isArray(lends) ? lends : getFriendLends(T, { mode: "underground", region: "sinnoh" });
    const eligLend = lendRaw.filter((m) => {
      if (!m || !m.id || extraExcl.has(String(m.uid)) || (Number(m.level) || 1) < 60) return false;
      if (!isPreviewMode) {
        if (busyUids.has(String(m.uid)) || usedToday.has(String(m.uid))) return false;
        try {
          if (typeof U.why === "function" && U.why(m)) return false;
        } catch {
        }
      }
      return true;
    });
    const effectiveOwn = eligOwn.length + eligLend.length < 3 && isNextWavePreview ? getAllOwnedMons(T).filter((m) => m && m.id && !m.lent && (m._pdLoc === "box" || m._pdLoc === "mining")) : eligOwn;
    if (effectiveOwn.length + eligLend.length < 3) {
      return {
        error: "\u53EF\u7528\u5B9D\u53EF\u68A6\u4E0D\u8DB3 3 \u53EA",
        mode: serverSeeded ? "online" : "offline",
        dayKey,
        steps: [],
        skippedBays: [],
        dayOverview: [],
        totals: { floors: 0, geodeWorth: 0, highGeodes: 0, geodes: [0, 0, 0, 0, 0], money: 0, shards: 0 },
        ms: 0,
        simCount: 0
      };
    }
    const occupiedThemeSet = new Set(
      [...runningSlots, ...claimableSlots].map((s) => s?.theme).filter(Boolean)
    );
    const openBayThemeByIdx = /* @__PURE__ */ new Map();
    const openBays = [];
    for (let bay = 0; bay < slotsMax; bay++) {
      let rawTh = under.next?.[bay];
      if (!rawTh && typeof U.theme === "function") {
        try {
          rawTh = U.theme(bay);
        } catch {
        }
      }
      let thKey = typeof rawTh === "object" && rawTh ? rawTh.key : rawTh;
      if (!thKey) thKey = themes[bay % themes.length]?.key;
      const thObj = themeByKey[thKey] || themes[0];
      if (!busyBays.has(bay)) openBayThemeByIdx.set(bay, thObj.key);
      if (singleBayOnly != null && bay !== Number(singleBayOnly)) continue;
      if (!isPreviewMode && busyBays.has(bay)) continue;
      let dupLowerOpen = false;
      if (!isPreviewMode) {
        for (const [prevBay, prevKey] of openBayThemeByIdx.entries()) {
          if (prevBay < bay && prevKey === thObj.key) {
            dupLowerOpen = true;
            break;
          }
        }
      }
      const willReroll = !isPreviewMode && (occupiedThemeSet.has(thObj.key) || dupLowerOpen);
      openBays.push({ bay, theme: thObj, willReroll });
    }
    const planCount = maxStepsOverride != null ? maxStepsOverride : singleBayOnly != null ? 1 : isTomorrowPreview ? openBays.length : Math.min(leftToday, openBays.length);
    const actualCount = Math.min(planCount, openBays.length);
    if (actualCount <= 0) {
      return {
        mode: serverSeeded ? "online" : "offline",
        dayKey,
        allBusy: runningSlots.length >= slotsMax,
        claimableCount: claimableSlots.length,
        leftToday,
        maxDay,
        steps: [],
        skippedBays: [],
        dayOverview: [],
        totals: { floors: 0, geodeWorth: 0, highGeodes: 0, geodes: [0, 0, 0, 0, 0], money: 0, shards: 0 },
        ms: Math.round(performance.now() - t0),
        simCount: 0
      };
    }
    const totalRunsDay = isTomorrowPreview ? maxDay : leftToday;
    const allInMode = !isPreviewMode && singleBayOnly == null && totalRunsDay <= openBays.length;
    const powerMap = /* @__PURE__ */ new Map();
    for (const m of effectiveOwn) powerMap.set(m.uid, getMonPower(T, m));
    for (const m of eligLend) powerMap.set(m.uid, getMonPower(T, m));
    const poolCache = /* @__PURE__ */ new Map();
    const job = { simMemo: /* @__PURE__ */ new Map(), maxFloors };
    let simCount = 0;
    const atlas = serverSeeded ? compute12ThemeAtlas(T, effectiveOwn) : { byTheme: {}, monCoverage: /* @__PURE__ */ new Map(), weakThemes: [], avgScore: 0 };
    if (serverSeeded) {
      let evalTeamSample = function(team, themeObj, st, seedStr, needEnd = false) {
        const sim = port.ugSim(team, themeObj, st, seedStr, job, !needEnd, !needEnd);
        simCount++;
        if (!sim) return null;
        const fl = Math.min(maxFloors, Math.max(0, sim.floors || 0));
        const steps = needEnd ? Number(sim.end) || (Array.isArray(sim.at) && sim.at.length ? sim.at[sim.at.length - 1] : sim.steps) || 1 : sim.steps || 1;
        return { floors: fl, steps, lost: sim.lost };
      }, evalTeamOnSeeds = function(team, themeObj, st, seedsArr, { needEnd = false, acePenMap = null } = {}) {
        const curve = expectByStart[st];
        const lm = getTeamFriendLootBonus(team);
        const friendRank = getTeamFriendPriority(team);
        const flList = [];
        let wSum = 0, hiSum = 0, mSum = 0, sSum = 0, stepSum = 0;
        const gSum = [0, 0, 0, 0, 0];
        for (let i = 0; i < seedsArr.length; i++) {
          const r = evalTeamSample(team, themeObj, st, seedsArr[i], needEnd && i === 0);
          if (!r) continue;
          flList.push(r.floors);
          wSum += curve.worth[r.floors];
          hiSum += curve.hiWorth[r.floors];
          mSum += curve.money[r.floors] * lm;
          sSum += curve.shards[r.floors] * lm;
          stepSum += r.steps;
          for (let ti = 0; ti < 5; ti++) gSum[ti] += curve.geodes[ti][r.floors];
        }
        const cnt = flList.length;
        if (!cnt) return null;
        flList.sort((a, b) => a - b);
        const medFloors = quantileOf(flList, 0.5);
        const avgFloors = Math.round(flList.reduce((a, b) => a + b, 0) / cnt);
        const minFloors = flList[0];
        const rawWorth = wSum / cnt;
        const rawHiWorth = hiSum / cnt;
        let reservePenalty = 0;
        if (acePenMap && acePenMap.size) {
          for (const m of team) reservePenalty += acePenMap.get(String(m.uid)) || 0;
        }
        const hiOpt = rawHiWorth - reservePenalty * 0.65;
        const extraM = lm > 1 ? mSum / cnt * (1 - 1 / lm) : 0;
        const extraS = lm > 1 ? sSum / cnt * (1 - 1 / lm) : 0;
        const friendTieBonus = friendRank > 0 ? Math.min(45, lm > 1 ? extraM / 8e3 + extraS * 3 + (lm - 1) * 180 : 8) : 0;
        return {
          team: team.slice(),
          start: st,
          floors: medFloors,
          avgFloors,
          minFloors,
          p25Floors: quantileOf(flList, 0.25),
          p75Floors: quantileOf(flList, 0.75),
          pushed: Math.max(0, medFloors - st),
          rawWorth,
          rawHiWorth,
          hiOpt,
          friendRank,
          friendTieBonus,
          worth: rawWorth - reservePenalty,
          evalScore: hiOpt + friendTieBonus + avgFloors * 0.5,
          geodes: gSum.map((v) => Math.round(v / cnt * 10) / 10),
          money: Math.round(mSum / cnt),
          shards: Math.round(sSum / cnt),
          steps: Math.round(stepSum / cnt),
          samples: cnt
        };
      }, isBetterOnlineEv = function(cand, cur) {
        if (!cand) return false;
        if (!cur) return true;
        const hiDiff = cand.hiOpt - cur.hiOpt;
        if (cand.friendRank > cur.friendRank && hiDiff >= -25 && cand.avgFloors - cur.avgFloors >= -2) {
          return true;
        }
        if (cur.friendRank > cand.friendRank && hiDiff <= 25 && cand.avgFloors - cur.avgFloors <= 2) {
          return false;
        }
        if (Math.abs(hiDiff) > 20) return hiDiff > 0;
        if (cand.avgFloors !== cur.avgFloors) return cand.avgFloors > cur.avgFloors;
        if (cand.floors !== cur.floors) return cand.floors > cur.floors;
        if (cand.friendRank !== cur.friendRank) return cand.friendRank > cur.friendRank;
        return cand.rawWorth > cur.rawWorth;
      }, pickBestStartOnline = function(team, themeObj, nSeeds, acePenMap) {
        const sArr = trainSeeds.slice(0, nSeeds);
        const topStart = descStarts[0] || 1;
        const evTop = evalTeamOnSeeds(team, themeObj, topStart, sArr, { acePenMap });
        if (!evTop) return null;
        const allMaxLv = team.every((m) => (Number(m.level) || 1) >= 95);
        if (topStart >= 150 && allMaxLv && evTop.avgFloors >= 270 && evTop.minFloors >= 180) {
          return evTop;
        }
        let best = evTop;
        const candidateStarts = topStart >= 150 && allMaxLv && evTop.avgFloors >= 170 ? descStarts.filter((st) => st >= 100 && st !== topStart) : descStarts.slice(1);
        for (const st of candidateStarts) {
          const alt = evalTeamOnSeeds(team, themeObj, st, sArr, { acePenMap });
          if (isBetterOnlineEv(alt, best)) best = alt;
          if (alt && alt.avgFloors < st + 15 && st <= 50) break;
        }
        return best;
      };
      const isIso = isIsolatedMode();
      const K_TRAIN = Math.max(4, Math.min(8, Number(mcSamples) || 4));
      const K_EVAL = Math.max(10, Math.min(18, isIso ? 10 : 16));
      const trainSeeds = Array.from({ length: K_TRAIN }, (_, i) => `pd.tr.${dayKey}.${i}`);
      const evalSeeds = Array.from({ length: K_EVAL }, (_, i) => `pd.ev.${dayKey}.${i}`);
      const expectByStart = {};
      for (const st of descStarts) expectByStart[st] = buildExpectedLootCurve(T, st, maxFloors, port);
      const shownKeys = [
        ...openBays.map((b) => b.theme.key),
        ...runningSlots.map((s) => s.theme).filter(Boolean)
      ];
      const knownNextThemes = runningSlots.map((s) => ({ bay: Number(s.bay), themeKey: under.next?.[s.bay], endAt: Number(s.end) || 0 })).filter((x) => x.themeKey && themeByKey[x.themeKey]);
      const futureHiddenDraws = Math.max(0, totalRunsDay - actualCount - knownNextThemes.length);
      const hiddenProbs = computeHiddenThemeProbs(themes, [...shownKeys, ...knownNextThemes.map((x) => x.themeKey)], futureHiddenDraws);
      const aceOppCost = /* @__PURE__ */ new Map();
      if (!allInMode && !isPreviewMode && totalRunsDay > actualCount) {
        const futureThemeWeights = /* @__PURE__ */ new Map();
        for (const kn of knownNextThemes) futureThemeWeights.set(kn.themeKey, (futureThemeWeights.get(kn.themeKey) || 0) + 1);
        for (const [tk, prob] of hiddenProbs.entries()) futureThemeWeights.set(tk, (futureThemeWeights.get(tk) || 0) + prob);
        for (const [tk, weight] of futureThemeWeights.entries()) {
          const info = atlas.byTheme[tk];
          if (!info || weight <= 0.05) continue;
          const gapFactor = Math.max(0.15, Math.min(0.65, info.dropRatio * 1.4));
          for (const m of info.main || []) {
            const prev = aceOppCost.get(String(m.uid)) || 0;
            aceOppCost.set(String(m.uid), Math.min(legPrice * 0.65, prev + legPrice * 0.18 * weight * gapFactor));
          }
        }
      }
      async function solveBayOnline(themeObj, takenSet, friendUsed3, acePenMap = null, { fastProbe = false, warmEv = null } = {}) {
        const pool = buildPrunedPool(T, effectiveOwn, eligLend, themeObj, takenSet, poolCache, powerMap, fastProbe ? 12 : 16, fastProbe ? 5 : 8);
        const seeds = buildDiverseSeeds(T, pool, powerMap, friendUsed3);
        if (!seeds.length) return null;
        const topStart = descStarts[0] || 1;
        const nQuick = 2;
        const nFull = fastProbe ? 2 : K_TRAIN;
        const quickSeeds = trainSeeds.slice(0, nQuick);
        const fullSeeds = trainSeeds.slice(0, nFull);
        const prelim = [];
        const seenInit = /* @__PURE__ */ new Set();
        const candTeams = [];
        if (warmEv && warmEv.team && warmEv.team.every((m) => !takenSet.has(m.uid)) && isValidUgTeam(T, warmEv.team, friendUsed3)) {
          const k = sortedUidsKey(warmEv.team);
          seenInit.add(k);
          candTeams.push(warmEv.team);
        }
        for (const sd of seeds.slice(0, fastProbe ? 3 : 5)) {
          const k = sortedUidsKey(sd);
          if (!seenInit.has(k)) {
            seenInit.add(k);
            candTeams.push(sd);
          }
        }
        for (const team of candTeams) {
          const evQ = evalTeamOnSeeds(team, themeObj, topStart, quickSeeds, { acePenMap });
          if (evQ) prelim.push(evQ);
        }
        prelim.sort((a, b) => isBetterOnlineEv(a, b) ? -1 : 1);
        if (fastProbe) return prelim[0] || null;
        let best = null;
        for (const cand of prelim.slice(0, 3)) {
          const evC = evalTeamOnSeeds(cand.team, themeObj, topStart, fullSeeds, { acePenMap });
          if (isBetterOnlineEv(evC, best)) best = evC;
        }
        if (!best) return null;
        const ownSlice = pool.filter((m) => !m.lent).slice(0, 4);
        const lendSlice = pool.filter((m) => m.lent).slice(0, 3);
        const cands = ownSlice.concat(lendSlice);
        for (let round = 0; round < 1; round++) {
          if (budget) await budget.maybeYield();
          const trialQuick = [];
          const baseQ = evalTeamOnSeeds(best.team, themeObj, topStart, quickSeeds, { acePenMap });
          for (let slot = 0; slot < 3; slot++) {
            const slotFit = getThemeCounterScore(T, best.team[slot], themeObj, poolCache, powerMap);
            for (const cm of cands) {
              if (best.team.some((x) => x.uid === cm.uid)) continue;
              if (!cm.lent && getThemeCounterScore(T, cm, themeObj, poolCache, powerMap) < slotFit * 0.72) continue;
              const trial = best.team.slice();
              trial[slot] = cm;
              if (!isValidUgTeam(T, trial, friendUsed3)) continue;
              const q2 = evalTeamOnSeeds(trial, themeObj, topStart, quickSeeds, { acePenMap });
              if (!q2) continue;
              if (!baseQ || isBetterOnlineEv(q2, baseQ) || q2.hiOpt >= baseQ.hiOpt - 120) {
                trialQuick.push(q2);
              }
            }
          }
          if (!trialQuick.length) break;
          trialQuick.sort((a, b) => isBetterOnlineEv(a, b) ? -1 : 1);
          let roundBest = best;
          let improved = false;
          const checked = /* @__PURE__ */ new Set();
          for (const tq of trialQuick.slice(0, 4)) {
            const tk = sortedUidsKey(tq.team);
            if (checked.has(tk)) continue;
            checked.add(tk);
            const qF = evalTeamOnSeeds(tq.team, themeObj, topStart, fullSeeds, { acePenMap });
            if (isBetterOnlineEv(qF, roundBest)) {
              roundBest = qF;
              improved = true;
            }
          }
          best = roundBest;
          if (!improved) break;
        }
        return pickBestStartOnline(best.team, themeObj, nFull, acePenMap);
      }
      if (onProgress) onProgress(`\u8054\u673A\u7A33\u5065\u6A21\u5F0F\uFF1A\u6B63\u5728\u8BC4\u4F30 ${openBays.length} \u4E2A\u77FF\u69FD\uFF0812 \u4E3B\u9898\u771F\u514B\u5236\uFF09\u2026`, 0.12);
      const bayCeilings = [];
      const emptyTaken2 = /* @__PURE__ */ new Set();
      const baseFriendUsed2 = initFriendUsedMap(T);
      for (let bi = 0; bi < openBays.length; bi++) {
        if (budget) await budget.maybeYield();
        const ob = openBays[bi];
        const ceil = await solveBayOnline(ob.theme, emptyTaken2, baseFriendUsed2, null, { fastProbe: true });
        bayCeilings.push({
          bay: ob.bay,
          theme: ob.theme,
          willReroll: ob.willReroll,
          ceilEv: ceil,
          ceilHiWorth: ceil ? ceil.rawHiWorth : 0,
          ceilWorth: ceil ? ceil.rawWorth : 0,
          ceilTier: classifyMineTier(ceil ? ceil.rawWorth : 0, tierUnit, { pushed: ceil ? ceil.pushed : 0, mode: "online" })
        });
        if (onProgress) onProgress(`\u6478\u5E95\u69FD${ob.bay + 1}\u5B8C\u6210 (${bi + 1}/${openBays.length})\u2026`, 0.12 + 0.22 * ((bi + 1) / openBays.length));
      }
      const rankedBays = bayCeilings.slice().sort((a, b) => b.ceilHiWorth - a.ceilHiWorth || b.ceilWorth - a.ceilWorth);
      const chosenBays = rankedBays.slice(0, actualCount);
      const skippedBays2 = rankedBays.slice(actualCount).map((b) => ({
        bay: b.bay,
        theme: b.theme.key,
        estFloors: b.ceilEv ? b.ceilEv.floors : 0,
        estWorth: Math.round(b.ceilWorth),
        tier: b.ceilTier
      }));
      const taken2 = /* @__PURE__ */ new Set();
      const friendUsed2 = initFriendUsedMap(T);
      const assigned = [];
      for (let ci = 0; ci < chosenBays.length; ci++) {
        if (budget) await budget.maybeYield();
        const cb = chosenBays[ci];
        if (onProgress) onProgress(`\u6392\u5175\u5E03\u9635 ${ci + 1}/${chosenBays.length}\uFF08\u69FD${cb.bay + 1}\uFF09\u2026`, 0.38 + 0.28 * ((ci + 1) / chosenBays.length));
        const usePen = !allInMode && !isPreviewMode && cb.ceilTier.rank <= 2 ? aceOppCost : null;
        const ev = await solveBayOnline(cb.theme, taken2, friendUsed2, usePen, { warmEv: cb.ceilEv });
        if (!ev) continue;
        assigned.push({
          bay: cb.bay,
          theme: cb.theme,
          willReroll: cb.willReroll,
          ceilWorth: cb.ceilWorth,
          ceilTier: cb.ceilTier,
          usePen,
          yieldedToFuture: !!usePen && aceOppCost.size > 0,
          ev
        });
        for (const m of ev.team) {
          taken2.add(m.uid);
          if (m.lent) {
            const f = String(m.lent.from || "f");
            friendUsed2.set(f, (friendUsed2.get(f) || 0) + 1);
          }
        }
      }
      if (assigned.length >= 2) {
        if (onProgress) onProgress("\u6B63\u5728\u6267\u884C\u591A\u5751\u8DE8\u69FD\u7CBE\u4F18\u4E92\u6362\u2026", 0.7);
        const swapQuick = trainSeeds.slice(0, 2);
        const swapConfirm = trainSeeds.slice(0, Math.min(3, K_TRAIN));
        for (let i = 0; i < assigned.length; i++) {
          for (let j = i + 1; j < assigned.length; j++) {
            if (budget) await budget.maybeYield();
            const a = assigned[i], b = assigned[j];
            let oldHi = a.ev.hiOpt + b.ev.hiOpt;
            let oldFl = a.ev.avgFloors + b.ev.avgFloors;
            for (let sa = 0; sa < 3; sa++) {
              for (let sb = 0; sb < 3; sb++) {
                const monA = a.ev.team[sa], monB = b.ev.team[sb];
                if (beingKeyOf(T, monA) === beingKeyOf(T, monB)) continue;
                const oldFit = getThemeCounterScore(T, monA, a.theme, poolCache, powerMap) + getThemeCounterScore(T, monB, b.theme, poolCache, powerMap);
                const newFit = getThemeCounterScore(T, monB, a.theme, poolCache, powerMap) + getThemeCounterScore(T, monA, b.theme, poolCache, powerMap);
                if (newFit < oldFit * 0.96) continue;
                const tA = a.ev.team.slice(), tB = b.ev.team.slice();
                tA[sa] = monB;
                tB[sb] = monA;
                if (!isValidUgTeam(T, tA) || !isValidUgTeam(T, tB)) continue;
                const qA2 = evalTeamOnSeeds(tA, a.theme, a.ev.start, swapQuick, { acePenMap: a.usePen });
                const qB2 = evalTeamOnSeeds(tB, b.theme, b.ev.start, swapQuick, { acePenMap: b.usePen });
                if (!qA2 || !qB2 || qA2.hiOpt + qB2.hiOpt <= oldHi - 20) continue;
                const qA = evalTeamOnSeeds(tA, a.theme, a.ev.start, swapConfirm, { acePenMap: a.usePen });
                const qB = evalTeamOnSeeds(tB, b.theme, b.ev.start, swapConfirm, { acePenMap: b.usePen });
                if (!qA || !qB) continue;
                const newHi = qA.hiOpt + qB.hiOpt;
                const newFl = qA.avgFloors + qB.avgFloors;
                if (newHi > oldHi + 25 || Math.abs(newHi - oldHi) <= 25 && newFl > oldFl + 4) {
                  a.ev = pickBestStartOnline(tA, a.theme, K_TRAIN, a.usePen) || qA;
                  b.ev = pickBestStartOnline(tB, b.theme, K_TRAIN, b.usePen) || qB;
                  oldHi = a.ev.hiOpt + b.ev.hiOpt;
                  oldFl = a.ev.avgFloors + b.ev.avgFloors;
                }
              }
            }
          }
        }
      }
      if (assigned.length && eligLend.length) {
        const lendQuick = trainSeeds.slice(0, 2);
        for (const item of assigned) {
          if (budget) await budget.maybeYield();
          const curHasLent = item.ev.team.some((m) => m.lent);
          if (curHasLent) continue;
          const minTeamSc = Math.min(...item.ev.team.map((m) => getThemeCounterScore(T, m, item.theme, poolCache, powerMap)));
          const freeLends = buildPrunedPool(T, [], eligLend, item.theme, taken2, poolCache, powerMap, 0, 4).filter((lm) => getThemeCounterScore(T, lm, item.theme, poolCache, powerMap) >= minTeamSc * 0.82).slice(0, 3);
          if (!freeLends.length) continue;
          const curQ = evalTeamOnSeeds(item.ev.team, item.theme, item.ev.start, lendQuick, { acePenMap: item.usePen });
          const curFull = evalTeamOnSeeds(item.ev.team, item.theme, item.ev.start, trainSeeds, { acePenMap: item.usePen });
          let bestSwap = curFull;
          let replacedUid = null, addedMon = null;
          for (let slot = 0; slot < 3; slot++) {
            for (const lm of freeLends) {
              const trial = item.ev.team.slice();
              trial[slot] = lm;
              if (!isValidUgTeam(T, trial, friendUsed2)) continue;
              const q2 = evalTeamOnSeeds(trial, item.theme, item.ev.start, lendQuick, { acePenMap: item.usePen });
              if (!q2 || curQ && q2.hiOpt < curQ.hiOpt - 120) continue;
              const q = evalTeamOnSeeds(trial, item.theme, item.ev.start, trainSeeds, { acePenMap: item.usePen });
              if (q && isBetterOnlineEv(q, bestSwap)) {
                bestSwap = q;
                replacedUid = item.ev.team[slot].uid;
                addedMon = lm;
              }
            }
          }
          if (addedMon && replacedUid && bestSwap !== curFull) {
            taken2.delete(replacedUid);
            taken2.add(addedMon.uid);
            const fid = String(addedMon.lent?.from || "f");
            friendUsed2.set(fid, (friendUsed2.get(fid) || 0) + 1);
            item.ev = pickBestStartOnline(bestSwap.team, item.theme, K_TRAIN, item.usePen) || bestSwap;
          }
        }
      }
      if (onProgress) onProgress(`\u6B63\u5728\u8DD1\u72EC\u7ACB ${K_EVAL} \u6837\u672C\u65E0\u504F\u4E2D\u4F4D\u6570\u7EC8\u9A8C\u2026`, 0.84);
      const finalSteps2 = [];
      let totFloors2 = 0, totWorth2 = 0, totHigh2 = 0, totMoney2 = 0, totShards2 = 0;
      const totGeodes2 = [0, 0, 0, 0, 0];
      for (const item of assigned) {
        if (budget) await budget.maybeYield();
        const fin = evalTeamOnSeeds(item.ev.team, item.theme, item.ev.start, evalSeeds, { needEnd: true });
        if (!fin) continue;
        const worth = Math.round(fin.rawWorth);
        const actualTier = classifyMineTier(worth, tierUnit, { pushed: fin.pushed, mode: "online" });
        const ceilingTier = classifyMineTier(Math.max(item.ceilWorth, worth), tierUnit, { pushed: 999, mode: "online" });
        const tierDrop = ceilingTier.rank - actualTier.rank;
        let dropWarn = "";
        if (tierDrop >= 2 || actualTier.key === "D") {
          if (item.yieldedToFuture) dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08\u4E3B\u529B\u5DF2\u9884\u7559\u7ED9\u540E\u6392\u9690\u85CF\u6C60\u80A5\u77FF\uFF09`;
          else if (fin.pushed < 20) dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08\u76D2\u5185\u7F3A\u6B64\u4E3B\u9898\u514B\u5236\u4E3B\u529B\uFF09`;
          else dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08\u738B\u724C\u4F18\u5148\u5206\u914D\u7ED9\u66F4\u80A5\u69FD\u4F4D\uFF09`;
        }
        const borrowedMon = fin.team.find((m) => m.lent);
        const lmFin = getTeamFriendLootBonus(fin.team);
        const extraMoneyFin = lmFin > 1 ? Math.round(fin.money * (1 - 1 / lmFin)) : 0;
        const extraShardsFin = lmFin > 1 ? Math.round(fin.shards * (1 - 1 / lmFin)) : 0;
        const durMs = Math.round(fin.steps * (UC.STEP_MS || 2800));
        const highG = Math.round(((fin.geodes[3] || 0) + (fin.geodes[4] || 0)) * 10) / 10;
        totFloors2 += fin.floors;
        totWorth2 += worth;
        totHigh2 += highG;
        totMoney2 += fin.money;
        totShards2 += fin.shards;
        for (let g = 0; g < 5; g++) totGeodes2[g] = Math.round((totGeodes2[g] + (fin.geodes[g] || 0)) * 10) / 10;
        finalSteps2.push({
          bay: item.bay,
          seed: null,
          theme: item.theme.key,
          willReroll: !!item.willReroll,
          start: fin.start,
          floors: fin.floors,
          avgFloors: fin.avgFloors,
          minFloors: fin.minFloors,
          p25Floors: fin.p25Floors,
          p75Floors: fin.p75Floors,
          samples: fin.samples,
          pushed: fin.pushed,
          geodes: fin.geodes,
          worth,
          hiWorth: Math.round(fin.rawHiWorth),
          ceilingWorth: Math.round(Math.max(item.ceilWorth, worth)),
          actualTier,
          ceilingTier,
          dropWarn,
          yieldedToFuture: !!item.yieldedToFuture,
          highGeodes: highG,
          money: fin.money,
          shards: fin.shards,
          extraMoney: extraMoneyFin,
          extraShards: extraShardsFin,
          lootMult: lmFin,
          friendNote: formatFriendGainNote(borrowedMon, extraMoneyFin, extraShardsFin),
          durationMs: durMs,
          team: fin.team.map((m) => ({
            uid: m.uid,
            id: m.id,
            level: m.level,
            rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
            shiny: !!m.shiny,
            lent: !!m.lent,
            friendName: m.lent?.name || "",
            lootBonusPct: m.lent?.lootBonusPct || 0
          }))
        });
      }
      let waitBetterTip2 = null;
      const nextBayOverview = [];
      if (knownNextThemes.length && !isNextWavePreview) {
        const worstChosen = finalSteps2.length ? Math.min(...finalSteps2.map((s) => s.worth)) : 0;
        for (const kn of knownNextThemes) {
          const thObj = themeByKey[kn.themeKey];
          if (!thObj) continue;
          const evNext = await solveBayOnline(thObj, emptyTaken2, baseFriendUsed2, null, { fastProbe: true });
          const wNext = evNext ? Math.round(evNext.rawWorth) : 0;
          const tNext = classifyMineTier(wNext, tierUnit, { pushed: evNext ? evNext.pushed : 0, mode: "online" });
          nextBayOverview.push({
            bay: kn.bay,
            theme: thObj.key,
            worth: wNext,
            floors: evNext ? evNext.floors : 0,
            tier: tNext,
            endAt: kn.endAt
          });
          if (!isTomorrowPreview && !waitBetterTip2 && tNext.rank >= 4 && wNext > worstChosen + legPrice * 1.2) {
            waitBetterTip2 = { bay: kn.bay, theme: thObj.key, estWorth: wNext, tier: tNext, endAt: kn.endAt };
          }
        }
      }
      const dayOverview2 = [];
      let ord = 1;
      for (const s of finalSteps2) {
        dayOverview2.push({
          orderIdx: ord++,
          known: true,
          status: isNextWavePreview ? "next" : "ready",
          bay: s.bay,
          theme: s.theme,
          start: s.start,
          worth: s.worth,
          floors: s.floors,
          tier: s.actualTier
        });
      }
      for (const nb of nextBayOverview) {
        dayOverview2.push({
          orderIdx: ord++,
          known: true,
          status: "next",
          bay: nb.bay,
          theme: nb.theme,
          worth: nb.worth,
          floors: nb.floors,
          tier: nb.tier
        });
      }
      const hiddenCount = Math.max(0, totalRunsDay - dayOverview2.length);
      const avgKnownWorth = dayOverview2.length ? Math.round(dayOverview2.reduce((s, x) => s + x.worth, 0) / dayOverview2.length) : Math.round(tierUnit * 5.2);
      const avgHiddenTier = classifyMineTier(avgKnownWorth, tierUnit, { mode: "online" });
      const earliestReturnAt2 = runningSlots.length ? Math.min(...runningSlots.map((s) => Number(s.end) || Infinity)) : 0;
      if (onProgress) onProgress("\u8054\u673A\u7A33\u5065\u65B9\u6848\u8BA1\u7B97\u5B8C\u6210", 1);
      return {
        mode: "online",
        samples: K_EVAL,
        dayKey,
        baySig: openBays.map((b) => `${b.bay}:${b.theme.key}`).join("|"),
        steps: finalSteps2,
        skippedBays: skippedBays2,
        waitBetterTip: waitBetterTip2,
        allInMode,
        allBusy: runningSlots.length >= slotsMax,
        isTomorrowPreview,
        isNextWavePreview,
        earliestReturnAt: Number.isFinite(earliestReturnAt2) ? earliestReturnAt2 : 0,
        leftToday,
        maxDay,
        openBayCount: openBays.length,
        claimableCount: claimableSlots.length,
        lendPoolCount: eligLend.length,
        deepest,
        dayOverview: dayOverview2,
        hiddenSummary: hiddenCount > 0 ? {
          count: hiddenCount,
          avgWorth: avgKnownWorth,
          tier: avgHiddenTier,
          poolSize: hiddenProbs.size
        } : null,
        atlasWeakThemes: atlas.weakThemes,
        parityFallback: typeof port.isUgParityFallback === "function" ? port.isUgParityFallback() : false,
        totals: {
          floors: totFloors2,
          geodeWorth: Math.round(totWorth2),
          highGeodes: Math.round(totHigh2 * 10) / 10,
          geodes: totGeodes2,
          money: totMoney2,
          shards: totShards2
        },
        simCount,
        ms: Math.round(performance.now() - t0)
      };
    }
    const baseSeed = seedOverride != null ? Number(seedOverride) : Number.isFinite(Number(under.n)) ? Number(under.n) : 0;
    function adjustedWorthOf(pfx, fl, team) {
      const baseW = pfx.worth[fl];
      const fRank = getTeamFriendPriority(team);
      if (!fRank) return baseW;
      const lm = getTeamFriendLootBonus(team);
      const extraMoney = lm > 1 ? (pfx.money[fl] || 0) * (lm - 1) : 0;
      const extraShards = lm > 1 ? (pfx.shards[fl] || 0) * (lm - 1) : 0;
      const bonus = lm > 1 ? Math.min(legPrice * 0.24, extraMoney / 4500 + extraShards * 7.5 + (lm - 1) * 520) : 35;
      return baseW + bonus;
    }
    function evalSingleStart(team, themeObj, seed, st, prefixes) {
      const sim = port.ugSim(team, themeObj, st, seed, job, true, true);
      simCount++;
      if (!sim) return null;
      const fl = Math.min(maxFloors, Math.max(0, sim.floors || 0));
      const pfx = prefixes[st];
      const friendRank = getTeamFriendPriority(team);
      return {
        team: team.slice(),
        start: st,
        floors: fl,
        pushed: Math.max(0, fl - st),
        rawWorth: pfx.worth[fl],
        hiWorth: pfx.hiWorth[fl],
        worth: adjustedWorthOf(pfx, fl, team),
        friendRank,
        high: pfx.high[fl],
        sup: pfx.sup[fl],
        money: pfx.money[fl],
        shards: pfx.shards[fl],
        steps: sim.steps || 1,
        lost: sim.lost
      };
    }
    function isBetterEv(cand, cur) {
      if (!cand) return false;
      if (!cur) return true;
      const hiDiff = (cand.hiWorth || 0) - (cur.hiWorth || 0);
      if (Math.abs(hiDiff) > 1) return hiDiff > 0;
      if (cand.worth > cur.worth + 1) return true;
      if (Math.abs(cand.worth - cur.worth) <= 1) {
        if (cand.floors !== cur.floors) return cand.floors > cur.floors;
        if (cand.friendRank !== cur.friendRank) return cand.friendRank > cur.friendRank;
        if ((cand.high || 0) !== (cur.high || 0)) return (cand.high || 0) > (cur.high || 0);
      }
      return false;
    }
    const maxFriendWorthBoost = legPrice * 0.24;
    function evalAllStarts(team, themeObj, seed, prefixes, startsOrder = null) {
      const list = startsOrder || descStarts;
      let best = null;
      let bestFloorSeen = 0;
      for (let i = 0; i < list.length; i++) {
        const st = list[i];
        const pfx = prefixes[st];
        if (best) {
          const cap = bestFloorSeen > 0 ? Math.min(maxFloors, Math.max(st + 60, bestFloorSeen + 70)) : maxFloors;
          const maxHi = pfx.hiWorth[cap];
          if (maxHi < best.hiWorth - 1) continue;
          if (Math.abs(maxHi - best.hiWorth) <= 1 && pfx.worth[cap] + maxFriendWorthBoost < best.worth - 1) continue;
        }
        const ev = evalSingleStart(team, themeObj, seed, st, prefixes);
        if (ev && ev.floors > bestFloorSeen) bestFloorSeen = ev.floors;
        if (isBetterEv(ev, best)) best = ev;
      }
      return best;
    }
    if (onProgress) onProgress(`\u7CBE\u51C6\u79CD\u5B50\u63A8\u6F14\uFF1A\u6B63\u5728\u6478\u5E95 ${openBays.length} \u4E2A\u77FF\u6D1E\u2026`, 0.15);
    const bayProbe = [];
    const emptyTaken = /* @__PURE__ */ new Set();
    const baseFriendUsed = initFriendUsedMap(T);
    const mainProbeStart = descStarts[0] || 1;
    const stableFutureFloor = Math.min(maxFloors, Math.max(220, deepest >= 300 ? 300 : Math.round((deepest || 260) * 0.92)));
    const slackBays = Math.max(0, openBays.length - actualCount);
    for (let bi = 0; bi < openBays.length; bi++) {
      if (budget) await budget.maybeYield();
      const ob = openBays[bi];
      const probeSi = Math.min(actualCount - 1, bi);
      const probeSeed = baseSeed + probeSi;
      const pool = buildPrunedPool(T, effectiveOwn, eligLend, ob.theme, emptyTaken, poolCache, powerMap, 12, 6);
      const probeSeedTeam = buildDiverseSeeds(T, pool, powerMap, baseFriendUsed)[0];
      const probePrefixes = {};
      for (const st of descStarts) {
        probePrefixes[st] = buildLootPrefix(port, ob.theme, st, probeSeed, maxFloors, weights, plateWorth, job);
      }
      const evMain = probeSeedTeam ? evalSingleStart(probeSeedTeam, ob.theme, probeSeed, mainProbeStart, probePrefixes) : null;
      const fMain = evMain ? evMain.floors : mainProbeStart;
      const estFloorByStart = {};
      let bestProbeFloor = fMain;
      let bestProbeWorth = evMain ? evMain.rawWorth : 0;
      for (const st of descStarts) {
        if (st === mainProbeStart) {
          estFloorByStart[st] = fMain;
        } else {
          const gap = Math.max(0, mainProbeStart - st);
          estFloorByStart[st] = Math.min(maxFloors, Math.max(st + 25, Math.round(fMain - gap * 0.12)));
        }
      }
      bayProbe.push({ bay: ob.bay, theme: ob.theme, estFloorByStart, bestProbeFloor, bestProbeWorth, probeSi, probePrefixes });
    }
    const cellRealWorth = [];
    const cellPrefixes = [];
    for (let bi = 0; bi < openBays.length; bi++) {
      cellRealWorth[bi] = [];
      cellPrefixes[bi] = [];
      const ob = openBays[bi];
      const probe = bayProbe[bi];
      const minSi = Math.max(0, bi - slackBays);
      const maxSi = Math.min(actualCount - 1, bi);
      for (let si = minSi; si <= maxSi; si++) {
        const seed = baseSeed + si;
        const pfxs = si === probe.probeSi && probe.probePrefixes ? probe.probePrefixes : {};
        let bestW = 0;
        for (const st of descStarts) {
          const pfx = pfxs[st] || (pfxs[st] = buildLootPrefix(port, ob.theme, st, seed, maxFloors, weights, plateWorth, job));
          const estF = Math.min(maxFloors, Math.max(st, probe.estFloorByStart[st] || st));
          const sc = pfx.hiWorth[estF] * 1.5 + pfx.worth[estF] * 0.35;
          if (sc > bestW) bestW = sc;
        }
        cellRealWorth[bi][si] = bestW;
        cellPrefixes[bi][si] = pfxs;
      }
    }
    let bestOrder = null;
    let bestOrderScore = -1;
    const curOrd = [];
    function searchNaturalSubset(startBi, si, acc) {
      if (si === actualCount) {
        if (acc > bestOrderScore) {
          bestOrderScore = acc;
          bestOrder = curOrd.slice();
        }
        return;
      }
      const maxBi = openBays.length - (actualCount - si);
      for (let bi = startBi; bi <= maxBi; bi++) {
        curOrd.push(bi);
        searchNaturalSubset(bi + 1, si + 1, acc + cellRealWorth[bi][si]);
        curOrd.pop();
      }
    }
    searchNaturalSubset(0, 0, 0);
    const selectedBayIdxSet = new Set(bestOrder);
    const skippedBays = [];
    for (let bi = 0; bi < openBays.length; bi++) {
      if (selectedBayIdxSet.has(bi)) continue;
      const ob = openBays[bi];
      const probe = bayProbe[bi];
      const w = cellRealWorth[bi][probe.probeSi] || probe.bestProbeWorth || 0;
      const tier = classifyMineTier(w, tierUnit, { pushed: Math.max(0, probe.bestProbeFloor - mainProbeStart), mode: "offline" });
      skippedBays.push({ bay: ob.bay, theme: ob.theme.key, estFloors: probe.bestProbeFloor, estWorth: Math.round(w), tier });
    }
    let waitBetterTip = null;
    if (!isTomorrowPreview && runningSlots.length && bestOrder.length) {
      const worstSelected = Math.min(...bestOrder.map((bi, si) => cellRealWorth[bi][si] || 0));
      for (const sl of runningSlots) {
        const nextTh = themeByKey[under.next?.[sl.bay]];
        if (!nextTh) continue;
        const pfx = buildLootPrefix(port, nextTh, mainProbeStart, baseSeed + actualCount, maxFloors, weights, plateWorth, job);
        const estF = Math.min(maxFloors, Math.max(150, ...bayProbe.map((b) => b.bestProbeFloor)));
        const nextW = pfx.worth[estF] || 0;
        if (nextW > worstSelected + legPrice * 1.8) {
          waitBetterTip = { bay: Number(sl.bay), theme: nextTh.key, estWorth: Math.round(nextW), tier: classifyMineTier(nextW, tierUnit, { mode: "offline" }), endAt: Number(sl.end) || 0 };
          break;
        }
      }
    }
    const dayForecastRuns = [];
    const runs = bestOrder.map((bi, si) => {
      const ob = openBays[bi];
      const seed = baseSeed + si;
      const prefixes = cellPrefixes[bi][si];
      const probe = bayProbe[bi];
      const ceilingWorth = cellRealWorth[bi][si];
      const candStarts = descStarts.slice().sort((a, b) => {
        const fa = Math.min(maxFloors, probe.estFloorByStart[a] || a);
        const fb = Math.min(maxFloors, probe.estFloorByStart[b] || b);
        const hiDiff = prefixes[b].hiWorth[fb] - prefixes[a].hiWorth[fa];
        return Math.abs(hiDiff) > 1 ? hiDiff : prefixes[b].worth[fb] - prefixes[a].worth[fa];
      });
      if (descStarts[0] != null && candStarts[0] !== descStarts[0] && candStarts[1] !== descStarts[0]) {
        const idxHi = candStarts.indexOf(descStarts[0]);
        if (idxHi > 1) {
          candStarts.splice(idxHi, 1);
          candStarts.splice(1, 0, descStarts[0]);
        }
      }
      const runObj = { bay: ob.bay, seed, sendOrder: si, theme: ob.theme, willReroll: !!ob.willReroll, prefixes, candStarts, ceilingWorth, estFloorByStart: probe.estFloorByStart };
      dayForecastRuns.push({ seed, known: true, bay: ob.bay, theme: ob.theme.key, ceilingWorth, tier: classifyMineTier(ceilingWorth, tierUnit, { mode: "offline" }) });
      return runObj;
    });
    let futureBigCount = 0;
    const futureReserves = [];
    if (!allInMode && singleBayOnly == null && totalRunsDay > actualCount) {
      for (let si = actualCount; si < totalRunsDay; si++) {
        const seed = baseSeed + si;
        let bestW = 0;
        for (const st of descStarts) {
          const p2 = buildLootPrefix(port, themes[0], st, seed, maxFloors, weights, plateWorth, job);
          const gap = Math.max(0, mainProbeStart - st);
          const w = p2.worth[Math.min(maxFloors, Math.max(st + 25, Math.round(stableFutureFloor - gap * 0.12)))];
          if (w > bestW) bestW = w;
        }
        const tier = classifyMineTier(bestW, tierUnit, { mode: "offline" });
        dayForecastRuns.push({ seed, known: false, bay: null, theme: null, ceilingWorth: bestW, tier });
        if (tier.rank >= 4) {
          futureBigCount++;
          futureReserves.push({ seed, orderIdx: si + 1, ceilingWorth: Math.round(bestW), tier });
        }
      }
    }
    const dayRanked = dayForecastRuns.slice().sort((a, b) => b.ceilingWorth - a.ceilingWorth);
    const rankOfSeed = /* @__PURE__ */ new Map();
    dayRanked.forEach((x, idx) => rankOfSeed.set(x.seed, idx + 1));
    const reservedUids = /* @__PURE__ */ new Set();
    if (!allInMode && singleBayOnly == null && futureReserves.length && eligOwn.length >= 12) {
      const topByPow = eligOwn.slice().sort((a, b) => (powerMap.get(b.uid) || 0) - (powerMap.get(a.uid) || 0));
      const maxCurCeil = runs.length ? Math.min(...runs.map((r) => r.ceilingWorth)) : 0;
      const needReserveSlots = Math.min(1, futureReserves.filter((f) => f.tier.rank >= 6 && f.ceilingWorth > maxCurCeil + legPrice * 2.5).length);
      const reserveCount = Math.min(Math.max(0, eligOwn.length - actualCount * 3), needReserveSlots * 3);
      for (let i = 0; i < reserveCount; i++) reservedUids.add(topByPow[i].uid);
    }
    const orderedRuns = runs.slice().sort((a, b) => b.ceilingWorth - a.ceilingWorth);
    const taken = /* @__PURE__ */ new Set();
    const friendUsed = initFriendUsedMap(T);
    const assign = /* @__PURE__ */ new Map();
    for (let ri = 0; ri < orderedRuns.length; ri++) {
      if (budget) await budget.maybeYield();
      const r = orderedRuns[ri];
      if (onProgress) onProgress(`\u89C4\u5212\u7B2C ${ri + 1}/${orderedRuns.length} \u6D1E\uFF08\u69FD${r.bay + 1}\uFF09\u2026`, 0.35 + 0.35 * ((ri + 1) / orderedRuns.length));
      const rTier = classifyMineTier(r.ceilingWorth, tierUnit, { mode: "offline" });
      const holdReserve = !allInMode && singleBayOnly == null && reservedUids.size > 0 && rTier.rank <= 1;
      const localTaken = holdReserve ? /* @__PURE__ */ new Set([...taken, ...reservedUids]) : taken;
      r.yieldedToFuture = holdReserve;
      const pool = buildPrunedPool(T, effectiveOwn, eligLend, r.theme, localTaken, poolCache, powerMap, 16, 6);
      const seeds = buildDiverseSeeds(T, pool, powerMap, friendUsed);
      const top2Starts = r.candStarts.slice(0, Math.min(2, r.candStarts.length));
      let best = null;
      for (const sd of seeds.slice(0, 4)) {
        if (!isValidUgTeam(T, sd, friendUsed)) continue;
        for (const stTry of top2Starts) {
          const ev = evalSingleStart(sd, r.theme, r.seed, stTry, r.prefixes);
          if (isBetterEv(ev, best)) best = ev;
        }
      }
      if (!best) continue;
      const topCands = [
        ...pool.filter((m) => !m.lent).slice(0, 4),
        ...pool.filter((m) => m.lent).slice(0, 3)
      ];
      for (let slot = 0; slot < 3; slot++) {
        const otherHasLent = best.team.some((m, idx) => idx !== slot && m.lent);
        for (const cand of topCands) {
          if (cand.lent && otherHasLent) continue;
          if (best.team.some((m) => m.uid === cand.uid)) continue;
          const trial = best.team.slice();
          trial[slot] = cand;
          if (!isValidUgTeam(T, trial, friendUsed)) continue;
          const quickEv = evalSingleStart(trial, r.theme, r.seed, best.start, r.prefixes);
          if (isBetterEv(quickEv, best)) best = quickEv;
        }
      }
      if (top2Starts.length > 1) {
        const altEv = evalSingleStart(best.team, r.theme, r.seed, top2Starts[1], r.prefixes);
        if (isBetterEv(altEv, best)) best = altEv;
      }
      assign.set(r, best);
      for (const m of best.team) {
        taken.add(m.uid);
        if (m.lent) {
          const f = String(m.lent.from || "f");
          friendUsed.set(f, (friendUsed.get(f) || 0) + 1);
        }
      }
    }
    const activeRuns = orderedRuns.filter((r) => assign.has(r));
    const cliffGainOf = (r, ev, lookAhead = 60) => r.prefixes[ev.start].worth[Math.min(maxFloors, ev.floors + lookAhead)] - ev.rawWorth;
    const isBetterPair = (evA, evB, curA, curB) => {
      if (!evA || !evB) return false;
      const newHi = (evA.hiWorth || 0) + (evB.hiWorth || 0);
      const oldHi = (curA.hiWorth || 0) + (curB.hiWorth || 0);
      if (Math.abs(newHi - oldHi) > 1) return newHi > oldHi;
      const newW = (evA.worth || 0) + (evB.worth || 0);
      const oldW = (curA.worth || 0) + (curB.worth || 0);
      if (Math.abs(newW - oldW) > 1) return newW > oldW;
      return evA.floors + evB.floors > curA.floors + curB.floors;
    };
    if (activeRuns.length >= 1) {
      if (budget) await budget.maybeYield();
      if (onProgress) onProgress("\u5168\u5C40\u8DE8\u5751\u7CBE\u4F18\uFF08\u4FDD\u6301\u81EA\u7136\u69FD\u5E8F\uFF09\u2026", 0.78);
      for (let i = 0; i < activeRuns.length; i++) {
        for (let j = i + 1; j < activeRuns.length; j++) {
          const rA = activeRuns[i], rB = activeRuns[j];
          const curA = assign.get(rA), curB = assign.get(rB);
          const evA = evalSingleStart(curB.team, rA.theme, rA.seed, curA.start, rA.prefixes);
          const evB = evalSingleStart(curA.team, rB.theme, rB.seed, curB.start, rB.prefixes);
          if (isBetterPair(evA, evB, curA, curB)) {
            assign.set(rA, evA);
            assign.set(rB, evB);
          }
        }
      }
      for (let i = 0; i < activeRuns.length; i++) {
        for (let j = i + 1; j < activeRuns.length; j++) {
          if (budget) await budget.maybeYield();
          const rA = activeRuns[i], rB = activeRuns[j];
          const curA = assign.get(rA), curB = assign.get(rB);
          if (curA.pushed >= 25 && curB.pushed >= 25 && cliffGainOf(rA, curA, 55) < legPrice * 0.55 && cliffGainOf(rB, curB, 55) < legPrice * 0.55) continue;
          let bestPair = null;
          for (let a = 0; a < 3; a++) {
            for (let b = 0; b < 3; b++) {
              const tA = curA.team.slice(), tB = curB.team.slice();
              const tmp = tA[a];
              tA[a] = tB[b];
              tB[b] = tmp;
              if (!isValidUgTeam(T, tA) || !isValidUgTeam(T, tB)) continue;
              const qA = evalSingleStart(tA, rA.theme, rA.seed, curA.start, rA.prefixes);
              const qB = evalSingleStart(tB, rB.theme, rB.seed, curB.start, rB.prefixes);
              const refA = bestPair ? bestPair.evA : curA;
              const refB = bestPair ? bestPair.evB : curB;
              if (isBetterPair(qA, qB, refA, refB)) {
                bestPair = { evA: qA, evB: qB };
              }
            }
          }
          if (bestPair) {
            assign.set(rA, bestPair.evA);
            assign.set(rB, bestPair.evB);
          }
        }
      }
      for (let ri = 0; ri < activeRuns.length; ri++) {
        const r = activeRuns[ri];
        const cur = assign.get(r);
        if (!cur) continue;
        if (onProgress) onProgress(`\u7CBE\u51C6\u590D\u6838\u8D77\u8DF3\u5C42 (${ri + 1}/${activeRuns.length})\u2026`, 0.8 + 0.08 * ((ri + 1) / Math.max(1, activeRuns.length)));
        if (budget) await budget.maybeYield();
        const full0 = evalAllStarts(cur.team, r.theme, r.seed, r.prefixes, r.candStarts);
        if (isBetterEv(full0, cur)) assign.set(r, full0);
      }
      const freeAll = [...effectiveOwn, ...eligLend];
      for (let ri = 0; ri < activeRuns.length; ri++) {
        const r = activeRuns[ri];
        if (onProgress) onProgress(`\u5269\u4F59\u6C60\u6DF1\u641C\u4F18\u5316 (${ri + 1}/${activeRuns.length})\u2026`, 0.88 + 0.1 * ((ri + 1) / Math.max(1, activeRuns.length)));
        if (budget) await budget.maybeYield();
        let cur = assign.get(r);
        if (!cur) continue;
        const lockedSet = r.yieldedToFuture ? reservedUids : null;
        const availFree = freeAll.filter((m) => !taken.has(m.uid) && !(lockedSet && lockedSet.has(m.uid)));
        if (!availFree.length) continue;
        const minTeamScore = Math.min(...cur.team.map((m) => getThemeCounterScore(T, m, r.theme, poolCache, powerMap)));
        const byFitFree = availFree.slice().sort((a, b) => getThemeCounterScore(T, b, r.theme, poolCache, powerMap) - getThemeCounterScore(T, a, r.theme, poolCache, powerMap));
        const topOwnFree = byFitFree.filter((m) => !m.lent).slice(0, 6).filter((m) => getThemeCounterScore(T, m, r.theme, poolCache, powerMap) >= minTeamScore * 0.6);
        const topLendFree = byFitFree.filter((m) => m.lent).slice(0, 4).filter((m) => getThemeCounterScore(T, m, r.theme, poolCache, powerMap) >= minTeamScore * 0.72);
        const topFree = [...topOwnFree, ...topLendFree];
        if (!topFree.length) continue;
        let teamChanged = false;
        const pCur0 = r.prefixes[cur.start];
        const atLootCap = cur.hiWorth >= pCur0.hiWorth[maxFloors] && cur.rawWorth >= pCur0.worth[maxFloors];
        if (atLootCap && cur.team.some((m) => m.lent)) continue;
        const polishStarts = r.candStarts.length > 1 && r.candStarts[0] !== cur.start ? [cur.start, r.candStarts[0]] : [cur.start];
        for (let slot = 0; slot < 3; slot++) {
          let bestTrial = null;
          let bestCand = null;
          const otherHasLent = cur.team.some((m, idx) => idx !== slot && m.lent);
          for (const cand of topFree) {
            if (taken.has(cand.uid)) continue;
            if (cand.lent && otherHasLent) continue;
            if (atLootCap && !cand.lent) continue;
            const trial = cur.team.slice();
            const removed = trial[slot];
            trial[slot] = cand;
            if (!isValidUgTeam(T, trial, cand.lent && !removed.lent ? friendUsed : null)) continue;
            const curBest = bestTrial || cur;
            for (const pSt of polishStarts) {
              const qEv = evalSingleStart(trial, r.theme, r.seed, pSt, r.prefixes);
              if (isBetterEv(qEv, curBest)) {
                bestTrial = qEv;
                bestCand = cand;
              }
            }
          }
          if (bestTrial && bestCand) {
            const removed = cur.team[slot];
            taken.delete(removed.uid);
            taken.add(bestCand.uid);
            if (removed.lent) {
              const rf = String(removed.lent.from || "f");
              friendUsed.set(rf, Math.max(0, (friendUsed.get(rf) || 1) - 1));
            }
            if (bestCand.lent) {
              const cf = String(bestCand.lent.from || "f");
              friendUsed.set(cf, (friendUsed.get(cf) || 0) + 1);
            }
            cur = bestTrial;
            assign.set(r, cur);
            teamChanged = true;
          }
        }
        if (teamChanged) {
          const full1 = evalAllStarts(cur.team, r.theme, r.seed, r.prefixes, r.candStarts);
          if (isBetterEv(full1, cur)) assign.set(r, full1);
        }
      }
    }
    const finalSteps = [];
    let totFloors = 0, totWorth = 0, totHigh = 0, totMoney = 0, totShards = 0;
    const totGeodes = [0, 0, 0, 0, 0];
    const baySorted = runs.filter((r) => assign.has(r)).sort((a, b) => a.sendOrder - b.sendOrder);
    for (const r of baySorted) {
      const res = assign.get(r);
      const fullSim = port.ugSim(res.team, r.theme, res.start, r.seed, job, false);
      const sum = fullSim ? U.lootSum({ res: { loot: fullSim.loot } }, fullSim.floors) : { geodes: [0, 0, 0, 0, 0], money: res.money, shards: res.shards, items: {}, plates: [], fossils: [] };
      const geodes = sum.geodes || [0, 0, 0, 0, 0];
      const lm = getTeamFriendLootBonus(res.team);
      const baseMoney = sum.money || 0;
      const baseShards = sum.shards || 0;
      const money = Math.round(baseMoney * lm);
      const shards = Math.round(baseShards * lm);
      const extraMoney = Math.max(0, money - Math.round(baseMoney));
      const extraShards = Math.max(0, shards - Math.round(baseShards));
      const floors = fullSim ? fullSim.floors : res.floors;
      const pushed = Math.max(0, floors - res.start);
      const durMs = fullSim && fullSim.end ? fullSim.end * (UC.STEP_MS || 2800) : res.steps * (UC.STEP_MS || 2800);
      const worth = geodes.reduce((acc, c, idx) => acc + c * weights[idx], 0) + (sum.plates?.length || 0) * plateWorth;
      const highG = (geodes[3] || 0) + (geodes[4] || 0);
      const actualTier = classifyMineTier(worth, tierUnit, { supCount: geodes[4] || 0, pushed, mode: "offline" });
      const ceilingTier = classifyMineTier(Math.max(r.ceilingWorth, worth), tierUnit, { supCount: geodes[4] || 0, pushed: 999, mode: "offline" });
      const tierDrop = ceilingTier.rank - actualTier.rank;
      let dropWarn = "";
      if (tierDrop >= 2 || actualTier.key === "D") {
        if (r.yieldedToFuture) dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08\u4E3B\u529B\u5DF2\u9884\u7559\u7ED9\u540E\u6392\u6838\u7206\u77FF\uFF09`;
        else if (pushed < 20) dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08${floors}F \u63D0\u524D\u66B4\u6BD9\uFF0C\u76D2\u5185\u7F3A\u514B\u5236\u4E3B\u529B\uFF09`;
        else dropWarn = `\u539F\u751F ${ceilingTier.badge} \u2192 \u5B9E\u6218 ${actualTier.badge}\uFF08\u9AD8\u80A5\u4E3B\u529B\u5206\u914D\u7ED9\u66F4\u80A5\u69FD\u4F4D\uFF09`;
      }
      const borrowedMon = res.team.find((m) => m.lent);
      const mineralMap = extractMineralMap(r.prefixes[res.start]?.lootArr, maxFloors);
      totFloors += floors;
      totWorth += worth;
      totHigh += highG;
      totMoney += money;
      totShards += shards;
      for (let g = 0; g < 5; g++) totGeodes[g] += geodes[g] || 0;
      finalSteps.push({
        bay: r.bay,
        seed: r.seed,
        theme: r.theme.key,
        willReroll: !!r.willReroll,
        start: res.start,
        floors,
        pushed,
        geodes,
        mineralMap,
        worth: Math.round(worth),
        ceilingWorth: Math.round(Math.max(r.ceilingWorth, worth)),
        actualTier,
        ceilingTier,
        dropWarn,
        dayRank: rankOfSeed.get(r.seed) || 1,
        dayTotal: dayForecastRuns.length,
        yieldedToFuture: !!r.yieldedToFuture,
        highGeodes: highG,
        money,
        shards,
        extraMoney,
        extraShards,
        lootMult: lm,
        friendNote: formatFriendGainNote(borrowedMon, extraMoney, extraShards),
        plates: sum.plates || [],
        fossils: sum.fossils || [],
        items: sum.items || {},
        durationMs: durMs,
        lost: fullSim ? fullSim.lost : res.lost,
        team: res.team.map((m) => ({
          uid: m.uid,
          id: m.id,
          level: m.level,
          rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
          shiny: !!m.shiny,
          lent: !!m.lent,
          friendName: m.lent?.name || "",
          lootBonusPct: m.lent?.lootBonusPct || 0,
          banSig: Array.isArray(m.ban) && m.ban.length ? m.ban.slice().sort().join(",") : "",
          tasteSig: m.taste ? `${m.taste.h || ""}:${m.taste.n || 0}:${m.taste.up ? Object.keys(m.taste.up).sort().map((k) => k + "=" + m.taste.up[k]).join(",") : ""}` : ""
        }))
      });
    }
    const dayOverview = [];
    const stepByOrder = new Map(finalSteps.map((s, idx) => [idx, s]));
    for (let si = 0; si < totalRunsDay; si++) {
      const seed = baseSeed + si;
      const stObj = stepByOrder.get(si);
      if (stObj) {
        dayOverview.push({
          orderIdx: si + 1,
          seed,
          known: true,
          status: "ready",
          bay: stObj.bay,
          theme: stObj.theme,
          worth: stObj.worth,
          ceilingWorth: stObj.ceilingWorth,
          tier: stObj.actualTier,
          floors: stObj.floors,
          start: stObj.start,
          geodes: stObj.geodes,
          mineralMap: stObj.mineralMap
        });
      } else {
        const bestSt = mainProbeStart;
        const bestEstF = stableFutureFloor;
        const bestPfx = buildLootPrefix(port, themes[0], bestSt, seed, maxFloors, weights, plateWorth, job);
        const bestW = bestPfx.worth[bestEstF] || 0;
        const tier = classifyMineTier(bestW, tierUnit, { mode: "offline" });
        const mm = extractMineralMap(bestPfx.lootArr, maxFloors);
        const gEst = [0, 0, 0, 0, 0];
        if (Array.isArray(bestPfx.lootArr)) {
          for (let f = 1; f <= Math.min(bestEstF, bestPfx.lootArr.length); f++) {
            for (const x of bestPfx.lootArr[f - 1] || []) {
              if (x && x.k === "geode" && x.t >= 0 && x.t <= 4) gEst[x.t]++;
            }
          }
        }
        dayOverview.push({
          orderIdx: si + 1,
          seed,
          known: false,
          status: "future",
          bay: null,
          theme: null,
          worth: Math.round(bestW),
          tier,
          start: bestSt,
          floors: bestEstF,
          geodes: gEst,
          mineralMap: mm
        });
      }
    }
    const earliestReturnAt = runningSlots.length ? Math.min(...runningSlots.map((s) => Number(s.end) || Infinity)) : 0;
    if (onProgress) onProgress("\u7CBE\u51C6\u79CD\u5B50\u5168\u5C40\u65B9\u6848\u8BA1\u7B97\u5B8C\u6210", 1);
    return {
      mode: "offline",
      naturalOrder: true,
      baseSeed,
      maxFloors,
      lendPoolCount: eligLend.length,
      dayKey,
      baySig: openBays.map((b) => `${b.bay}:${b.theme.key}`).join("|"),
      steps: finalSteps,
      skippedBays,
      waitBetterTip,
      allInMode,
      allBusy: runningSlots.length >= slotsMax,
      isTomorrowPreview,
      isNextWavePreview,
      earliestReturnAt: Number.isFinite(earliestReturnAt) ? earliestReturnAt : 0,
      leftToday,
      maxDay,
      openBayCount: openBays.length,
      claimableCount: claimableSlots.length,
      deepest,
      futureBigCount,
      futureReserves,
      dayOverview,
      atlasWeakThemes: atlas.weakThemes,
      totals: {
        floors: totFloors,
        geodeWorth: Math.round(totWorth),
        highGeodes: totHigh,
        geodes: totGeodes,
        money: totMoney,
        shards: totShards
      },
      simCount,
      ms: Math.round(performance.now() - t0)
    };
  }
  function deriveLiveUgPlan(T, cachedPlan) {
    if (!cachedPlan || cachedPlan.error || !Array.isArray(cachedPlan.steps)) return cachedPlan;
    const G = T?.Game, U = T?.Underground;
    if (!G?.S || !U) return cachedPlan;
    const occ = getUndergroundOccupancy(T);
    const under = occ.under;
    const curDay = String(under.day || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
    const leftToday = typeof U.left === "function" ? Math.max(0, Number(U.left()) || 0) : 0;
    const busyBays = occ.occupiedBays;
    const busyUids = occ.occupiedUids;
    const usedToday = new Set(Object.keys(under.used || {}).filter((k) => under.used[k]));
    const isPreview = !!(cachedPlan.isTomorrowPreview || cachedPlan.isNextWavePreview);
    let staleReason = "";
    let seedMismatch = false;
    const curServerSeeded = !!(T.Cloud && T.Cloud.eggServer);
    const curMode = curServerSeeded ? "online" : "offline";
    if (cachedPlan.dayKey && cachedPlan.dayKey !== curDay) {
      staleReason = "\u5DF2\u8DE8\u65B0\u7684\u4E00\u5929\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u89C4\u5212\u4ECA\u65E5\u77FF\u533A";
    } else if (cachedPlan.mode && cachedPlan.mode !== curMode) {
      staleReason = "\u5B98\u670D\u79CD\u5B50\u6A21\u5F0F\u5DF2\u5207\u6362\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u89C4\u5212";
    } else if (!cachedPlan.isTomorrowPreview && leftToday <= 0) {
      staleReason = "\u4ECA\u65E5\u6B21\u6570\u5DF2\u5168\u90E8\u7528\u5B8C\uFF0C\u53EF\u70B9\u51FB\u8BA1\u7B97\u660E\u65E5\u9884\u6F14\u65B9\u6848";
    } else if (cachedPlan.isNextWavePreview && occ.freeBayCount > 0) {
      staleReason = `\u5DF2\u6709 ${occ.freeBayCount} \u4E2A\u7A7A\u95F2\u69FD\u53EF\u51FA\u53D1\uFF0C\u8BF7\u70B9\u51FB\u5237\u65B0\u5B9E\u65F6\u65B9\u6848`;
    }
    let fromMap = {};
    try {
      const raw = localStorage.getItem("pc-ug-from");
      const p = raw ? JSON.parse(raw) : null;
      if (p && typeof p === "object" && !Array.isArray(p)) fromMap = p;
    } catch {
    }
    const pendingSteps = [];
    let dispatchedCount = 0;
    for (const st of cachedPlan.steps) {
      if (!isPreview && busyBays.has(Number(st.bay))) {
        dispatchedCount++;
        continue;
      }
      const curTheme = under.next?.[st.bay];
      if (curTheme && st.theme && curTheme !== st.theme && !staleReason) {
        staleReason = `\u69FD${st.bay + 1} \u5DF2\u5237\u65B0\u65B0\u4E3B\u9898\uFF0C\u5EFA\u8BAE\u70B9\u51FB\u91CD\u65B0\u89C4\u5212`;
      }
      let conflictMon = "";
      let statChangedMon = false;
      if (!isPreview) {
        for (const m of st.team || []) {
          if (busyUids.has(String(m.uid)) || usedToday.has(String(m.uid))) {
            conflictMon = String(m.uid);
            break;
          }
          if (!m.lent && typeof G.getMon === "function") {
            const liveM = G.getMon(m.uid);
            if (liveM) {
              const liveRank = G.rankOf ? G.rankOf(liveM) : liveM.rank || 0;
              const liveBan = Array.isArray(liveM.ban) && liveM.ban.length ? liveM.ban.slice().sort().join(",") : "";
              const liveTaste = liveM.taste ? `${liveM.taste.h || ""}:${liveM.taste.n || 0}:${liveM.taste.up ? Object.keys(liveM.taste.up).sort().map((k) => k + "=" + liveM.taste.up[k]).join(",") : ""}` : "";
              if (Number(liveM.level) !== Number(m.level) || Number(liveRank) !== Number(m.rank || 0) || m.banSig !== void 0 && liveBan !== m.banSig || m.tasteSig !== void 0 && liveTaste !== m.tasteSig) {
                statChangedMon = true;
              }
            }
          }
        }
        if (conflictMon && !staleReason) {
          staleReason = `\u69FD${st.bay + 1} \u9635\u5BB9\u4E2D\u6709\u5B9D\u53EF\u68A6\u5DF2\u88AB\u5360\u7528\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u89C4\u5212`;
        } else if (statChangedMon && !staleReason) {
          staleReason = `\u69FD${st.bay + 1} \u9635\u5BB9\u4E2D\u6709\u5B9D\u53EF\u68A6\u7B49\u7EA7/\u5347\u9636/\u7981\u62DB/\u53E3\u5473\u5DF2\u53D8\u52A8\uFF0C\u5EFA\u8BAE\u70B9\u51FB\u91CD\u65B0\u89C4\u5212`;
        }
      }
      const evTeam = G.S.eventTeams?.["under:" + st.bay] || [];
      const wantUids = (st.team || []).map((m) => String(m.uid));
      const teamMatched = evTeam.length === wantUids.length && wantUids.every((u, i) => String(evTeam[i]) === u);
      let domStartVal = null;
      try {
        if (typeof document !== "undefined") {
          const sel = document.querySelector(`#ug-root select[data-ug-from="${st.bay}"], select[data-ug-from="${st.bay}"]`);
          if (sel && sel.value !== "") domStartVal = Number(sel.value);
        }
      } catch {
      }
      const pendingSync = isBayFromPending(st.bay);
      const savedStartVal = Number(fromMap[String(st.bay)]) || 1;
      const startMatched = !pendingSync && (savedStartVal === Number(st.start) && (domStartVal == null || domStartVal === Number(st.start)) || isBayFloorLocked(st.bay, st.start));
      pendingSteps.push(Object.assign({}, st, {
        isFilled: teamMatched && startMatched,
        startMismatch: teamMatched && !startMatched,
        domStartVal,
        hasConflict: !!conflictMon
      }));
    }
    const totGeodes = [0, 0, 0, 0, 0];
    let totFloors = 0, totWorth = 0, totHigh = 0, totMoney = 0, totShards = 0;
    for (const s of pendingSteps) {
      totFloors += Number(s.floors) || 0;
      totWorth += Number(s.worth) || 0;
      totHigh += Number(s.highGeodes) || 0;
      totMoney += Number(s.money) || 0;
      totShards += Number(s.shards) || 0;
      for (let g = 0; g < 5; g++) {
        totGeodes[g] = Math.round((totGeodes[g] + (Number(s.geodes?.[g]) || 0)) * 10) / 10;
      }
    }
    const curUnderN = Number.isFinite(Number(under.n)) ? Number(under.n) : 0;
    if (!isPreview && cachedPlan.mode === "offline" && pendingSteps.length > 0) {
      const firstSeed = Number(pendingSteps[0].seed);
      if (Number.isFinite(firstSeed) && firstSeed !== curUnderN) {
        seedMismatch = true;
        if (!staleReason) {
          staleReason = `\u53D1\u8F66\u5E8F\u53F7\u5DF2\u53D8\u52A8\uFF08\u5F53\u524D #${curUnderN} \u2260 \u8BA1\u5212 #${firstSeed}\uFF09\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u89C4\u5212\u5BF9\u9F50\u7CBE\u51C6\u79CD\u5B50`;
        }
      }
    }
    return Object.assign({}, cachedPlan, {
      steps: pendingSteps,
      dispatchedCount,
      staleReason,
      seedMismatch,
      liveUnderN: curUnderN,
      totals: {
        floors: totFloors,
        geodeWorth: Math.round(totWorth),
        highGeodes: Math.round(totHigh * 10) / 10,
        geodes: totGeodes,
        money: totMoney,
        shards: totShards
      }
    });
  }

  // src/engine/battle-core.js
  var BT_STATUS = ["", "burn", "poison", "paralysis", "sleep", "freeze", "confusion", "tri"];
  function withZoneContext(T, zoneCtx, fn) {
    const G = T && T.Game;
    const S = G && G.S;
    if (!S) return fn();
    const adv = S.adv || (S.adv = {});
    const prevZone = adv.zone;
    const prevEvent = adv.event;
    const prevLeague = adv.league;
    try {
      adv.zone = zoneCtx.zone || null;
      adv.event = zoneCtx.event || null;
      adv.league = zoneCtx.league || null;
      return fn();
    } finally {
      adv.zone = prevZone;
      adv.event = prevEvent;
      adv.league = prevLeague;
    }
  }
  function buildCoreConstants(T, save, sortWay) {
    const C = T.CONFIG;
    const X = C.STATUS_FX;
    const B = C.BOSS_STATUS;
    const R = C.STATUS_RESIST;
    const LEG = C.LEGEND_ZONE;
    const types = Object.keys(T.TYPE_CHART);
    const WAYS = sortWay || ["linear", "linear", "linear", "linear", "linear", "linear", "linear", "linear", "linear"];
    const weigh = (stat) => BT_STATUS.slice(0, 6).map((s) => X.STAT[s] && X.STAT[s][0] === stat ? X.STAT[s][1] : 1);
    return {
      CHART: types.map((a) => types.map((d) => T.TYPE_CHART[a] && T.TYPE_CHART[a][d] != null ? T.TYPE_CHART[a][d] : 1)),
      EFF_MIN: C.TYPE_EFF_MIN,
      EFF_MAX: C.TYPE_EFF_MAX,
      GAP: C.LEVEL_GAP,
      CRIT: C.CRIT_CHANCE,
      CRIT_MULT: C.CRIT_MULT,
      ODDS: C.MULTI_HIT_ODDS,
      TEAM: C.TEAM_SIZE,
      WA: weigh("atk"),
      WS: weigh("spa"),
      WD: weigh("def"),
      WP: weigh("spd"),
      THAW: C.THAW_CHANCE,
      FULL_PARA: C.FULL_PARA_CHANCE,
      SELF_HIT: C.CONFUSION_SELF_HIT,
      STATUS_MOVE: C.STATUS_MOVE_CHANCE,
      PARA_TURNS: X.PARA_TURNS,
      DOT_TURNS: X.DOT_TURNS,
      BOSS_DOT: B.DOT_TURNS,
      LOCK_MAX: B.LOCK_MAX,
      LOCK_CD: B.LOCK_CD,
      PARA_BLOCK: B.PARA_BLOCK,
      FADE: BT_STATUS.map((s) => B.FADE && B.FADE[s] || null),
      RESISTED: BT_STATUS.map((s) => R.ON.indexOf(s) >= 0),
      RESIST_STEP: R.STEP,
      RESIST_FLOOR: R.FLOOR,
      STALL: C.STALL_ROUNDS,
      ROUNDS: C.MAX_ROUNDS,
      RAGE: LEG.RAGE,
      RAGE_TEAM: !!LEG.RAGE_TEAM,
      COUNTER: LEG.COUNTER,
      BURST: LEG.BURST,
      ZONE_TOTAL: C.BOSS_ZONE_TOTAL,
      NIGHT_SLEEP: C.NIGHT_SLEEP,
      XP_ON: C.XP_ACTIVE_BONUS,
      XP_BUDDY: C.BUDDY_XP_MULT,
      WAYS,
      TRAINER_DMG: C.ENEMY_DAMAGE && C.ENEMY_DAMAGE.trainer != null ? C.ENEMY_DAMAGE.trainer : 1,
      DOUBLE_CHANCE: Number(C.DOUBLE_CHANCE) || 0,
      CASINO_CHANCE: Number(C.COINS && C.COINS.trainerChance) || 0,
      AUTO: !(save && save.autoSwitch === false)
    };
  }
  function createBattleCore(K) {
    const {
      CHART,
      EFF_MIN,
      EFF_MAX,
      GAP,
      CRIT,
      CRIT_MULT,
      ODDS,
      TEAM,
      WA,
      WS,
      WD,
      WP,
      THAW,
      FULL_PARA,
      SELF_HIT,
      STATUS_MOVE,
      PARA_TURNS,
      DOT_TURNS,
      BOSS_DOT,
      LOCK_MAX,
      LOCK_CD,
      PARA_BLOCK,
      RESISTED,
      RESIST_STEP,
      RESIST_FLOOR,
      FADE,
      STALL,
      ROUNDS,
      RAGE,
      RAGE_TEAM,
      COUNTER,
      BURST,
      ZONE_TOTAL,
      AUTO,
      WAYS
    } = K;
    const BURN = 1, POISON = 2, PARA = 3, SLEEP = 4, FREEZE = 5, CONFUSED = 6, TRI = 7, MOST = 32, NO_MOVE = 1e3;
    const TRAINER_DMG = K.TRAINER_DMG != null ? K.TRAINER_DMG : 1;
    const DOUBLE_CHANCE = K.DOUBLE_CHANCE != null ? K.DOUBLE_CHANCE : 0.3;
    let s0 = 0, s1 = 0, s2 = 0, s3 = 0, rngMode = 0, mState = 0;
    function rnd() {
      if (rngMode === 1) {
        mState = mState + 1831565813 | 0;
        let t = Math.imul(mState ^ mState >>> 15, 1 | mState);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      }
      const x = (s0 + s1 | 0) + s3 | 0;
      s3 = s3 + 1 | 0;
      s0 = s1 ^ s1 >>> 9;
      s1 = s2 + (s2 << 3) | 0;
      s2 = (s2 << 21 | s2 >>> 11) + x | 0;
      return (x >>> 0) / 4294967296;
    }
    function typeEff(type, on2) {
      let m = 1;
      for (let i = 0; i < on2.length; i++) m *= CHART[type][on2[i]];
      return m;
    }
    const kept = /* @__PURE__ */ new Map();
    function copied(cpObj, cp, lv) {
      const row = cpObj.by[cp];
      return Object.assign({}, cpObj.kinds[row[0]], { lv, atk: row[1], spa: row[2] });
    }
    function pairOf(att, def, W2, ownM) {
      let m1 = kept.get(W2);
      if (!m1) {
        m1 = /* @__PURE__ */ new Map();
        kept.set(W2, m1);
      }
      let m2 = m1.get(att);
      if (!m2) {
        m2 = /* @__PURE__ */ new Map();
        m1.set(att, m2);
      }
      let res = m2.get(def);
      if (res) return res;
      const a = att.cp >= 0 && ownM && ownM.copy ? copied(ownM.copy, att.cp, att.lv) : att.as && att.as[def.id] || att;
      const mvLen = a.moves.length;
      const raw = new Float64Array(mvLen);
      const eff = new Float64Array(mvLen);
      for (let mi = 0; mi < mvLen; mi++) {
        const m = a.moves[mi];
        const r = m.tl ? 1 : typeEff(m.t, def.t);
        raw[mi] = r;
        eff[mi] = r < EFF_MIN ? EFF_MIN : r > EFF_MAX ? EFF_MAX : r;
      }
      const ailOut = [];
      for (let ai = 0; ai < att.ail.length; ai++) {
        if (typeEff(att.ail[ai].t, def.t) !== 0) ailOut.push(att.ail[ai]);
      }
      res = {
        a,
        d: def,
        W: W2,
        raw,
        eff,
        gap: Math.pow(GAP, a.lv - def.lv),
        cases: new Array(36).fill(null),
        mid: -1,
        ail: ailOut
      };
      m2.set(def, res);
      return res;
    }
    function damage(p, c, i, pow) {
      const m = p.a.moves[i];
      return ((2 * p.a.lv / 5 + 2) * pow * (m.ph ? c.atk : c.spa) / (m.ph ? c.def : c.spd) / 50 + 2) * (m.tl ? 1 : m.st * p.W[m.t]) * p.eff[i] * p.gap;
    }
    function caseOf(p, sa, sd) {
      const a = p.a, d = p.d, L = 2 * a.lv / 5 + 2, worth = new Float64Array(a.n);
      const c = {
        atk: a.atk * WA[sa],
        spa: a.spa * WS[sa],
        def: d.def * WD[sd],
        spd: d.spd * WP[sd],
        best: a.none,
        worth,
        does: null,
        sure: null,
        off: -1
      };
      let top = 0;
      for (let i = 0; i < a.n; i++) {
        const m = a.moves[i];
        const v = worth[i] = (L * m.p * (m.ph ? c.atk : c.spa) / Math.max(1, m.ph ? c.def : c.spd) / 50 + 2) * (m.acc / 100 * m.st * p.W[m.t]) * p.eff[i];
        if (v > top) {
          top = v;
          c.best = i;
        }
      }
      if (a.n && !(top > 0)) c.best = a.struggle;
      c.does = Float64Array.from(a.moves, (m, i) => damage(p, c, i, m.hp));
      return c;
    }
    function sureOf(p, c) {
      const M = p.a.moves, list = [];
      for (let i = 0; i < p.a.n; i++) {
        if (p.eff[i] !== 0) list.push([i, Math.max(1, Math.floor(damage(p, c, i, M[i].lo) * 0.85))]);
      }
      list.sort((x, y) => M[y[0]].acc - M[x[0]].acc || M[y[0]].p - M[x[0]].p);
      let top = 0;
      const out = [];
      for (let i = 0; i < list.length; i++) {
        if (list[i][1] > top) {
          top = list[i][1];
          out.push(list[i][0], list[i][1]);
        }
      }
      c.sure = out;
      return out;
    }
    function offOf(p, c) {
      const M = p.a.moves, all = [];
      for (let i = 0; i < p.a.n; i++) if (i !== c.best && p.raw[i] !== 0) all.push(i);
      const off = all.filter((i) => M[i].st === 1);
      const pick = (off.length ? off : all).sort((x, y) => M[x].p - M[y].p);
      c.off = pick.length ? pick[0] : c.best;
      return c.off;
    }
    function midOf(p, c) {
      if (p.mid === -1) {
        const M = p.a.moves, ownL = [];
        for (let i = 0; i < p.a.n; i++) if (M[i].st !== 1 && p.raw[i] !== 0) ownL.push(i);
        p.mid = ownL.length ? ownL.sort((x, y) => M[x].p - M[y].p)[ownL.length - 1 >> 1] : -2;
      }
      return p.mid >= 0 ? p.mid : c.off < 0 ? offOf(p, c) : c.off;
    }
    const who = new Array(MOST).fill(null);
    const pairs = new Array(MOST * MOST).fill(null);
    const meets = new Float64Array(MOST * MOST).fill(NaN);
    const hp = new Float64Array(MOST), full = new Float64Array(MOST), spe = new Float64Array(MOST), edge = new Float64Array(MOST), xp = new Float64Array(MOST);
    const sums = new Float64Array(128);
    const st = new Int32Array(MOST), slept = new Int32Array(MOST), lost = new Int32Array(MOST), bit = new Int32Array(MOST), conf = new Int32Array(MOST), landedN = new Int32Array(MOST), sure = new Int32Array(MOST), cap = new Int32Array(MOST), lock = new Int32Array(MOST), due = new Int32Array(MOST), on = new Int32Array(MOST), inA = new Int32Array(MOST), inF = new Int32Array(MOST), queue = new Int32Array(MOST), field = new Int32Array(MOST), hit = new Int32Array(MOST), rank = new Int32Array(MOST), want = new Int32Array(MOST), burnt = new Int32Array(MOST), allyOrd = new Int32Array(MOST);
    for (let i = 0; i < MOST; i++) allyOrd[i] = i;
    let S = null, W = null, own = [], power = 1, back = 1, nA = 0, nF = 0, sentA = 0, sentF = 0, turn = 0, calm = 0, rage = 0, q = 0, qn = 0, over = 0, ties = 0, changed = false, sorted = false, tally = null;
    function pair(x, y) {
      const idx = x * MOST + y;
      return pairs[idx] || (pairs[idx] = pairOf(who[x], who[y], W, own[y]));
    }
    function at(p, x, y) {
      const k = st[x] * 6 + st[y];
      return p.cases[k] || (p.cases[k] = caseOf(p, st[x], st[y]));
    }
    function isUp(from, to) {
      for (let i = from; i < to; i++) if (hp[i] > 0) return true;
      return false;
    }
    function put(x, f, most) {
      if (who[x] === f && full[x] === most) return;
      who[x] = f;
      full[x] = most;
      const to = x < nA ? MOST : nA;
      for (let j = x < nA ? nA : 0; j < to; j++) {
        pairs[x * MOST + j] = pairs[j * MOST + x] = null;
        meets[x * MOST + j] = meets[j * MOST + x] = NaN;
      }
    }
    function chance(y, s) {
      return who[y].er * (RESISTED[s] ? Math.max(RESIST_FLOOR, Math.pow(RESIST_STEP, landedN[y])) : 1);
    }
    function canGet(y, s) {
      if (s === CONFUSED) return !conf[y];
      return !(st[y] || (s === SLEEP || s === FREEZE) && lock[y] > 0) && !who[y].no[s];
    }
    function wake(x) {
      st[x] = 0;
      slept[x] = 0;
      lost[x] = 0;
      cap[x] = 0;
      if (who[x].boss) lock[x] = LOCK_CD + 1;
    }
    function inflict(y, s) {
      if (s === CONFUSED) conf[y] = 2 + Math.floor(rnd() * 4);
      else {
        st[y] = s;
        if (s === PARA) sorted = false;
        lost[y] = 0;
        bit[y] = 0;
        cap[y] = 0;
        if (s === SLEEP) slept[y] = 1 + Math.floor(rnd() * 3);
      }
    }
    function landStatus(y, s, x) {
      inflict(y, s);
      if (s === BURN || s === POISON) burnt[y] = x;
      if (!RESISTED[s]) return;
      const n = ++landedN[y], f = who[y].boss && FADE[s];
      const most = f && f.length ? f[Math.min(n, f.length) - 1] : 0;
      if (most) {
        cap[y] = most;
        if (s === SLEEP) slept[y] = 1 + Math.floor(rnd() * most);
      }
    }
    function hurt(x, n) {
      hp[x] = Math.max(0, hp[x] - n);
    }
    function down(x) {
      if (hp[x] > 0 || over) return;
      changed = true;
      if (x < nA ? !isUp(0, nA) : !isUp(nA, nF)) over = x < nA ? 2 : 1;
    }
    function roll(p, c, i, by, y, k) {
      const m = p.a.moves[i];
      if (m.p <= 0) return 0;
      if (by >= 0 && sure[by]) sure[by] = 0;
      else if (rnd() * 100 > m.acc) {
        if (by >= 0) sure[by] = 1;
        return 0;
      }
      if (p.eff[i] === 0) return 0;
      if (!m.n) {
        const crit = rnd() < CRIT;
        const n = Math.max(1, Math.floor(c.does[i] * (crit ? CRIT_MULT : 1) * (0.85 + rnd() * 0.15)));
        return k === 1 ? n : Math.max(1, Math.round(n * k));
      }
      let hits = m.n;
      if (hits < 0) {
        hits = 2;
        let v = rnd();
        for (let r = 0; r < ODDS.length && (v -= ODDS[r]) > 0; r++) hits = r + 3;
      }
      let sum = 0, left = hp[y];
      for (let h = 0; h < hits; h++) {
        const crit = rnd() < CRIT;
        let n = Math.max(1, Math.floor((m.ps ? damage(p, c, i, m.ps[h]) : c.does[i]) * (crit ? CRIT_MULT : 1) * (0.85 + rnd() * 0.15)));
        if (k !== 1) n = Math.max(1, Math.round(n * k));
        if (left > 0) {
          left -= n;
          sum += n;
        }
      }
      return sum;
    }
    function land(x, y, m, n) {
      const was = hp[y];
      hurt(y, n);
      if (m.dr) {
        const got = Math.min(full[x] - hp[x], Math.max(1, Math.ceil(full[x] * m.dr)));
        if (was > 0 && hp[x] > 0 && got > 0) hp[x] += got;
      }
      if (!(hp[y] > 0)) return;
      if (st[y] === FREEZE && m.fire) wake(y);
      if (!m.fs) return;
      let s = m.fs;
      if (s === TRI) {
        const v = Math.floor(rnd() * 3);
        s = v === 0 ? BURN : v === 1 ? PARA : FREEZE;
      }
      if (rnd() * 100 < m.fc * chance(y, s) && canGet(y, s)) landStatus(y, s, x);
    }
    function ailOf(p, y) {
      for (let i = 0; i < p.ail.length; i++) if (canGet(y, p.ail[i].s)) return p.ail[i];
      return null;
    }
    function attack(x, y, k) {
      const p = pair(x, y), c = at(p, x, y), list = c.sure || sureOf(p, c);
      const least = (j) => k === 1 ? list[j] : Math.max(1, Math.round(list[j] * k));
      let i = -1;
      if (list.length && least(list.length - 1) >= hp[y]) {
        for (let j = 1; i < 0; j += 2) if (least(j) >= hp[y]) i = list[j - 1];
      }
      if (i < 0 && p.ail.length) {
        const s = ailOf(p, y);
        if (s && (rnd() < STATUS_MOVE || p.a.moves[c.best].tl)) {
          if (rnd() * 100 < s.c * chance(y, s.s)) {
            landStatus(y, s.s, x);
            calm = 0;
          }
          return 0;
        }
      }
      if (i < 0) i = c.best;
      const n = roll(p, c, i, x, y, k);
      if (tally && x < nA) {
        tally[3 * x] += n;
        tally[3 * x + 1]++;
        tally[3 * x + 2] += n > 0 ? 1 : 0;
      }
      if (n) {
        calm = 0;
        land(x, y, p.a.moves[i], n);
        down(y);
      }
      return n;
    }
    function mine() {
      let n = 0;
      for (let i = 0; i < sentA; i++) {
        const x = inA[i];
        if (x >= 0 && hp[x] > 0) field[n++] = x;
      }
      return n;
    }
    function bestOn(x, n) {
      const a = who[x];
      let best = a.none, top = 0;
      for (let i = 0; i < a.n; i++) sums[i] = 0;
      for (let j = 0; j < n; j++) {
        const y = field[j], v = at(pair(x, y), x, y).worth;
        for (let i = 0; i < a.n; i++) sums[i] += v[i];
      }
      for (let i = 0; i < a.n; i++) if (sums[i] > top) {
        top = sums[i];
        best = i;
      }
      return a.n && !(top > 0) ? a.struggle : best;
    }
    function sweep(x, n) {
      const p0 = pair(x, field[0]);
      if (ailOf(p0, field[0]) && rnd() < STATUS_MOVE) return attack(x, field[Math.floor(rnd() * n)], power);
      const i = bestOn(x, n), m = who[x].moves[i], k = power * (ZONE_TOTAL / n);
      if (m.p <= 0) return attack(x, field[Math.floor(rnd() * n)], power);
      for (let j = 0; j < n; j++) hit[j] = field[j];
      for (let j = 0; j < n; j++) {
        const y = hit[j], p = pair(x, y), d = roll(p, at(p, x, y), i, -1, y, k);
        if (d) {
          calm = 0;
          land(x, y, m, d);
        }
      }
      for (let j = 0; j < n; j++) down(hit[j]);
      return 0;
    }
    function strike(x, y, i, k) {
      const p = pair(x, y), n = roll(p, at(p, x, y), i, x, y, back * k);
      if (n) {
        calm = 0;
        hurt(y, n);
      }
    }
    function backMove(x, y) {
      const p = pair(x, y), c = at(p, x, y), a = p.a;
      if (a.counter >= 0 && p.raw[a.counter] !== 0) return a.counter;
      return a.counter < 0 && S.mid ? midOf(p, c) : c.off < 0 ? offOf(p, c) : c.off;
    }
    function strikeBack() {
      let x = -1;
      for (let i = 0; i < sentF && x < 0; i++) if (inF[i] >= 0 && hp[inF[i]] > 0 && who[inF[i]].boss) x = inF[i];
      if (x < 0 || st[x] === SLEEP || st[x] === FREEZE) return;
      if (st[x] === PARA && rnd() < PARA_BLOCK) return;
      const n = mine();
      rage = Math.min(RAGE, rage + TEAM / (RAGE_TEAM ? Math.max(1, Math.min(TEAM, n)) : TEAM));
      const fullR = rage >= RAGE - 1e-9;
      if (!n) return;
      if (!fullR) {
        const y = field[Math.floor(rnd() * n)];
        strike(x, y, backMove(x, y), COUNTER);
        down(y);
        return;
      }
      const ownB = who[x].burst, all = ownB < 0 ? bestOn(x, n) : -1;
      for (let j = 0; j < n; j++) hit[j] = field[j];
      for (let j = 0; j < n; j++) {
        const y = hit[j], p = pair(x, y);
        strike(x, y, ownB < 0 ? all : p.raw[ownB] !== 0 ? ownB : at(p, x, y).best, BURST);
      }
      rage = 0;
      for (let j = 0; j < n; j++) down(hit[j]);
    }
    function hitsOn(x, y) {
      const p = pair(x, y), c = p.cases[0] || (p.cases[0] = caseOf(p, 0, 0)), m = p.a.moves[c.best];
      const per = m.p > 0 && p.eff[c.best] ? Math.max(1, Math.floor(damage(p, c, c.best, m.p) * 0.925)) * m.acc / 100 : 0;
      return per > 0 ? Math.max(1, full[y] / per) : NO_MOVE;
    }
    function meet(x, y) {
      const k = x * MOST + y;
      if (Number.isNaN(meets[k])) meets[k] = Math.log2(hitsOn(y, x) / hitsOn(x, y));
      return meets[k];
    }
    function has(list, n, x) {
      for (let i = 0; i < n; i++) if (list[i] === x) return true;
      return false;
    }
    let filled = 0, came = false;
    function fill(list, n, wanted, size) {
      for (let i = 0; i < size; i++) {
        const cur = i < n ? list[i] : -1;
        if (cur >= 0 && has(want, wanted, cur)) continue;
        let next = -1;
        for (let j = 0; j < wanted && next < 0; j++) if (!has(list, n, want[j])) next = want[j];
        if (next < 0 && cur < 0) continue;
        while (n <= i) list[n++] = -1;
        list[i] = next;
        if (cur >= 0) {
          on[cur] = 0;
          due[cur] = 0;
          if (cur < nA) conf[cur] = 0;
        }
        if (next >= 0) {
          on[next] = 1;
          came = true;
        }
      }
      while (n && list[n - 1] < 0) n--;
      filled = n;
    }
    function sendIn() {
      changed = sorted = came = false;
      if (sentA === nA && sentF === nF - nA) {
        for (let i = 0; i < nF; i++) if (!(hp[i] > 0)) on[i] = due[i] = 0;
        return false;
      }
      let foes = 0, up = 0;
      for (let i = nA; i < nF && foes < S.foeSlots; i++) if (hp[i] > 0) hit[foes++] = i;
      for (let ai = 0; ai < nA; ai++) {
        const i = allyOrd[ai];
        if (hp[i] > 0) rank[up++] = i;
      }
      if (AUTO && foes) {
        for (let j = 0; j < up; j++) {
          let sum = 0;
          for (let k = 0; k < foes; k++) sum += meet(rank[j], hit[k]);
          edge[rank[j]] = sum / foes + (has(inA, sentA, rank[j]) ? 0.1 : 0);
        }
        for (let j = 1; j < up; j++) {
          const x = rank[j];
          let k = j;
          while (k > 0 && edge[rank[k - 1]] < edge[x]) {
            rank[k] = rank[k - 1];
            k--;
          }
          rank[k] = x;
        }
      }
      const n = Math.min(S.slots, up);
      for (let j = 0; j < n; j++) want[j] = rank[j];
      fill(inA, sentA, n, S.slots);
      sentA = filled;
      for (let j = 0; j < foes; j++) want[j] = hit[j];
      fill(inF, sentF, foes, S.foeSlots);
      sentF = filled;
      return came;
    }
    function order() {
      q = 0;
      if (sorted) {
        for (let i2 = 0; i2 < qn; i2++) due[queue[i2]] = 1;
        return;
      }
      let n = 0, tied = false;
      for (let i2 = 0; i2 < sentA; i2++) {
        const x = inA[i2];
        if (x >= 0 && hp[x] > 0) queue[n++] = x;
      }
      for (let i2 = 0; i2 < sentF; i2++) {
        const x = inF[i2];
        if (x >= 0 && hp[x] > 0) queue[n++] = x;
      }
      qn = n;
      for (let i2 = 0; i2 < n; i2++) {
        const x = queue[i2];
        spe[x] = who[x].spe * (st[x] === PARA ? 0.25 : 1);
        due[x] = 1;
        for (let j = 0; j < i2 && !tied; j++) tied = spe[queue[j]] === spe[x];
      }
      if (!tied) {
        for (let i2 = 1; i2 < n; i2++) {
          const x = queue[i2], v = spe[x];
          let j = i2;
          while (j > 0 && spe[queue[j - 1]] < v) {
            queue[j] = queue[j - 1];
            j--;
          }
          queue[j] = x;
        }
        sorted = true;
        return;
      }
      const way = WAYS[Math.min(n, WAYS.length - 1)];
      const cmp = (x, y) => spe[y] - spe[x] || rnd() - 0.5;
      let i = 1;
      if (way === "run" && n > 1) {
        const desc = cmp(queue[1], queue[0]) < 0;
        let prev = queue[1];
        for (i = 2; i < n; i++) {
          const o = cmp(queue[i], prev);
          if (desc ? o >= 0 : o < 0) break;
          prev = queue[i];
        }
        if (desc) for (let x = 0, y = i - 1; x < y; x++, y--) {
          const tmp = queue[x];
          queue[x] = queue[y];
          queue[y] = tmp;
        }
      }
      for (; i < n; i++) {
        const x = queue[i];
        let lo = 0, hi = i;
        if (way === "linear") for (lo = i; lo > 0 && cmp(queue[lo - 1], x) > 0; ) lo--;
        else while (lo < hi) {
          const mid = lo + (hi - lo >> 1);
          if (cmp(x, queue[mid]) < 0) hi = mid;
          else lo = mid + 1;
        }
        for (let j = i; j > lo; j--) queue[j] = queue[j - 1];
        queue[lo] = x;
      }
      if (way === "linear") return;
      for (let j = 0; j < n; j++) {
        let same = 0;
        for (let k = 0; k < n; k++) if (spe[queue[k]] === spe[queue[j]]) same++;
        if (same > (way === "binary" ? 2 : 1)) {
          ties++;
          return;
        }
      }
    }
    function target(x) {
      let y = -1, top = -1;
      for (let i = 0; i < sentF; i++) {
        const z = inF[i];
        if (z < 0 || !(hp[z] > 0)) continue;
        const p = pair(x, z), b = at(p, x, z).best, m = p.a.moves[b];
        const v = Math.max(0, m.p) * (m.tl ? 1 : p.eff[b]) / Math.max(1, hp[z]) * (0.95 + rnd() * 0.1);
        if (y < 0 || v > top) {
          top = v;
          y = z;
        }
      }
      return y;
    }
    function act(x) {
      const f = who[x], boss = f.boss, s = st[x];
      let skip = false, done = 0;
      if ((s === SLEEP || s === FREEZE) && boss) {
        if (lost[x] < Math.min(LOCK_MAX, cap[x] || Infinity) && (s === SLEEP ? lost[x] < slept[x] : rnd() >= THAW)) {
          lost[x]++;
          skip = true;
        } else wake(x);
      } else if (s === SLEEP) {
        if (slept[x] > 0) {
          slept[x]--;
          skip = true;
        } else st[x] = 0;
      } else if (s === FREEZE) {
        if (rnd() >= THAW) skip = true;
        else st[x] = 0;
      } else if (s === PARA) {
        bit[x]++;
        skip = rnd() < FULL_PARA;
      }
      if (!skip && conf[x] && --conf[x] > 0 && rnd() < SELF_HIT) {
        calm = 0;
        hurt(x, f.self);
        down(x);
        skip = true;
      }
      if (!skip && x < nA) done = attack(x, target(x), 1);
      else if (!skip) {
        const n = mine();
        if (S.sweeps && n > 1) sweep(x, n);
        else attack(x, field[Math.floor(rnd() * n)], power);
      }
      if (!over && hp[x] > 0) {
        if (st[x] === PARA) {
          const n = cap[x] || PARA_TURNS;
          if (n && bit[x] >= n) {
            st[x] = 0;
            bit[x] = 0;
            cap[x] = 0;
            sorted = false;
          }
        } else if (st[x] === BURN || st[x] === POISON) {
          const big = x >= nA && (S.boss || boss);
          const turns = big ? BOSS_DOT : DOT_TURNS;
          const n = Math.max(1, Math.floor(full[x] / (big ? f.hurt : 8)));
          calm = 0;
          if (tally && x >= nA && burnt[x] >= 0 && burnt[x] < nA) tally[3 * burnt[x]] += n;
          hurt(x, n);
          down(x);
          bit[x]++;
          if (turns && bit[x] >= turns && hp[x] > 0) {
            st[x] = 0;
            bit[x] = 0;
          }
        }
      }
      if (x < nA && S.rages && !over && done) strikeBack();
    }
    function begin(stage, sky) {
      S = stage;
      const L = S.lift;
      let most = 0;
      power = S.power;
      back = S.back;
      if (L) {
        for (let i = 0; i < nA; i++) most += who[i].up;
        const up = L.aura ? Math.pow(most / nA, L.aura) : 1;
        const p = L.power * up * up || 1;
        most = Math.floor(L.hp * (L.wide * (L.health * up)));
        power = L.on * p;
        back = L.back * p;
      }
      if (W !== sky) {
        W = sky;
        pairs.fill(null);
        meets.fill(NaN);
      }
      const foes = S.foes;
      nF = nA + foes.length;
      for (let i = 0; i < foes.length; i++) {
        const x = nA + i;
        put(x, foes[i], most || foes[i].hp);
        hp[x] = full[x];
        st[x] = slept[x] = lost[x] = bit[x] = sure[x] = cap[x] = lock[x] = 0;
      }
      for (let i = 0; i < nF; i++) on[i] = due[i] = conf[i] = landedN[i] = 0;
      sentA = sentF = turn = calm = rage = over = 0;
      sendIn();
      order();
    }
    function play(max) {
      let steps = 0;
      while (!over && steps < max) {
        steps++;
        if (changed && sendIn()) continue;
        for (let acted = false; !acted && !over; ) {
          if (q >= qn) {
            turn++;
            for (let i = nA; i < nF; i++) if (lock[i] > 0) lock[i]--;
            if (++calm > STALL || turn > ROUNDS) {
              over = 3;
              break;
            }
            order();
          }
          const x = queue[q++];
          if (due[x] && hp[x] > 0 && on[x]) {
            due[x] = 0;
            act(x);
            acted = true;
          }
        }
      }
      return steps;
    }
    function share(from, to) {
      let left = 0, all = 0;
      for (let i = from; i < to; i++) {
        left += hp[i];
        all += full[i];
      }
      return left / (all || 1);
    }
    function heal() {
      for (let i = 0; i < nA; i++) {
        hp[i] = full[i];
        st[i] = slept[i] = lost[i] = bit[i] = conf[i] = cap[i] = 0;
      }
    }
    function runs(list, course, dice, n, out, o = 0, sumsOut = null) {
      rngMode = 0;
      tally = sumsOut || null;
      own = list;
      if (list.length !== nA) {
        nA = list.length;
        who.fill(null);
        pairs.fill(null);
        meets.fill(NaN);
      }
      for (let i = 0; i < nA; i++) allyOrd[i] = i;
      for (let r = 0; r < n; r++, o += 5) {
        s0 = dice[4 * r];
        s1 = dice[4 * r + 1];
        s2 = dice[4 * r + 2];
        s3 = dice[4 * r + 3];
        ties = 0;
        for (let i = 0; i < nA; i++) {
          put(i, list[i], list[i].hp);
          sure[i] = lock[i] = 0;
          xp[i] = list[i].xp || 0;
        }
        heal();
        let steps = 0, won = 1, far = 0;
        for (let si = 0; si < course.stages.length; si++) {
          const stage = course.stages[si];
          if (stage.heal) heal();
          for (let di = 0; di < stage.draws; di++) rnd();
          begin(stage, course.skies[stage.sky]);
          steps += stage.steps + play(2e4);
          if (over === 1 || over === 3 && !stage.hard && share(0, nA) > share(nA, nF) || over === 3 && stage.passes) continue;
          won = 0;
          far = Math.min(1, Math.max(0, (stage.at + (1 - share(nA, nF))) / course.nodes));
          break;
        }
        out[o] = won;
        out[o + 1] = won ? share(0, nA) : far;
        out[o + 2] = steps;
        out[o + 3] = ties;
        out[o + 4] = turn;
      }
      return out;
    }
    const candyStage = {
      at: 0,
      steps: 1,
      heal: false,
      draws: 0,
      foes: null,
      way: null,
      lift: null,
      sky: 0,
      hard: false,
      passes: false,
      power: TRAINER_DMG,
      back: TRAINER_DMG,
      slots: 1,
      foeSlots: 1,
      boss: false,
      rages: false,
      mid: false,
      sweeps: false
    };
    function candyRun(allyFighters, getFloorFn, diceOrSeed, stepMod, campMod, sky, maxFloors = 500) {
      if (diceOrSeed && diceOrSeed.length === 4) {
        rngMode = 0;
        s0 = diceOrSeed[0];
        s1 = diceOrSeed[1];
        s2 = diceOrSeed[2];
        s3 = diceOrSeed[3];
      } else {
        rngMode = 1;
        mState = (Number(diceOrSeed) || 1) >>> 0;
      }
      tally = null;
      own = allyFighters;
      const lenA = allyFighters.length;
      if (lenA !== nA) {
        nA = lenA;
        who.fill(null);
        pairs.fill(null);
        meets.fill(NaN);
      }
      for (let i = 0; i < nA; i++) {
        allyOrd[i] = i;
        put(i, allyFighters[i], allyFighters[i].hp);
        sure[i] = lock[i] = 0;
        xp[i] = 0;
      }
      heal();
      let floors = 0, steps = 0;
      for (let f = 1; f <= maxFloors && steps < 6e5; f++) {
        if (stepMod && f % stepMod === 0) {
          if (campMod && f % campMod === 0) heal();
          floors = f;
          steps++;
          continue;
        }
        const foes = getFloorFn(f);
        if (!foes || !foes.length) break;
        rnd();
        for (let i = 0; i < foes.length; i++) rnd();
        const sl = foes.length >= 2 && rnd() < DOUBLE_CHANCE ? 2 : 1;
        candyStage.foes = foes;
        candyStage.slots = sl;
        candyStage.foeSlots = sl;
        candyStage.power = TRAINER_DMG;
        candyStage.back = TRAINER_DMG;
        begin(candyStage, sky);
        steps += 1 + play(2e4);
        const winFloor = over === 1 || over === 3 && share(0, nA) > share(nA, nF);
        if (!winFloor) break;
        if (campMod && f % campMod === 0) heal();
        floors = f;
      }
      rngMode = 0;
      return { floors, steps };
    }
    return { runs, candyRun };
  }
  function compileFighter(T, m, foes = [], zone = null, zoneCtx = null) {
    const G = T.Game, C = T.CONFIG, ST = T.STATUS, MV = T.MOVES, types = Object.keys(T.TYPE_CHART);
    const dex = G.DEX[m.id];
    if (!dex) return null;
    const run = () => {
      const own = dex.types || [];
      const s = G.statsOf(m);
      const lv = G.lvl(m);
      const maxHp = G.maxHp(m);
      const DITTO = 132;
      const code = (x) => {
        const i = BT_STATUS.indexOf(x);
        if (i < 1) throw new Error("status " + x);
        return i;
      };
      const mkMove = (key, onM, tl) => {
        const mv = MV[key], hits = tl ? null : C.MULTI_HIT[key], fx = tl ? null : ST.MOVES[key];
        const p = G.movePower(key, onM);
        return {
          t: types.indexOf(mv.type),
          ph: mv.cat === "phys",
          p,
          acc: G.moveAcc(key, onM),
          st: own.indexOf(mv.type) >= 0 ? 1.5 : 1,
          lo: G.minPower(key),
          hp: hits == null ? p : mv.power || 0,
          n: hits == null ? 0 : hits === "2-5" ? -1 : Array.isArray(hits) ? hits.length : hits,
          ps: Array.isArray(hits) ? hits.slice() : null,
          dr: C.DRAIN[key] || 0,
          fs: fx ? code(fx[0]) : 0,
          fc: fx ? Math.min(fx[1], ST.capOf(key)) : 0,
          fire: mv.type === "fire",
          tl: !!tl
        };
      };
      const moves = [], ail = [], known = /* @__PURE__ */ Object.create(null);
      const add = (x) => {
        moves.push(x);
        return moves.length - 1;
      };
      const extra = (key) => key && MV[key] ? add(mkMove(key, m, false)) : -1;
      const learnList = G.learnOf(m) || [];
      for (let i = 0; i < learnList.length; i++) {
        const atLv = learnList[i][0], key = learnList[i][1];
        if (atLv > lv || !MV[key]) continue;
        if (C.MOVE_BLACKLIST.indexOf(key) < 0 && G.movePower(key, m) > 0 && !known[key]) {
          known[key] = 1;
          add(mkMove(key, m, false));
        }
        if (!(G.movePower(key) > 0) && ST.MOVES[key]) {
          ail.unshift({
            t: types.indexOf(MV[key].type),
            s: code(ST.MOVES[key][0]),
            c: Math.min(MV[key].acc || ST.MOVES[key][1], ST.capOf(key))
          });
        }
      }
      const n = moves.length;
      const struggle = add(mkMove("struggle", void 0, true));
      const last = n ? null : G.bestMoveAgainst(m, []);
      const none = last ? add(Object.assign(mkMove(last.key, m, false), { p: last.power, acc: last.acc })) : struggle;
      const burst = extra(zone && zone.burst);
      const counter = extra(zone && zone.counter);
      let asMap = null;
      if (m.id === DITTO && Array.isArray(foes) && foes.length) {
        asMap = {};
        for (let i = 0; i < foes.length; i++) {
          if (foes[i] !== DITTO) asMap[foes[i]] = compileFighter(T, Object.assign({}, m, { id: foes[i] }), [], null, null);
        }
      }
      return {
        id: m.id,
        lv,
        hp: maxHp,
        atk: s.atk,
        def: s.def,
        spa: s.spa,
        spd: s.spd,
        spe: s.spe,
        t: own.map((x) => types.indexOf(x)),
        moves,
        n,
        struggle,
        none,
        burst,
        counter,
        ail,
        no: BT_STATUS.map((x, i) => i > 0 && i < 6 && !ST.canGet({ id: m.id }, x)),
        self: Math.max(1, Math.floor((2 * lv / 5 + 2) * 40 * s.atk / s.def / 50 + 2)),
        boss: m.rageMax != null,
        er: m.elite ? C.ELITE.RESIST[m.elite] != null ? C.ELITE.RESIST[m.elite] : 1 : 1,
        hurt: m.elite ? C.ELITE.HURT[m.elite] != null ? C.ELITE.HURT[m.elite] : C.BOSS_STATUS.HURT : C.BOSS_STATUS.HURT,
        as: asMap,
        cp: -1,
        up: m.shiny ? 1 : Math.max(1, Math.min(lv, C.MAX_LEVEL) / C.MAX_LEVEL * Math.pow(C.UNDERGROUND.RANK_STAT, G.rankOf(m))),
        xp: 0,
        need: 0,
        next: null,
        buddy: false
      };
    };
    return zoneCtx ? withZoneContext(T, zoneCtx, run) : run();
  }
  function fastTasteKey(t) {
    if (!t) return "";
    const up = t.up;
    if (!up) return `${t.h || ""}:${t.n || 0}`;
    return `${t.h || ""}:${t.n || 0}:${up.atk || 0},${up.def || 0},${up.spa || 0},${up.spd || 0},${up.spe || 0}`;
  }
  function mergeEvalParts(p1, p2) {
    const wins = p1.wins + p2.wins;
    const attempts = p1.attempts + p2.attempts;
    const losses = attempts - wins;
    return {
      wins,
      attempts,
      winRate: wins / attempts,
      avgHpLeft: wins ? (p1.avgHpLeft * p1.wins + p2.avgHpLeft * p2.wins) / wins : 0,
      avgFar: losses ? (p1.avgFar * (p1.attempts - p1.wins) + p2.avgFar * (p2.attempts - p2.wins)) / losses : 1,
      avgSteps: (p1.avgSteps * p1.attempts + p2.avgSteps * p2.attempts) / attempts,
      tally: null,
      fighters: p1.fighters
    };
  }
  function makeDicePool(G, keyPrefix, offset, count) {
    const d = new Int32Array(count * 4);
    for (let r = 0; r < count; r++) {
      const k = `${keyPrefix}|${offset + r}`;
      for (let i = 0; i < 4; i++) d[r * 4 + i] = Math.floor(G.fixedRoll("away", k, i) * 4294967296) | 0;
    }
    return d;
  }
  function createArenaContext(T) {
    const K = buildCoreConstants(T, T.Game && T.Game.S, null);
    return {
      T,
      G: T.Game,
      A: T.Adventure,
      C: T.CONFIG,
      LZ: T.LegendZones,
      K,
      core: createBattleCore(K),
      fighterCache: /* @__PURE__ */ new Map()
    };
  }
  function buildZoneArena(ctx, zoneId, foeId, tier) {
    const { T, G, C, LZ, core, fighterCache } = ctx;
    const z = LZ && typeof LZ.get === "function" ? LZ.get(zoneId) : null;
    if (!z || z.mch || tier <= 0) return null;
    const isCapture = tier === 7;
    const chromaStage = tier === 6 ? 2 : 0;
    const fightTier = tier === 6 ? 5 : isCapture ? 1 : tier;
    const levelCap = Number(z.level || C.MAX_LEVEL || 100);
    const zoneMode = isCapture ? "mcap" : chromaStage ? "chroma" : "elite";
    const zoneCtx = {
      zone: { id: z.id, foe: foeId, level: levelCap, elite: fightTier, chroma: chromaStage || 0, ...isCapture ? { mcap: true } : {} },
      event: null,
      league: null
    };
    const LEG = C.LEGEND_ZONE || {};
    const slots = Number(C.TEAM_SIZE) || 6;
    const plain = C.ENEMY_DAMAGE && C.ENEMY_DAMAGE.static != null ? C.ENEMY_DAMAGE.static : 1;
    const kn = typeof LZ.eliteKnobs === "function" ? LZ.eliteKnobs(z.id, foeId, fightTier, !!chromaStage) || {} : {};
    const hpPower = Number(kn.hp != null ? kn.hp : LEG.HP != null ? LEG.HP : 1);
    const power = Number(kn.power != null ? kn.power : LEG.POWER != null ? LEG.POWER : 1);
    const hpScale = (1 + (Number(C.ENEMY_HP_PER_ALLY) || 0) * (slots - 1)) * hpPower;
    const chromaStat = chromaStage && C.ELITE?.CHROMA?.STAT ? C.ELITE.CHROMA.STAT * 100 : null;
    const foeM = {
      uid: `ef_${foeId}_${fightTier}_${chromaStage}`,
      id: foeId,
      level: levelCap,
      xp: 0,
      shiny: !!chromaStage,
      foe: true,
      rank: fightTier,
      elite: fightTier,
      ...chromaStat != null ? { sb: chromaStat } : {},
      hpMult: hpScale,
      rage: 0,
      rageMax: LEG.RAGE || 100,
      hp: 1
    };
    const lift = null;
    const foeF = compileFighter(T, foeM, [], z, zoneCtx);
    if (!foeF) return null;
    const types = Object.keys(T.TYPE_CHART);
    const WX = T.WEATHER;
    const bossNode = {
      name: z.zone,
      bg: z.bg,
      fallback: z.fallback,
      scene: z.scene,
      sky: z.sky,
      habitat: z.habitat
    };
    if ("weather" in z) bossNode.weather = z.weather;
    if (z.weatherDamage) bossNode.weatherDamage = z.weatherDamage;
    const sky = withZoneContext(
      T,
      zoneCtx,
      () => types.map((tp) => WX && typeof WX.damageMult === "function" ? WX.damageMult(bossNode, tp) : 1)
    );
    const course = {
      stages: [{
        at: 0,
        steps: 1,
        heal: false,
        draws: 1,
        foes: [foeF],
        way: null,
        lift,
        sky: 0,
        hard: !isCapture,
        passes: false,
        power: plain * power,
        back: plain * power,
        slots,
        foeSlots: 1,
        boss: false,
        rages: true,
        mid: !z.counter,
        sweeps: false
      }],
      skies: [sky],
      nodes: 1
    };
    const dittoCache = /* @__PURE__ */ new Map();
    const diceCache = /* @__PURE__ */ new Map();
    const foeIds = [foeF.id];
    const ctxKey = `ft:${fightTier}|zm:${zoneMode}|lc:${levelCap}`;
    function getDice(seedBase, offset, runs) {
      const dk = `${seedBase}|${offset}|${runs}`;
      let d = diceCache.get(dk);
      if (!d) {
        d = makeDicePool(G, `pd3|${zoneId}|${foeId}|${tier}|${seedBase}`, offset, runs);
        diceCache.set(dk, d);
      }
      return d;
    }
    function fighterOf(mon) {
      if (!mon || !mon.id) return null;
      const isDitto = mon.id === 132;
      const cache = isDitto ? dittoCache : fighterCache;
      const key = [
        ctxKey,
        mon.uid || "",
        mon.id,
        mon.level || 1,
        mon.rank || 0,
        mon.shiny ? 1 : 0,
        mon.sb != null ? mon.sb : "",
        mon.statMult || 1,
        mon.lent ? 1 : 0,
        fastTasteKey(mon.taste),
        Array.isArray(mon.ban) && mon.ban.length ? mon.ban.join(",") : ""
      ].join("|");
      const hit = cache.get(key);
      if (hit !== void 0) return hit;
      const cp = Object.assign({}, mon);
      delete cp.hp;
      delete cp.status;
      let f = null;
      try {
        f = compileFighter(T, cp, isDitto ? foeIds : [], null, zoneCtx);
      } catch {
        f = null;
      }
      cache.set(key, f);
      return f;
    }
    function evaluate(teamMons, runs = 48, seedBase = "v3", offset = 0, wantTally = false) {
      const fighters = [];
      for (let i = 0; i < teamMons.length; i++) {
        const f = fighterOf(teamMons[i]);
        if (f) fighters.push(f);
      }
      if (!fighters.length) return { wins: 0, attempts: runs, winRate: 0, avgHpLeft: 0, avgFar: 0, avgSteps: 0, tally: null };
      const dice = getDice(seedBase, offset, runs);
      const out = new Float64Array(runs * 5);
      const sums = wantTally ? new Float64Array(fighters.length * 3) : null;
      core.runs(fighters, course, dice, runs, out, 0, sums);
      let wins = 0, hpSum = 0, farSum = 0, stepSum = 0;
      for (let r = 0; r < runs; r++) {
        const o = r * 5;
        const w = out[o];
        wins += w;
        if (w) hpSum += out[o + 1];
        else farSum += out[o + 1];
        stepSum += out[o + 2];
      }
      return {
        wins,
        attempts: runs,
        winRate: wins / runs,
        avgHpLeft: wins ? hpSum / wins : 0,
        avgFar: runs - wins ? farSum / (runs - wins) : 1,
        avgSteps: stepSum / runs,
        tally: sums,
        fighters
      };
    }
    function evaluateAdaptive(teamMons, {
      minRuns = 12,
      maxRuns = 48,
      seedBase = "v3",
      wantTally = false,
      beatWinRate = -1,
      beatFar = -1
    } = {}) {
      if (wantTally || maxRuns <= minRuns) return evaluate(teamMons, maxRuns, seedBase, 0, wantTally);
      let p1;
      if (beatWinRate >= 0 && minRuns >= 10 && maxRuns >= 16) {
        const p0 = evaluate(teamMons, 6, seedBase, 0, false);
        if (beatWinRate >= 0.8 && p0.wins <= 3) return p0;
        if (beatWinRate >= 0.5 && p0.wins === 0) return p0;
        if (p0.wins === 0 && p0.avgFar <= 0.62 && (beatWinRate > 0 || beatFar >= 0 && p0.avgFar < beatFar - 0.1)) return p0;
        if (beatWinRate === 0 && p0.wins === 0 && beatFar >= 0 && p0.avgFar < beatFar - 0.14) return p0;
        const p0b = evaluate(teamMons, minRuns - 6, seedBase, 6, false);
        p1 = mergeEvalParts(p0, p0b);
      } else {
        p1 = evaluate(teamMons, minRuns, seedBase, 0, false);
      }
      if (p1.wins === minRuns && p1.avgHpLeft >= 0.25) return p1;
      if (p1.wins === 0 && p1.avgFar <= 0.68) return p1;
      const rem = maxRuns - minRuns;
      if (beatWinRate >= 0) {
        const optimisticMax = (p1.wins + rem * 0.92) / maxRuns;
        if (beatWinRate > 0.05 && optimisticMax < beatWinRate - 0.01) return p1;
        if (beatWinRate >= 0.25 && p1.winRate < beatWinRate - 0.22) return p1;
        if (beatWinRate === 0 && p1.wins === 0 && beatFar >= 0 && p1.avgFar < beatFar - 0.04) return p1;
      }
      const p2 = evaluate(teamMons, rem, seedBase, minRuns, false);
      return mergeEvalParts(p1, p2);
    }
    return {
      z,
      zoneId,
      foeId,
      tier,
      fightTier,
      chromaStage,
      isCapture,
      foeF,
      sky,
      course,
      fighterOf,
      evaluate,
      evaluateAdaptive
    };
  }
  function buildLeagueArena(ctx, reg, tier) {
    const { T, G, C, LZ, core, fighterCache } = ctx;
    const ST = T.STORY;
    if (!G || !ST || !C || !tier || tier <= 0) return null;
    let chs = [];
    try {
      if (typeof ST.leagueOf === "function") {
        for (let i = 0; i < (ST.CHAPTERS || []).length; i++) {
          if ((ST.CHAPTERS[i]?.reg || "kanto") === reg && ST.leagueOf(i)) {
            chs = ST.leagueOf(i).slice();
            break;
          }
        }
      }
    } catch {
    }
    if (!chs.length && Array.isArray(ST.CHAPTERS)) {
      for (let i = 0; i < ST.CHAPTERS.length; i++) {
        const c = ST.CHAPTERS[i];
        if (!c || (c.reg || "kanto") !== reg) continue;
        const hasLeagueGym = (c.steps || []).some((s) => s && s.kind === "gym" && (s.champion || /Salle|Conseil|Maître|天王|冠军/i.test(s.name || "")));
        if (hasLeagueGym) chs.push(i);
      }
    }
    if (!chs.length) return null;
    const lgCfg = C.ELITE?.LEAGUE || {};
    const powerMult = lgCfg.POWER && lgCfg.POWER[tier] != null ? Number(lgCfg.POWER[tier]) : 1;
    const gymDmg = C.GYM_DAMAGE != null ? Number(C.GYM_DAMAGE) : 1.3;
    const gymHpMult = C.GYM_HP_MULT != null ? Number(C.GYM_HP_MULT) : 1.3;
    const gymTeamExp = C.GYM_TEAM_EXP != null ? Number(C.GYM_TEAM_EXP) : 0.7;
    const teamSize = Number(C.TEAM_SIZE) || 6;
    const maxLv = Number(C.MAX_LEVEL) || 100;
    const types = Object.keys(T.TYPE_CHART || {});
    const WX = T.WEATHER;
    const zoneCtx = {
      zone: null,
      event: null,
      league: { reg, tier }
    };
    const stages = [];
    const skies = [];
    const allFoeIds = [];
    const aceIds = [];
    for (let idx = 0; idx < chs.length; idx++) {
      const ch = chs[idx];
      const steps = ST.CHAPTERS?.[ch]?.steps || [];
      const hasHeal = steps.some((s) => s && s.kind === "heal");
      const gym = steps.find((s) => s && s.kind === "gym");
      if (!gym || !Array.isArray(gym.team) || !gym.team.length) continue;
      const gymEffPower = (Number(gym.power) || 1) * powerMult;
      const validEntries = gym.team.filter((entry) => {
        const fid = Number(Array.isArray(entry) ? entry[0] : entry);
        return fid && G.DEX[fid];
      });
      const enemyCount = Math.max(1, validEntries.length);
      const foeHpMult = gymHpMult * gymEffPower * Math.pow(Math.max(1, teamSize / enemyCount), gymTeamExp);
      const foes = [];
      let stageAceId = 0;
      for (let fi = 0; fi < validEntries.length; fi++) {
        const entry = validEntries[fi];
        const fid = Number(Array.isArray(entry) ? entry[0] : entry);
        stageAceId = fid;
        allFoeIds.push(fid);
        const fm = {
          uid: `lg_${reg}_${tier}_${idx}_${fi}_${fid}`,
          id: fid,
          level: maxLv,
          xp: 0,
          foe: true,
          rank: tier,
          elite: tier,
          hpMult: foeHpMult,
          hp: 1
        };
        const f = compileFighter(T, fm, [], null, zoneCtx);
        if (f) foes.push(f);
      }
      if (!foes.length) continue;
      if (stageAceId) aceIds.push({ id: stageAceId, champion: !!gym.champion, leader: gym.leader || "" });
      const node = { name: gym.name, bg: gym.bg, fallback: gym.fallback, scene: gym.scene, ch };
      const sky = withZoneContext(
        T,
        zoneCtx,
        () => types.map((tp) => WX && typeof WX.damageMult === "function" ? WX.damageMult(node, tp) : 1)
      );
      const skyIdx = skies.length;
      skies.push(sky);
      const pwr = gymDmg * gymEffPower;
      const stageSlots = gym.double ? 2 : 1;
      stages.push({
        at: stages.length,
        steps: 1,
        heal: hasHeal || idx === 0,
        draws: 1,
        foes,
        way: null,
        lift: null,
        sky: skyIdx,
        hard: true,
        passes: false,
        power: pwr,
        back: pwr,
        slots: stageSlots,
        foeSlots: stageSlots,
        boss: false,
        rages: false,
        mid: false,
        sweeps: false
      });
    }
    if (!stages.length) return null;
    const course = { stages, skies, nodes: stages.length };
    const dittoCache = /* @__PURE__ */ new Map();
    const diceCache = /* @__PURE__ */ new Map();
    const ctxKey = `lg:${reg}|t:${tier}|lc:${maxLv}`;
    function getDice(seedBase, offset, runs) {
      const dk = `${seedBase}|${offset}|${runs}`;
      let d = diceCache.get(dk);
      if (!d) {
        d = makeDicePool(G, `pd3_lg|${reg}|${tier}|${seedBase}`, offset, runs);
        diceCache.set(dk, d);
      }
      return d;
    }
    function fighterOf(mon) {
      if (!mon || !mon.id) return null;
      const isDitto = mon.id === 132;
      const cache = isDitto ? dittoCache : fighterCache;
      const key = [
        ctxKey,
        mon.uid || "",
        mon.id,
        mon.level || 1,
        mon.rank || 0,
        mon.shiny ? 1 : 0,
        mon.sb != null ? mon.sb : "",
        mon.statMult || 1,
        mon.lent ? 1 : 0,
        fastTasteKey(mon.taste),
        Array.isArray(mon.ban) && mon.ban.length ? mon.ban.join(",") : ""
      ].join("|");
      const hit = cache.get(key);
      if (hit !== void 0) return hit;
      const cp = Object.assign({}, mon);
      delete cp.hp;
      delete cp.status;
      let f = null;
      try {
        f = compileFighter(T, cp, isDitto ? allFoeIds : [], null, zoneCtx);
      } catch {
        f = null;
      }
      cache.set(key, f);
      return f;
    }
    function evaluate(teamMons, runs = 36, seedBase = "lg", offset = 0) {
      const fighters = [];
      for (let i = 0; i < teamMons.length; i++) {
        const f = fighterOf(teamMons[i]);
        if (f) fighters.push(f);
      }
      if (!fighters.length) return { wins: 0, attempts: runs, winRate: 0, avgHpLeft: 0, avgFar: 0, avgSteps: 0 };
      const dice = getDice(seedBase, offset, runs);
      const out = new Float64Array(runs * 5);
      core.runs(fighters, course, dice, runs, out, 0, null);
      let wins = 0, hpSum = 0, farSum = 0, stepSum = 0;
      for (let r = 0; r < runs; r++) {
        const o = r * 5;
        const w = out[o];
        wins += w;
        if (w) hpSum += out[o + 1];
        else farSum += out[o + 1];
        stepSum += out[o + 2];
      }
      return {
        wins,
        attempts: runs,
        winRate: wins / runs,
        avgHpLeft: wins ? hpSum / wins : 0,
        avgFar: runs - wins ? farSum / (runs - wins) : 1,
        avgSteps: stepSum / runs,
        fighters
      };
    }
    function evaluateAdaptive(teamMons, { minRuns = 10, maxRuns = 36, seedBase = "lg", beatWinRate = -1, beatFar = -1 } = {}) {
      if (maxRuns <= minRuns) return evaluate(teamMons, maxRuns, seedBase, 0);
      let p1;
      if (beatWinRate >= 0 && minRuns >= 10 && maxRuns >= 16) {
        const p0 = evaluate(teamMons, 6, seedBase, 0);
        if (beatWinRate >= 0.8 && p0.wins <= 3) return p0;
        if (beatWinRate >= 0.5 && p0.wins === 0) return p0;
        if (p0.wins === 0 && p0.avgFar <= 0.6 && (beatWinRate > 0 || beatFar >= 0 && p0.avgFar < beatFar - 0.1)) return p0;
        const p0b = evaluate(teamMons, minRuns - 6, seedBase, 6);
        p1 = mergeEvalParts(p0, p0b);
      } else {
        p1 = evaluate(teamMons, minRuns, seedBase, 0);
      }
      if (p1.wins === minRuns && p1.avgHpLeft >= 0.25) return p1;
      if (p1.wins === 0 && p1.avgFar <= 0.65) return p1;
      const rem = maxRuns - minRuns;
      if (beatWinRate >= 0) {
        const optimisticMax = (p1.wins + rem * 0.92) / maxRuns;
        if (beatWinRate > 0.05 && optimisticMax < beatWinRate - 0.01) return p1;
        if (beatWinRate >= 0.25 && p1.winRate < beatWinRate - 0.22) return p1;
        if (beatWinRate === 0 && p1.wins === 0 && beatFar >= 0 && p1.avgFar < beatFar - 0.04) return p1;
      }
      const p2 = evaluate(teamMons, rem, seedBase, minRuns);
      return mergeEvalParts(p1, p2);
    }
    const sampleFoes = stages.flatMap((st) => st.foes);
    return {
      reg,
      tier,
      stages,
      skies,
      course,
      sampleFoes,
      aceIds,
      fighterOf,
      evaluate,
      evaluateAdaptive
    };
  }

  // src/engine/team-search.js
  var CORE_LEGEND_IDS = /* @__PURE__ */ new Set([
    150,
    249,
    250,
    382,
    383,
    384,
    483,
    484,
    487,
    48701,
    643,
    644,
    646,
    64601,
    64602,
    716,
    717,
    718,
    719,
    71501,
    71502,
    73821,
    73831,
    73841,
    77191
  ]);
  function isMega(T, m) {
    return !!(T.FORMS?.isMega?.(m.id) || T.Game.DEX[m.id]?.mega);
  }
  function isLegend(T, m) {
    return !!(T.Game.isLegend && T.Game.isLegend(m.id));
  }
  function beingKeyOf2(T, m) {
    try {
      if (T.Game?.beingOf) return String(T.Game.beingOf(m));
    } catch {
    }
    try {
      if (T.FORMS?.baseOf) return String(T.FORMS.baseOf(m.id) || m.id);
    } catch {
    }
    return String(m.id);
  }
  function isValidEventTeam(T, list, {
    maxLen = 6,
    maxLegend = 1,
    maxMega = 1,
    maxLent = 1,
    uniqueSpecies = true,
    uniqueBySpecies = false
  } = {}) {
    if (!list || !list.length || list.length > maxLen) return false;
    let leg = 0, meg = 0, lent = 0;
    const uids = /* @__PURE__ */ new Set();
    const keys = /* @__PURE__ */ new Set();
    for (let i = 0; i < list.length; i++) {
      const m = list[i];
      if (!m || uids.has(m.uid)) return false;
      uids.add(m.uid);
      if (uniqueSpecies) {
        const k = uniqueBySpecies ? speciesKeyOf(T, m) : beingKeyOf2(T, m);
        if (keys.has(k)) return false;
        keys.add(k);
      }
      if (isLegend(T, m)) leg++;
      if (isMega(T, m)) meg++;
      if (m.lent) lent++;
      for (let j = i + 1; j < list.length; j++) {
        if (isMonPairConflict(T, m, list[j], { uniqueBySpecies })) return false;
      }
    }
    return leg <= maxLegend && meg <= maxMega && lent <= maxLent;
  }
  function buildSeedTeam(T, scoredPool, opts = {}) {
    const { maxLen = 6, maxLegend = 1, maxMega = 1, maxLent = 1, uniqueSpecies = true, uniqueBySpecies = false } = opts;
    const team = [];
    let leg = 0, meg = 0, lent = 0;
    const keys = /* @__PURE__ */ new Set();
    for (const item of scoredPool) {
      if (team.length >= maxLen) break;
      const m = item?.mon || item;
      if (!m || !m.uid) continue;
      const lg = isLegend(T, m) ? 1 : 0;
      const mg = isMega(T, m) ? 1 : 0;
      const lt = m.lent ? 1 : 0;
      if (leg + lg > maxLegend || meg + mg > maxMega || lent + lt > maxLent) continue;
      const k = uniqueBySpecies ? speciesKeyOf(T, m) : beingKeyOf2(T, m);
      if (uniqueSpecies && keys.has(k)) continue;
      if (team.some((e) => isMonPairConflict(T, e, m, { uniqueBySpecies }))) continue;
      team.push(m);
      if (uniqueSpecies) keys.add(k);
      leg += lg;
      meg += mg;
      lent += lt;
    }
    return team;
  }
  function preScoreMonMetrics(T, m, fighterFn, foes, sky) {
    const f = fighterFn(m);
    if (!f || !foes.length) return { score: -1, tankScore: -1, ailScore: 0 };
    const chart = T.TYPE_CHART || {};
    const types = Object.keys(chart);
    const A = T.Adventure;
    let totalBal = 0;
    let totalTank = 0;
    let totalAil = 0;
    for (const foe of foes) {
      let bestOff = 0;
      let secAil = 0;
      for (let i = 0; i < f.n; i++) {
        const mv = f.moves[i];
        let eff = 1;
        for (const dt of foe.t) eff *= chart[types[mv.t]]?.[types[dt]] ?? 1;
        eff = Math.min(T.CONFIG.TYPE_EFF_MAX || 4, Math.max(T.CONFIG.TYPE_EFF_MIN || 0.25, eff));
        const stat = mv.ph ? f.atk : f.spa;
        const foeDef = mv.ph ? foe.def : foe.spd;
        const score = mv.p * (mv.acc / 100) * mv.st * (sky ? sky[mv.t] ?? 1 : 1) * eff * (stat / Math.max(1, foeDef));
        if (score > bestOff) bestOff = score;
        if (mv.fs > 0 && mv.fc > 0 && !foe.no?.[mv.fs] && eff > 0) {
          secAil = Math.max(secAil, mv.fc * (mv.acc / 100) * 0.6);
        }
      }
      let worstIn = 1;
      for (let i = 0; i < foe.n; i++) {
        const mv = foe.moves[i];
        let eff = 1;
        for (const at of f.t) eff *= chart[types[mv.t]]?.[types[at]] ?? 1;
        const v = mv.p * mv.st * (sky ? sky[mv.t] ?? 1 : 1) * eff / Math.max(1, mv.ph ? f.def : f.spd);
        if (v > worstIn) worstIn = v;
      }
      const bulk = f.hp / Math.max(1, worstIn);
      let pureAil = 0;
      if (f.ail && f.ail.length) {
        for (const a of f.ail) {
          if (a && a.s > 0 && !foe.no?.[a.s]) {
            pureAil = Math.max(pureAil, (a.c || 75) / 100);
          }
        }
      }
      const effAil = Math.max(pureAil, secAil);
      totalBal += bestOff * Math.pow(Math.max(1, bulk), 0.52) * (1 + effAil * 0.28);
      totalTank += bestOff * Math.pow(Math.max(1, bulk), 0.78) * (1 + effAil * 0.45);
      if (effAil > 0.15) totalAil += effAil * Math.pow(Math.max(1, bulk), 0.65) * Math.max(1, f.spe * 0.01);
    }
    return {
      score: totalBal / foes.length,
      tankScore: totalTank / foes.length,
      ailScore: totalAil / foes.length
    };
  }
  function pruneBattlePool(T, rawList, { maxOverall = 68, perType = 6, maxLegend = 24, maxMega = 20, maxStatus = 16 } = {}) {
    if (!Array.isArray(rawList) || rawList.length <= 160) return rawList || [];
    const G = T.Game;
    const ST_MOVES = T.STATUS?.MOVES || {};
    const powerOf = (m) => {
      const d = G.DEX?.[m.id];
      const st = d?.stats;
      const bst = st ? (st.hp || 0) + (st.atk || 0) + (st.def || 0) + (st.spa || 0) + (st.spd || 0) + (st.spe || 0) : 300;
      const lv = Math.max(1, Number(m.level) || 1);
      const rk = G.rankOf ? Number(G.rankOf(m)) || 0 : Number(m.rank) || 0;
      const tasteBonus = m.taste?.n ? 1 + Math.min(0.18, Number(m.taste.n) * 8e-3) : 1;
      return bst * (lv / 100) * Math.pow(1.16, rk) * (m.shiny ? 1.15 : 1) * tasteBonus;
    };
    const hasPureStatus = (m) => {
      try {
        const lv = Number(m.level) || 1;
        const learn = G.learnOf?.(m) || [];
        for (let i = 0; i < learn.length; i++) {
          if (learn[i][0] <= lv && ST_MOVES[learn[i][1]]) return true;
        }
      } catch {
      }
      return false;
    };
    const bestBySp = /* @__PURE__ */ new Map();
    for (const m of rawList) {
      if (!m || !m.id) continue;
      const sp = speciesKeyOf(T, m);
      const banKey = Array.isArray(m.ban) && m.ban.length ? m.ban.slice().sort().join(",") : "";
      const k = `${sp}|${banKey}`;
      const p = powerOf(m);
      const cur = bestBySp.get(k);
      if (!cur || p > cur.p) bestBySp.set(k, { m, p });
    }
    const deduped = Array.from(bestBySp.values()).sort((a, b) => b.p - a.p);
    if (deduped.length <= 160) return deduped.map((x) => x.m);
    const picked = [];
    const seenUid = /* @__PURE__ */ new Set();
    const add = (m) => {
      if (!m || seenUid.has(m.uid)) return;
      seenUid.add(m.uid);
      picked.push(m);
    };
    let legN = 0, megN = 0, regN = 0, statusN = 0;
    const typeCount = /* @__PURE__ */ Object.create(null);
    for (const it of deduped) {
      const m = it.m;
      const mg = isMega(T, m);
      const lg = !mg && isLegend(T, m);
      if (mg) {
        if (megN < maxMega) {
          add(m);
          megN++;
        }
        continue;
      }
      if (lg) {
        if (legN < maxLegend) {
          add(m);
          legN++;
        }
        continue;
      }
      if (regN < maxOverall) {
        add(m);
        regN++;
        for (const tp of G.DEX?.[m.id]?.types || []) typeCount[tp] = (typeCount[tp] || 0) + 1;
        continue;
      }
      const tps = G.DEX?.[m.id]?.types || [];
      let needType = false;
      for (const tp of tps) {
        if ((typeCount[tp] || 0) < perType) {
          needType = true;
          break;
        }
      }
      if (needType) {
        add(m);
        for (const tp of tps) typeCount[tp] = (typeCount[tp] || 0) + 1;
        continue;
      }
      if (statusN < maxStatus && hasPureStatus(m)) {
        add(m);
        statusN++;
      }
    }
    return picked;
  }
  function preScoreMonAgainstFoes(T, m, fighterFn, foes, sky) {
    return preScoreMonMetrics(T, m, fighterFn, foes, sky).score;
  }
  function buildSlotBuckets(T, scored, { quick = false, includeLend = true, uniqueBySpecies = true } = {}) {
    const dedupBucket = (list, lim) => {
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      const seenKey = /* @__PURE__ */ new Set();
      for (const it of list) {
        if (out.length >= lim) break;
        const m = it.mon;
        if (!m || seen.has(m.uid)) continue;
        const sk = uniqueBySpecies ? speciesKeyOf(T, m) : beingKeyOf2(T, m);
        if (seenKey.has(sk)) continue;
        seen.add(m.uid);
        seenKey.add(sk);
        out.push(m);
      }
      return out;
    };
    const legends = dedupBucket(scored.filter((x) => !x.mon.lent && isLegend(T, x.mon) && !isMega(T, x.mon)), quick ? 6 : 8);
    const megas = dedupBucket(scored.filter((x) => !x.mon.lent && isMega(T, x.mon)), quick ? 6 : 8);
    const regulars = dedupBucket(scored.filter((x) => !x.mon.lent && !isLegend(T, x.mon) && !isMega(T, x.mon)), quick ? 18 : 26);
    const lends = includeLend ? dedupBucket(scored.filter((x) => !!x.mon.lent), quick ? 6 : 8) : [];
    const ailmenters = dedupBucket(
      scored.filter((x) => (x.ailScore || 0) > 0 && !x.mon.lent && !isLegend(T, x.mon) && !isMega(T, x.mon)).sort((a, b) => (b.ailScore || 0) - (a.ailScore || 0)),
      6
    );
    return { legends, megas, regulars, lends, ailmenters };
  }
  function candidatesForSlot(T, team, slotIdx, buckets) {
    const cur = team[slotIdx];
    const curIsLeg = cur && isLegend(T, cur) && !isMega(T, cur);
    const curIsMega = cur && isMega(T, cur);
    const curIsLend = cur && !!cur.lent;
    const order = curIsLeg ? [buckets.legends, buckets.regulars, buckets.ailmenters, buckets.megas, buckets.lends] : curIsMega ? [buckets.megas, buckets.regulars, buckets.ailmenters, buckets.legends, buckets.lends] : curIsLend ? [buckets.lends, buckets.regulars, buckets.ailmenters, buckets.legends, buckets.megas] : [buckets.regulars, buckets.ailmenters, buckets.lends, buckets.megas, buckets.legends];
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const arr of order) {
      for (const m of arr) {
        if (!m || seen.has(m.uid)) continue;
        seen.add(m.uid);
        out.push(m);
      }
    }
    return out;
  }
  async function huntRaidTeam(ctx, zoneId, foeId, tier, {
    includeLend = true,
    poolOverride = null,
    ownedPool = null,
    lendPool = null,
    quick = false,
    wantTally = false,
    finalRuns = 48,
    budget = null
  } = {}) {
    const { T, G } = ctx;
    const arena = buildZoneArena(ctx, zoneId, foeId, tier);
    if (!arena) return null;
    const reg = arena.z?.region || null;
    const canInZone = (m) => {
      if (!m || !m.id) return false;
      try {
        if (typeof G.can === "function" && G.can(m, "zone", zoneId)) return false;
      } catch {
      }
      return true;
    };
    let pool;
    if (poolOverride) {
      pool = poolOverride.filter(canInZone);
    } else {
      const rawOwned = Array.isArray(ownedPool) ? ownedPool : getBattleAvailableMons(T, { mode: "battle" }).filter((m) => m && m.id && !m.lent);
      const zoneOwned = rawOwned.filter(canInZone);
      const highOwned = zoneOwned.filter((m) => (Number(m.level) || 1) >= 60);
      const ownedBase = highOwned.length >= 6 ? highOwned : zoneOwned;
      const owned = ownedBase.length > 160 ? pruneBattlePool(T, ownedBase) : ownedBase;
      const lends = includeLend ? (Array.isArray(lendPool) ? lendPool : getFriendLends(T, { region: reg, zoneId, mode: "raid" })).filter((m) => m && m.id && (Number(m.level) || 1) >= 80 && canInZone(m)) : [];
      pool = lends.length ? [...owned, ...lends] : owned;
    }
    if (!pool.length) return null;
    const scored = [];
    for (const m of pool) {
      const mt = preScoreMonMetrics(T, m, arena.fighterOf, [arena.foeF], arena.sky);
      if (mt.score > 0) scored.push({ mon: m, score: mt.score, tankScore: mt.tankScore, ailScore: mt.ailScore });
    }
    if (!scored.length) return null;
    scored.sort((a, b) => b.score - a.score);
    const teamRules = { maxLen: 6, maxLegend: 1, maxMega: 1, maxLent: includeLend ? 1 : 0, uniqueSpecies: true, uniqueBySpecies: true };
    const buckets = buildSlotBuckets(T, scored, { quick, includeLend, uniqueBySpecies: true });
    const candidateSeeds = [];
    const seedSigSet = /* @__PURE__ */ new Set();
    const pushSeed = (tm) => {
      if (!tm || !tm.length) return;
      if (!isValidEventTeam(T, tm, teamRules)) return;
      const sig = tm.map((m) => m.uid).sort().join("|");
      if (seedSigSet.has(sig)) return;
      seedSigSet.add(sig);
      candidateSeeds.push(tm);
    };
    pushSeed(buildSeedTeam(T, scored, teamRules));
    const tankScored = scored.slice().sort((a, b) => b.tankScore - a.tankScore);
    if (buckets.ailmenters.length) {
      const ailFirst = [{ mon: buckets.ailmenters[0] }, ...tankScored];
      pushSeed(buildSeedTeam(T, ailFirst, teamRules));
    } else {
      pushSeed(buildSeedTeam(T, tankScored, teamRules));
    }
    if (buckets.ailmenters.length) {
      pushSeed(buildSeedTeam(T, tankScored, teamRules));
    }
    if (!candidateSeeds.length) return null;
    const evalOpts = quick ? { minRuns: 12, maxRuns: 24 } : { minRuns: 16, maxRuns: 40 };
    const cmpRes = (a, b) => {
      if (Math.abs(a.winRate - b.winRate) > 0.015) return a.winRate - b.winRate;
      if (a.winRate >= 0.98 && b.winRate >= 0.98) return a.avgHpLeft - b.avgHpLeft || b.avgSteps - a.avgSteps;
      return a.avgFar - b.avgFar;
    };
    const teamSig = (tm) => tm.map((m) => m.uid).sort().join("|");
    const testedSigs = /* @__PURE__ */ new Set();
    let bestTeam = candidateSeeds[0];
    testedSigs.add(teamSig(bestTeam));
    let bestRes = arena.evaluateAdaptive(bestTeam, evalOpts);
    for (let si = 1; si < candidateSeeds.length; si++) {
      testedSigs.add(teamSig(candidateSeeds[si]));
      const res = arena.evaluateAdaptive(candidateSeeds[si], Object.assign({}, evalOpts, { beatWinRate: bestRes.winRate, beatFar: bestRes.avgFar }));
      if (cmpRes(res, bestRes) > 0) {
        bestTeam = candidateSeeds[si];
        bestRes = res;
      }
    }
    if (!(quick && bestRes.winRate >= 0.95 && bestRes.avgHpLeft >= 0.22)) {
      const rounds = quick ? 1 : 2;
      for (let r = 0; r < rounds; r++) {
        let changed = false;
        for (let slot = 0; slot < bestTeam.length; slot++) {
          if (budget) await budget.maybeYield();
          if (quick && bestRes.winRate >= 0.96 && bestRes.avgHpLeft >= 0.25) break;
          const slotCands = candidatesForSlot(T, bestTeam, slot, buckets);
          const isHopeless = quick && bestRes.winRate === 0 && bestRes.avgFar < 0.35;
          let slotLimit = quick ? isHopeless ? 8 : 20 : 34;
          for (let ci = 0; ci < Math.min(slotCands.length, slotLimit); ci++) {
            const cand = slotCands[ci];
            if (bestTeam.some((x) => x.uid === cand.uid)) continue;
            const trial = bestTeam.slice();
            trial[slot] = cand;
            if (!isValidEventTeam(T, trial, teamRules)) continue;
            const sig = teamSig(trial);
            if (testedSigs.has(sig)) continue;
            testedSigs.add(sig);
            const res = arena.evaluateAdaptive(trial, Object.assign({}, evalOpts, { beatWinRate: bestRes.winRate, beatFar: bestRes.avgFar }));
            if (cmpRes(res, bestRes) > 0) {
              bestTeam = trial;
              bestRes = res;
              changed = true;
              if (bestRes.winRate > 0 || bestRes.avgFar >= 0.45) slotLimit = quick ? 20 : 34;
              if (quick && bestRes.winRate >= 0.96 && bestRes.avgHpLeft >= 0.25) break;
            }
          }
        }
        if (!changed) break;
      }
    }
    let confirmed;
    if (quick && !wantTally && bestRes.winRate === 0 && bestRes.avgFar < 0.65) {
      confirmed = bestRes;
    } else {
      const isSuspense = bestRes.winRate >= 0.35 && bestRes.winRate <= 0.85;
      const effFinalRuns = isSuspense ? Math.max(finalRuns, quick ? 64 : 80) : quick && !wantTally && bestRes.winRate >= 1 && bestRes.avgHpLeft >= 0.35 ? Math.min(finalRuns, 20) : finalRuns;
      confirmed = arena.evaluate(bestTeam, effFinalRuns, "final", 0, wantTally);
    }
    let dmgShares = null;
    if (wantTally && confirmed.tally) {
      let totDmg = 0;
      const raw = [];
      for (let i = 0; i < bestTeam.length; i++) {
        const d = confirmed.tally[3 * i] || 0;
        raw.push(d);
        totDmg += d;
      }
      dmgShares = raw.map((d) => totDmg > 0 ? d / totDmg : 0);
    }
    return {
      arena,
      team: bestTeam,
      wins: confirmed.wins,
      attempts: confirmed.attempts,
      winRate: confirmed.winRate,
      avgHpLeft: confirmed.avgHpLeft,
      avgFar: confirmed.avgFar,
      avgSteps: confirmed.avgSteps,
      dmgShares
    };
  }
  function computeElitePriority(row) {
    const isCore = CORE_LEGEND_IDS.has(Number(row.zoneId)) || CORE_LEGEND_IDS.has(Number(row.foeId)) || !!row.isMega;
    const shinyOk = row.shinyWinRate != null ? row.shinyWinRate : row.tier === 6 ? row.winRate : 0;
    if (isCore && shinyOk >= 0.85) return { pri: 7, tag: "\u2605 \u6838\u5FC3\u4F20\u8BF4\xB7\u5F02\u8272\u7A33\u8FC7", filter: "core_shiny" };
    if (isCore && shinyOk >= 0.55) return { pri: 6, tag: "\u2605 \u6838\u5FC3\u4F20\u8BF4\xB7\u5F02\u8272\u53EF\u62FC", filter: "core_shiny" };
    if (shinyOk >= 0.85) return { pri: 5, tag: "\u2726 \u5F02\u8272\u7A33\u8FC7", filter: "shiny_pass" };
    if (shinyOk >= 0.55) return { pri: 4, tag: "\u2726 \u53EF\u8FDE\u63A8\u81F3\u5F02\u8272", filter: "shiny_pass" };
    if (row.winRate >= 0.85) return { pri: 3, tag: "\u2713 \u5F53\u524D\u7A33\u8FC7", filter: "direct" };
    if (row.winRate >= 0.55) return { pri: 3, tag: "\u2713 \u53EF\u62FC\u4E00\u6218", filter: "direct" };
    if (row.trainableWinRate != null && row.trainableWinRate >= 0.55) return { pri: 2, tag: "\u2191 \u7EC3\u6EE1/\u5347\u9636\u53EF\u8FC7", filter: "trainable" };
    if (row.winRate >= 0.25) return { pri: 1, tag: "\u2191 \u5DEE\u4E00\u70B9\u53EF\u8FC7", filter: "trainable" };
    return { pri: 0, tag: "\u6682\u96BE", filter: "hard" };
  }
  function fnv1a32(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function predictDailyRaidReroll(T) {
    const G = T?.Game, R = T?.Raids, S = G?.S;
    if (!G || !R || !S) return null;
    try {
      const date = (typeof R.dateKey === "function" ? R.dateKey() : "") || (readCachedDayFile(T)?.day || "");
      const df = readCachedDayFile(T);
      const draw = S.dayDraw;
      const regs = Array.isArray(draw?.regs) && draw.regs.length ? draw.regs.slice() : typeof R.regions === "function" ? R.regions() || [] : [];
      if (!date || !regs.length) return null;
      const dayMap = {};
      try {
        const dfDays = df?.raids?.days?.[date];
        if (dfDays && typeof dfDays === "object") Object.assign(dayMap, dfDays);
      } catch {
      }
      try {
        const offers = typeof R.offers === "function" ? R.offers() || [] : [];
        for (const o of offers) {
          if (o && o.reg && (o.id || o.foe)) dayMap[o.reg] = Number(o.id || o.foe);
        }
      } catch {
      }
      const drawnReg = draw?.day === date ? draw.reg || "" : "";
      const rerolled = !!(draw?.day === date && draw.rerolled);
      const seed = df?.day === date ? df.raids?.seed || "" : "";
      const who = S.trainer?.id || T.Cloud?.user?.id || "";
      let nextReg = null;
      if (seed && drawnReg && !rerolled && regs.length > 1) {
        const cands = regs.filter((reg) => reg !== drawnReg);
        cands.sort((a, b) => fnv1a32(`${seed}|${who}|${a}|reroll`) - fnv1a32(`${seed}|${who}|${b}|reroll`) || a.localeCompare(b));
        nextReg = cands[0] || null;
      }
      const liveShinyIds = /* @__PURE__ */ new Set();
      const markLiveShiny = (m) => {
        if (!m || !m.shiny || m.lent) return;
        const mid = Number(m.id);
        if (!mid) return;
        liveShinyIds.add(mid);
        try {
          const b = T.FORMS?.baseOf?.(mid);
          if (b) liveShinyIds.add(Number(b));
        } catch {
        }
      };
      for (const m of S.mons || []) markLiveShiny(m);
      for (const p of S.pension?.mons || []) if (p?.mon) markLiveShiny(p.mon);
      for (const sl of S.under?.slots || []) for (const m of sl?.mons || []) markLiveShiny(m);
      for (const w of S.worldOuts || []) if (w?.mon) markLiveShiny(w.mon);
      if (S.tradeOut?.mon) markLiveShiny(S.tradeOut.mon);
      const shinyOwnedOf = (id, fid = 0) => {
        const ids = [Number(id), Number(fid)].filter((x) => x > 0);
        for (const x of ids) {
          if (liveShinyIds.has(x)) return true;
          try {
            if (typeof G.shinyGot === "function" && G.shinyGot(x)) return true;
          } catch {
          }
          if (S.dex?.[x]?.shiny || S.dex?.[x]?.s) return true;
        }
        return false;
      };
      const familyShinyOf = (id) => {
        const nid = Number(id);
        if (!nid) return false;
        const prevo = G.PREVO || {};
        let root = nid;
        const guard = /* @__PURE__ */ new Set();
        while (prevo[root] && !guard.has(root)) {
          guard.add(root);
          const from = Number(prevo[root].from);
          if (!from) break;
          root = from;
        }
        const seen = /* @__PURE__ */ new Set();
        const stack = [root];
        while (stack.length) {
          const cur = stack.pop();
          if (seen.has(cur)) continue;
          seen.add(cur);
          if (shinyOwnedOf(cur, 0)) return true;
          for (const e of T.EVOLUTIONS && T.EVOLUTIONS[cur] || []) {
            if (e && e.to) stack.push(Number(e.to));
          }
        }
        return false;
      };
      const lane = regs.map((reg) => {
        const rawId = Number(dayMap[reg]) || 0;
        const formId = rawId && typeof R.formOf === "function" ? Number(R.formOf(rawId, reg, date)) || rawId : rawId;
        const exactOwned = rawId ? shinyOwnedOf(rawId, formId) : false;
        const famOwned = !exactOwned && rawId ? familyShinyOf(rawId) : exactOwned;
        return {
          reg,
          regZh: regionName(reg),
          bossId: rawId,
          formId,
          name: formId ? monName(T, formId) : regionName(reg),
          shinyOwned: exactOwned,
          familyShinyOwned: famOwned,
          isDrawn: reg === drawnReg,
          isNext: !!nextReg && reg === nextReg
        };
      });
      const curItem = lane.find((x) => x.isDrawn) || null;
      const nextItem = lane.find((x) => x.isNext) || null;
      const canReroll = !rerolled && !!drawnReg && regs.length > 1 && (typeof R.canReroll === "function" ? !!R.canReroll() : true);
      return {
        date,
        drawnReg,
        rerolled,
        canReroll,
        curItem,
        nextItem,
        lane
      };
    } catch {
      return null;
    }
  }
  function evaluateDailyShinyRaidDecision(T) {
    const G = T.Game, R = T.Raids;
    if (!G || !R || !G.S) return null;
    try {
      const rerollPreview = predictDailyRaidReroll(T);
      const caughtToday = typeof R.caughtToday === "function" ? !!R.caughtToday() : !!(G.S.raid?.caught === R.dateKey?.());
      if (caughtToday) {
        return { hasShiny: false, caughtToday: true, canReroll: false, rerollPreview, action: "\u4ECA\u65E5\u5DF2\u6355\u83B7", tone: "good", reason: "\u4ECA\u65E5\u56E2\u4F53\u6218\u5DF2\u5B8C\u6210\u6355\u83B7" };
      }
      const offers = typeof R.offers === "function" ? R.offers() || [] : [];
      const canReroll = typeof R.canReroll === "function" ? !!R.canReroll() : !!rerollPreview?.canReroll;
      const nextItem = rerollPreview?.nextItem || null;
      const nextNote = nextItem && nextItem.formId ? `\u91CD\u62BD\u5FC5\u51FA ${nextItem.name}\u2726\uFF08${nextItem.shinyOwned ? "\u5DF2\u95EA" : "\u672A\u5F00\u95EA\uFF01"}\uFF09` : "";
      const shinyOffers = offers.filter((o) => o && (o.shiny || o.chroma));
      const curItem = rerollPreview?.curItem;
      const id = Number(shinyOffers[0]?.id || shinyOffers[0]?.foe || curItem?.formId || 0);
      if (!id) {
        return {
          hasShiny: false,
          canReroll,
          rerollPreview,
          action: nextItem && !nextItem.shinyOwned ? `\u5EFA\u8BAE\u91CD\u62BD \u2192 ${nextItem.name}` : canReroll ? "\u53EF\u91CD\u62BD" : "\u4ECA\u65E5\u65E0\u95EA\u5149\u56E2\u6218",
          tone: canReroll ? "warn" : "muted",
          reason: nextNote || (canReroll ? "\u5F53\u524D\u6C60\u5185\u65E0\u95EA\u5149\u76EE\u6807\uFF0C\u4ECA\u65E5\u91CD\u62BD\u6B21\u6570\u4ECD\u53EF\u7528" : "\u4ECA\u65E5\u91CD\u62BD\u6B21\u6570\u5DF2\u7528\u5C3D")
        };
      }
      const baseId = Number(shinyOffers[0]?.id || curItem?.bossId || id);
      const hasShiny = typeof G.shinyGot === "function" ? !!G.shinyGot(baseId) : !!(G.S.dex?.[baseId]?.s || G.S.dex?.[baseId]?.shiny);
      const isCore = CORE_LEGEND_IDS.has(id) || CORE_LEGEND_IDS.has(baseId) || !!(G.isLegend && G.isLegend(baseId));
      if (!hasShiny) {
        return {
          hasShiny: true,
          id,
          name: monName(T, id),
          canReroll,
          rerollPreview,
          action: "+1 \u5FC5\u6253\u7559\u5B58",
          tone: "good",
          reason: `\u672A\u5F00\u95EA\u5149\u56FE\u9274\uFF0C\u6293\u83B7\u76F4\u63A5\u5F00\u95EA\u56FE\u9274+\u6218\u529B\u52A0\u6210${nextNote ? ` \xB7 ${nextNote}` : ""}`
        };
      }
      if (canReroll && nextItem && nextItem.formId && !nextItem.shinyOwned) {
        return {
          hasShiny: true,
          id,
          name: monName(T, id),
          canReroll: true,
          rerollPreview,
          action: `\u5F3A\u70C8\u5EFA\u8BAE\u91CD\u62BD \u2192 ${nextItem.name}\u2726`,
          tone: "warn",
          reason: `\u5F53\u524D\u76EE\u6807\u5DF2\u5F00\u95EA\uFF0C${nextNote}\uFF0C\u76F4\u63A5\u91CD\u62BD\u7A33\u62FF\u65B0\u95EA\uFF01`
        };
      }
      if (isCore) {
        return {
          hasShiny: true,
          id,
          name: monName(T, id),
          canReroll,
          rerollPreview,
          action: "\u7559\u4F5C\u6838\u5FC3/\u53D8\u7CD6\u7686\u53EF",
          tone: "accent",
          reason: `\u6838\u5FC3\u4F20\u8BF4\u5DF2\u5F00\u95EA\u56FE\u9274\uFF0C\u91CD\u590D\u6293\u83B7\u53EF\u9AD8\u989D\u7ECF\u9A8C/\u5347\u9636\u7D20\u6750${nextNote ? ` \xB7 ${nextNote}` : ""}`
        };
      }
      return {
        hasShiny: true,
        id,
        name: monName(T, id),
        canReroll,
        rerollPreview,
        action: nextItem && nextItem.shinyOwned ? "\u91CD\u62BD\u4E5F\u5DF2\u95EA \xB7 \u968F\u610F" : canReroll ? "\u5EFA\u8BAE\u91CD\u62BD\u5BFB\u672A\u5F00\u95EA" : "\u53EF\u6253\u53D8\u7CD6/\u7701\u4F53\u529B",
        tone: "warn",
        reason: nextNote ? `\u5F53\u524D\u76EE\u6807\u5DF2\u5F00\u95EA\uFF0C${nextNote}` : "\u8BE5\u666E\u901A\u95EA\u5149\u5DF2\u5F00\u56FE\u9274\uFF0C\u82E5\u6709\u91CD\u62BD\u673A\u4F1A\u5EFA\u8BAE\u535A\u672A\u5F00\u95EA\u56FE\u9274"
      };
    } catch {
      return null;
    }
  }
  async function scanEliteBatch(T, { includeLend = true, budget = null, onProgress = null } = {}) {
    const G = T.Game, LZ = T.LegendZones;
    if (!G || !LZ) return { rows: [], ms: 0, decision: null };
    const t0 = performance.now();
    const ctx = createArenaContext(T);
    const zones = [...LZ.ZONES || [], ...LZ.MEGA_ZONES || []].filter((z) => z && !z.noElite && !z.wb && !z.mch);
    const targets = [];
    const seen = /* @__PURE__ */ new Set();
    for (const z of zones) {
      if (seen.has(z.id)) continue;
      seen.add(z.id);
      if (z.mega) {
        const MR = T.MegaRaid;
        let isOpenMega = false;
        try {
          if (MR) {
            if (typeof MR.open === "function") isOpenMega = !!MR.open(z.id);
            else isOpenMega = !(typeof MR.closed === "function" && MR.closed()) && !(typeof MR.gone === "function" && MR.gone(z.id));
          }
        } catch {
        }
        if (!isOpenMega) continue;
      }
      const foeId = typeof LZ.eliteFoe === "function" ? LZ.eliteFoe(z) || z.id : z.id;
      const best = typeof LZ.eliteBest === "function" ? Number(LZ.eliteBest(z.id)) || 0 : 0;
      const chromaDone = !!G.S?.elite?.[z.id]?.cx?.caught;
      let nextTier = best < 5 ? best + 1 : 6;
      if (z.mega) {
        const capDone = !!T.MegaRaid?.capDone?.(z.id);
        if (!capDone) nextTier = 7;
      }
      if (best >= 5 && chromaDone) continue;
      targets.push({ z, zoneId: z.id, foeId, tier: nextTier, best, isMega: !!z.mega });
    }
    const allOwnedAvail = getBattleAvailableMons(T, { mode: "battle" }).filter((m) => m && m.id && !m.lent);
    const ownedHigh = allOwnedAvail.filter((m) => (Number(m.level) || 1) >= 60);
    const ownedPool = pruneBattlePool(T, ownedHigh.length >= 6 ? ownedHigh : allOwnedAvail);
    const lendPoolByZone = /* @__PURE__ */ new Map();
    const getZoneLends = (regKey, zId) => {
      const k = `${regKey || ""}:${zId}`;
      if (!lendPoolByZone.has(k)) {
        lendPoolByZone.set(
          k,
          getFriendLends(T, { region: regKey || null, zoneId: zId, mode: "raid" }).filter((m) => m && m.id && (Number(m.level) || 1) >= 80)
        );
      }
      return lendPoolByZone.get(k);
    };
    const rows = [];
    for (let i = 0; i < targets.length; i++) {
      if (budget) await budget.maybeYield();
      const tg = targets[i];
      if (onProgress) onProgress(`\u626B\u63CF\u7CBE\u82F1 ${i + 1}/${targets.length} \xB7 ${monName(T, tg.foeId)}\u2026`, (i + 1) / Math.max(1, targets.length));
      const isReplay = tg.tier >= 1 && tg.tier <= 5 && typeof LZ.eliteReplay === "function" && !!LZ.eliteReplay(tg.zoneId, tg.tier);
      const allowLend = includeLend && !isReplay;
      const res = await huntRaidTeam(ctx, tg.zoneId, tg.foeId, tg.tier, {
        includeLend: allowLend,
        ownedPool,
        lendPool: allowLend ? getZoneLends(tg.z?.region || null, tg.zoneId) : [],
        quick: true,
        finalRuns: 36,
        budget
      });
      if (!res) continue;
      const chain = [];
      let shinyWinRate = tg.tier === 6 ? res.winRate : null;
      if (res.winRate >= 0.55 && tg.tier >= 1 && tg.tier <= 5) {
        for (let nt = tg.tier + 1; nt <= 6; nt++) {
          const na = buildZoneArena(ctx, tg.zoneId, tg.foeId, nt);
          if (!na) break;
          const nr = na.evaluateAdaptive(res.team, { minRuns: 10, maxRuns: 24 });
          chain.push({ tier: nt, winRate: nr.winRate });
          if (nt === 6) shinyWinRate = nr.winRate;
          if (nr.winRate < 0.35) break;
        }
      }
      let trainableWinRate = null;
      if (res.winRate < 0.55 && res.team.some((m) => (Number(m.level) || 1) < 100)) {
        const lv100Team = res.team.map((m) => Object.assign({}, m, { level: 100 }));
        const tr = res.arena.evaluateAdaptive(lv100Team, { minRuns: 8, maxRuns: 16 });
        trainableWinRate = tr.winRate;
      }
      const row = {
        zoneId: tg.zoneId,
        foeId: tg.foeId,
        name: monName(T, tg.foeId),
        tier: tg.tier,
        isMega: tg.isMega,
        winRate: res.winRate,
        wins: res.wins,
        attempts: res.attempts,
        avgSteps: Math.round(res.avgSteps),
        team: res.team.map((m) => ({
          uid: m.uid,
          id: m.id,
          name: monName(T, m.id),
          level: m.level,
          rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
          shiny: !!m.shiny,
          lent: !!m.lent,
          friendName: m.lent?.name || ""
        })),
        chain,
        shinyWinRate,
        trainableWinRate
      };
      const pInfo = computeElitePriority(row);
      row.pri = pInfo.pri;
      row.priTag = pInfo.tag;
      row.filterBucket = pInfo.filter;
      rows.push(row);
    }
    rows.sort((a, b) => b.pri - a.pri || b.winRate - a.winRate || a.avgSteps - b.avgSteps);
    return {
      rows,
      ms: Math.round(performance.now() - t0),
      decision: evaluateDailyShinyRaidDecision(T)
    };
  }
  async function scanLeagueBatch(T, { includeLend = true, budget = null, onProgress = null } = {}) {
    const G = T.Game, LZ = T.LegendZones, ST = T.STORY;
    if (!G || !LZ || !ST) return { rows: [], ms: 0 };
    const t0 = performance.now();
    const ctx = createArenaContext(T);
    const regions = Array.isArray(ST.REGIONS) ? ST.REGIONS : [];
    const targets = [];
    for (const r of regions) {
      if (!r || !r.key) continue;
      const isOpen = typeof LZ.leagueOpen === "function" ? !!LZ.leagueOpen(r.key) : !!G.regionDone?.(r.key);
      if (!isOpen) continue;
      const best = typeof LZ.leagueBest === "function" ? Number(LZ.leagueBest(r.key)) || 0 : Number(G.S?.eliteLeague?.[r.key]?.t) || 0;
      const nextTier = typeof LZ.leagueNext === "function" ? Number(LZ.leagueNext(r.key)) : best < 5 ? best + 1 : 0;
      if (!nextTier || nextTier > 5) continue;
      if (typeof LZ.leagueCan === "function" && !LZ.leagueCan(r.key, nextTier)) continue;
      targets.push({ reg: r.key, name: `${regionName(r.key)}\u8054\u76DF`, tier: nextTier, best });
    }
    const ownedAll = getBattleAvailableMons(T, { mode: "battle" }).filter((m) => m && m.id && !m.lent);
    const rows = [];
    for (let i = 0; i < targets.length; i++) {
      if (budget) await budget.maybeYield();
      const tg = targets[i];
      if (onProgress) onProgress(`\u626B\u63CF\u8054\u76DF ${i + 1}/${targets.length} \xB7 ${tg.name} \u7CBE\u82F1${tg.tier}\u2026`, (i + 1) / Math.max(1, targets.length));
      const arena = buildLeagueArena(ctx, tg.reg, tg.tier);
      if (!arena) continue;
      const regOwnAll = ownedAll.filter((m) => {
        try {
          return typeof G.can === "function" ? !G.can(m, "region", tg.reg) : true;
        } catch {
          return true;
        }
      });
      const regOwnHigh = regOwnAll.filter((m) => (Number(m.level) || 1) >= 60);
      const regOwnBase = regOwnHigh.length >= 6 ? regOwnHigh : regOwnAll;
      const regOwn = regOwnBase.length > 140 ? pruneBattlePool(T, regOwnBase) : regOwnBase;
      const regLends = includeLend ? getFriendLends(T, { region: tg.reg, mode: "league" }).filter((m) => m && m.id && (Number(m.level) || 1) >= 80) : [];
      const pool = [...regOwn, ...regLends];
      if (!pool.length) continue;
      const scored = [];
      for (const m of pool) {
        const mt = preScoreMonMetrics(T, m, arena.fighterOf, arena.sampleFoes.slice(0, 12), arena.skies[0]);
        if (mt.score > 0) scored.push({ mon: m, score: mt.score, tankScore: mt.tankScore, ailScore: mt.ailScore });
      }
      if (!scored.length) continue;
      scored.sort((a, b) => b.score - a.score);
      const rules = { maxLen: 6, maxLegend: 1, maxMega: 1, maxLent: includeLend ? 1 : 0, uniqueSpecies: true, uniqueBySpecies: true };
      const buckets = buildSlotBuckets(T, scored, { quick: true, includeLend, uniqueBySpecies: true });
      const seeds = [];
      const sSeen = /* @__PURE__ */ new Set();
      const addSeed = (tm) => {
        if (!tm?.length || !isValidEventTeam(T, tm, rules)) return;
        const sig = tm.map((m) => m.uid).sort().join("|");
        if (sSeen.has(sig)) return;
        sSeen.add(sig);
        seeds.push(tm);
      };
      addSeed(buildSeedTeam(T, scored, rules));
      addSeed(buildSeedTeam(T, scored.slice().sort((a, b) => b.tankScore - a.tankScore), rules));
      if (!seeds.length) continue;
      const cmpRes = (a, b) => Math.abs(a.winRate - b.winRate) > 0.015 ? a.winRate - b.winRate : a.winRate >= 0.95 ? a.avgHpLeft - b.avgHpLeft : a.avgFar - b.avgFar;
      const lgSig = (tm) => tm.map((m) => m.uid).sort().join("|");
      const lgTested = /* @__PURE__ */ new Set();
      let bestTeam = seeds[0];
      lgTested.add(lgSig(bestTeam));
      let bestRes = arena.evaluateAdaptive(bestTeam, { minRuns: 12, maxRuns: 24 });
      for (let si = 1; si < seeds.length; si++) {
        lgTested.add(lgSig(seeds[si]));
        const r = arena.evaluateAdaptive(seeds[si], { minRuns: 12, maxRuns: 24, beatWinRate: bestRes.winRate, beatFar: bestRes.avgFar });
        if (cmpRes(r, bestRes) > 0) {
          bestTeam = seeds[si];
          bestRes = r;
        }
      }
      if (!(bestRes.winRate >= 1 && bestRes.avgHpLeft >= 0.4)) {
        for (let slot = 0; slot < bestTeam.length; slot++) {
          if (budget) await budget.maybeYield();
          const slotCands = candidatesForSlot(T, bestTeam, slot, buckets);
          for (let ci = 0; ci < Math.min(slotCands.length, 20); ci++) {
            const cand = slotCands[ci];
            if (bestTeam.some((x) => x.uid === cand.uid)) continue;
            const trial = bestTeam.slice();
            trial[slot] = cand;
            if (!isValidEventTeam(T, trial, rules)) continue;
            const sig = lgSig(trial);
            if (lgTested.has(sig)) continue;
            lgTested.add(sig);
            const res = arena.evaluateAdaptive(trial, { minRuns: 12, maxRuns: 24, beatWinRate: bestRes.winRate, beatFar: bestRes.avgFar });
            if (cmpRes(res, bestRes) > 0) {
              bestTeam = trial;
              bestRes = res;
            }
          }
        }
      }
      const lgFinalRuns = bestRes.winRate >= 0.35 && bestRes.winRate <= 0.85 ? 64 : 36;
      const conf = arena.evaluate(bestTeam, lgFinalRuns, "lg_final");
      const chain = [];
      if (conf.winRate >= 0.5 && tg.tier < 5) {
        for (let nt = tg.tier + 1; nt <= 5; nt++) {
          const na = buildLeagueArena(ctx, tg.reg, nt);
          if (!na) break;
          const nr = na.evaluateAdaptive(bestTeam, { minRuns: 12, maxRuns: 24 });
          chain.push({ tier: nt, winRate: nr.winRate });
          if (nr.winRate < 0.35) break;
        }
      }
      let filterBucket = "hard";
      let priTag = "\u6682\u96BE";
      let pri = 0;
      if (conf.winRate >= 0.85) {
        filterBucket = "direct";
        priTag = "\u2713 \u8054\u76DF\u7A33\u8FC7";
        pri = 4;
      } else if (conf.winRate >= 0.55) {
        filterBucket = "direct";
        priTag = "\u2713 \u8054\u76DF\u53EF\u62FC";
        pri = 3;
      } else if (conf.winRate >= 0.25) {
        filterBucket = "trainable";
        priTag = "\u2191 \u5DEE\u4E00\u70B9\u53EF\u8FC7";
        pri = 1;
      }
      rows.push({
        reg: tg.reg,
        name: tg.name,
        tier: tg.tier,
        best: tg.best,
        winRate: conf.winRate,
        wins: conf.wins,
        attempts: conf.attempts,
        avgSteps: Math.round(conf.avgSteps),
        pri,
        priTag,
        filterBucket,
        chain,
        aceIds: Array.isArray(arena.aceIds) ? arena.aceIds : [],
        team: bestTeam.map((m) => ({
          uid: m.uid,
          id: m.id,
          name: monName(T, m.id),
          level: m.level,
          rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
          shiny: !!m.shiny,
          lent: !!m.lent,
          friendName: m.lent?.name || ""
        }))
      });
    }
    rows.sort((a, b) => b.pri - a.pri || b.winRate - a.winRate);
    return { rows, ms: Math.round(performance.now() - t0) };
  }
  function resolveDefaultMegaPrepTarget(T, { preferNext = true } = {}) {
    const MR = T?.MegaRaid, LZ = T?.LegendZones;
    const now = getClockNow(T);
    const bosses = Array.isArray(MR?.BOSSES) ? MR.BOSSES : (LZ?.MEGA_ZONES || []).map((z) => z.id);
    let curBoss = null;
    let curOpen = false;
    try {
      curBoss = resolveMegaRaidBoss(T) || null;
      curOpen = curBoss ? typeof MR?.open === "function" ? !!MR.open(curBoss) : typeof MR?.closed === "function" ? !MR.closed() : false : false;
    } catch {
    }
    try {
      const nxt = typeof MR?.next === "function" ? MR.next() : null;
      if (nxt && nxt.boss) {
        const atMs = Number(nxt.at) || (nxt.date ? Date.parse(nxt.date) : 0);
        const days = atMs > now ? Math.max(1, Math.ceil((atMs - now) / 864e5)) : 0;
        return {
          zoneId: Number(nxt.boss),
          statusLabel: days > 0 ? `\u4E0B\u5468\u9884\u544A \xB7 \u5269 ${days} \u5929` : "\u4E0B\u671F\u8F6E\u6362\u9884\u544A",
          openNow: false,
          nextAt: atMs || null,
          dateStr: nxt.date || (atMs ? new Date(atMs).toISOString().slice(0, 10) : "")
        };
      }
    } catch {
    }
    if (curBoss) {
      if (preferNext && bosses.length > 1) {
        const idx = bosses.findIndex((b) => Number(b) === curBoss);
        const nextId = idx >= 0 ? Number(bosses[(idx + 1) % bosses.length]) : curBoss;
        return {
          zoneId: nextId,
          statusLabel: curOpen ? "\u4E0B\u5468\u8F6E\u6362\u9884\u544A\uFF08\u672C\u5468\u5F00\u653E\u4E2D\uFF09" : "\u4E0B\u671F\u8F6E\u6362\u9884\u544A",
          openNow: curOpen,
          curBoss,
          nextAt: null,
          dateStr: ""
        };
      }
      return { zoneId: curBoss, statusLabel: curOpen ? "\u672C\u5468\u5F00\u653E\u4E2D" : "\u5F53\u524D\u8F6E\u6362", openNow: curOpen, curBoss, nextAt: null, dateStr: "" };
    }
    const fallback = LZ?.MEGA_ZONES?.[0]?.id || 73831;
    return { zoneId: Number(fallback), statusLabel: "\u624B\u52A8\u5907\u6218", openNow: false, nextAt: null, dateStr: "" };
  }
  function getMainAttackStatOf(T, m) {
    const dex = T.Game?.DEX?.[m.id];
    if (!dex?.stats) return { key: "atk", label: "\u8FA3(\u7269\u653B)" };
    return (dex.stats.spa || 0) > (dex.stats.atk || 0) ? { key: "spa", label: "\u6DA9(\u7279\u653B)" } : { key: "atk", label: "\u8FA3(\u7269\u653B)" };
  }
  function simulateFedTasteMon(m, statKey) {
    const curN = Number(m.taste?.n) || 0;
    if (curN >= 25) return m;
    const add = 25 - curN;
    const nextUp = Object.assign({}, m.taste?.up || {});
    nextUp[statKey] = (Number(nextUp[statKey]) || 0) + add;
    return Object.assign({}, m, { taste: Object.assign({}, m.taste || {}, { n: 25, up: nextUp }) });
  }
  async function runMegaPrep(T, zoneId, { tier = 6, includeLend = true, budget = null, onProgress = null } = {}) {
    const G = T.Game, LZ = T.LegendZones;
    if (!G || !LZ) return { error: "\u6E38\u620F\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const ctx = createArenaContext(T);
    const autoInfo = resolveDefaultMegaPrepTarget(T);
    const targetId = Number(zoneId) || autoInfo.zoneId;
    const z = LZ.get(targetId) || LZ.MEGA_ZONES && LZ.MEGA_ZONES[0];
    if (!z) return { error: "\u672A\u627E\u5230\u76EE\u6807\u8D85\u56E2" };
    if (onProgress) onProgress(`\u6B63\u5728\u5168\u76D2\u63A8\u6F14 ${monName(T, z.id)} \u6700\u4F73\u9635\u5BB9\u2026`);
    const curRes = await huntRaidTeam(ctx, z.id, z.id, tier, {
      includeLend,
      quick: false,
      wantTally: true,
      finalRuns: 100,
      budget
    });
    if (!curRes) return { error: "\u65E0\u6CD5\u6784\u5EFA\u8D85\u56E2\u7ADE\u6280\u573A" };
    const lv100Team = curRes.team.map((m) => Number(m.level) < 100 ? Object.assign({}, m, { level: 100 }) : m);
    const anySub100 = curRes.team.some((m) => (Number(m.level) || 1) < 100);
    const lv100Res = anySub100 ? curRes.arena.evaluate(lv100Team, 100, "lv100") : curRes;
    const shares = curRes.dmgShares || curRes.team.map(() => 1 / curRes.team.length);
    const tastePlan = [];
    const fedTeam = lv100Team.map((m, idx) => {
      const share = shares[idx] || 0;
      const curN = Number(m.taste?.n) || 0;
      if (!m.lent && share >= 0.18 && curN < 25) {
        const atkStat = getMainAttackStatOf(T, m);
        tastePlan.push({ uid: m.uid, name: monName(T, m.id), need: 25 - curN, flavor: atkStat.label });
        return simulateFedTasteMon(m, atkStat.key);
      }
      return m;
    });
    const fedRes = tastePlan.length ? curRes.arena.evaluate(fedTeam, 100, "fed") : lv100Res;
    const upgTeam = fedTeam.map((m) => {
      const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
      return !m.lent && fedRes.winRate < 0.9 && rk < 5 ? Object.assign({}, m, { rank: rk + 1 }) : m;
    });
    const upgRes = fedRes.winRate >= 0.95 ? fedRes : curRes.arena.evaluate(upgTeam, 100, "upg");
    let upgradeAdvice = null;
    const bestAchieved = Math.max(curRes.winRate, lv100Res.winRate, fedRes.winRate, upgRes.winRate);
    if (bestAchieved < 0.9) {
      if (onProgress) onProgress(`\u5F53\u524D\u6700\u9AD8 ${Math.round(bestAchieved * 100)}%\uFF0C\u6B63\u5728\u63A8\u6F14\u51B2 90%+ \u57F9\u517B\u4E0E\u83B7\u53D6\u65B9\u6848\u2026`);
      const baseT = upgTeam.slice();
      const baseWr = upgRes.winRate;
      const teamRules = { maxLen: 6, maxLegend: 1, maxMega: 1, maxLent: includeLend ? 1 : 0, uniqueSpecies: true };
      const slotOrderByWeak = baseT.map((m, idx) => ({ idx, share: shares[idx] || 0, leg: isLegend(T, m), mega: isMega(T, m) })).sort((a, b) => a.share - b.share);
      const speciesBaseOf = (mOrId) => {
        const id = typeof mOrId === "object" ? Number(mOrId?.id) : Number(mOrId);
        if (!id) return 0;
        try {
          const b = T.FORMS?.baseOf?.(id);
          if (b) return Number(b);
        } catch {
        }
        return id;
      };
      const findBestSwap = (team, cand, lockedSlots = null) => {
        const isLocked = (idx) => !!(lockedSlots && lockedSlots.has(idx));
        const cBase = speciesBaseOf(cand);
        const sameIdx = team.findIndex((m) => speciesBaseOf(m) === cBase);
        if (sameIdx >= 0) {
          if (isLocked(sameIdx)) return null;
          const trial = team.slice();
          trial[sameIdx] = cand;
          return isValidEventTeam(T, trial, teamRules) ? { slot: sameIdx, trial, replaceMon: team[sameIdx] } : null;
        }
        if (isLegend(T, cand)) {
          const legIdx = team.findIndex((m) => isLegend(T, m));
          if (legIdx >= 0) {
            if (isLocked(legIdx)) return null;
            const trial = team.slice();
            trial[legIdx] = cand;
            if (isValidEventTeam(T, trial, teamRules)) return { slot: legIdx, trial, replaceMon: team[legIdx] };
          }
        }
        if (isMega(T, cand)) {
          const mgIdx = team.findIndex((m) => isMega(T, m));
          if (mgIdx >= 0) {
            if (isLocked(mgIdx)) return null;
            const trial = team.slice();
            trial[mgIdx] = cand;
            if (isValidEventTeam(T, trial, teamRules)) return { slot: mgIdx, trial, replaceMon: team[mgIdx] };
          }
        }
        for (const s of slotOrderByWeak) {
          if (s.idx >= team.length || isLocked(s.idx)) continue;
          const trial = team.slice();
          trial[s.idx] = cand;
          if (isValidEventTeam(T, trial, teamRules)) return { slot: s.idx, trial, replaceMon: team[s.idx] };
        }
        return null;
      };
      const bulkyPreScore = (m) => {
        const f = curRes.arena.fighterOf(m);
        const foe = curRes.arena.foeF;
        if (!f || !foe) return -1;
        const chart = T.TYPE_CHART || {};
        const types = Object.keys(chart);
        const sky = curRes.arena.sky;
        let bestOff = 0;
        for (let i = 0; i < f.n; i++) {
          const mv = f.moves[i];
          let eff = 1;
          for (const dt of foe.t) eff *= chart[types[mv.t]]?.[types[dt]] ?? 1;
          eff = Math.min(T.CONFIG.TYPE_EFF_MAX || 4, Math.max(T.CONFIG.TYPE_EFF_MIN || 0.25, eff));
          const sc = mv.p * (mv.acc / 100) * mv.st * (sky ? sky[mv.t] ?? 1 : 1) * eff * ((mv.ph ? f.atk : f.spa) / Math.max(1, mv.ph ? foe.def : foe.spd));
          if (sc > bestOff) bestOff = sc;
        }
        let worstIn = 1;
        for (let i = 0; i < foe.n; i++) {
          const mv = foe.moves[i];
          let eff = 1;
          for (const at of f.t) eff *= chart[types[mv.t]]?.[types[at]] ?? 1;
          const v = mv.p * mv.st * (sky ? sky[mv.t] ?? 1 : 1) * eff / Math.max(1, mv.ph ? f.def : f.spd);
          if (v > worstIn) worstIn = v;
        }
        return bestOff * Math.pow(Math.max(1, f.hp / Math.max(1, worstIn)), 0.72);
      };
      const baseKeySet = new Set(baseT.map((m) => `${m.id}|${m.shiny ? 1 : 0}|${G.rankOf ? G.rankOf(m) : m.rank || 0}`));
      const baseSpeciesSet = new Set(baseT.map((m) => speciesBaseOf(m)));
      const baseFar = upgRes.avgFar || 0;
      const ownedAll = getAllOwnedMons(T).filter((m) => m && m.id && !m.lent && G.DEX?.[m.id]);
      const bestOwnById = /* @__PURE__ */ new Map();
      for (const m of ownedAll) {
        const prev = bestOwnById.get(m.id);
        const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
        const sc = (m.shiny ? 1e3 : 0) + rk * 100 + (Number(m.level) || 1);
        if (!prev || sc > prev.sc) bestOwnById.set(m.id, { mon: m, sc, rk });
      }
      const boxScored = [];
      for (const { mon: m, rk } of bestOwnById.values()) {
        if (baseSpeciesSet.has(speciesBaseOf(m)) && rk >= 5 && (Number(m.level) || 1) >= 100) continue;
        if (baseKeySet.has(`${m.id}|${m.shiny ? 1 : 0}|${rk}`)) continue;
        const atkKey = getMainAttackStatOf(T, m).key;
        const simMon = simulateFedTasteMon(Object.assign({}, m, { level: 100, rank: 5 }), atkKey);
        const sc = Math.max(
          preScoreMonAgainstFoes(T, simMon, curRes.arena.fighterOf, [curRes.arena.foeF], curRes.arena.sky),
          bulkyPreScore(simMon)
        );
        if (sc > 0) boxScored.push({ raw: m, simMon, curLv: Number(m.level) || 1, curRk: rk, score: sc });
      }
      boxScored.sort((a, b) => b.score - a.score);
      const boxTop = [];
      const pushBox = (list, lim) => {
        let n = 0;
        for (const it of list) {
          if (n >= lim) break;
          if (boxTop.some((x) => x.raw.id === it.raw.id)) continue;
          boxTop.push(it);
          n++;
        }
      };
      pushBox(boxScored.filter((x) => isLegend(T, x.raw) && !isMega(T, x.raw)), 4);
      pushBox(boxScored.filter((x) => isMega(T, x.raw)), 4);
      pushBox(boxScored.filter((x) => !isLegend(T, x.raw) && !isMega(T, x.raw)), 6);
      const boxPicks = [];
      for (const cand of boxTop) {
        if (budget) await budget.maybeYield();
        const sw = findBestSwap(baseT, cand.simMon);
        if (!sw) continue;
        const ev = curRes.arena.evaluate(sw.trial, 36, "mp_box");
        if (ev.winRate >= baseWr + 0.02 || baseWr < 0.15 && ev.avgFar >= baseFar + 0.03) {
          boxPicks.push({
            uid: cand.raw.uid,
            id: cand.raw.id,
            name: monName(T, cand.raw.id),
            shiny: !!cand.raw.shiny,
            curLv: cand.curLv,
            curRk: cand.curRk,
            replaceName: monName(T, sw.replaceMon.id),
            newWinRate: ev.winRate,
            avgFar: ev.avgFar,
            gain: ev.winRate - baseWr,
            isLegend: isLegend(T, cand.raw),
            isMega: isMega(T, cand.raw),
            simMon: cand.simMon,
            source: "box"
          });
        }
      }
      boxPicks.sort((a, b) => b.newWinRate - a.newWinRate || b.avgFar - a.avgFar);
      const dexScored = [];
      const dexObj = G.DEX || {};
      for (const idStr of Object.keys(dexObj)) {
        const id = Number(idStr);
        if (!id || id >= 9e4) continue;
        const d = dexObj[id];
        if (!d || !d.stats || d.unobtainable) continue;
        const bst = (d.stats.hp || 0) + (d.stats.atk || 0) + (d.stats.def || 0) + (d.stats.spa || 0) + (d.stats.spd || 0) + (d.stats.spe || 0);
        if (bst < 480) continue;
        if (baseSpeciesSet.has(speciesBaseOf(id))) continue;
        const ownedBest = bestOwnById.get(id);
        if (ownedBest && ownedBest.mon.shiny) continue;
        const atkKey = (d.stats.spa || 0) > (d.stats.atk || 0) ? "spa" : "atk";
        const virtMon = {
          uid: `mp_virt_${id}`,
          id,
          level: 100,
          rank: 5,
          shiny: true,
          xp: 0,
          taste: { n: 25, up: { [atkKey]: 25 } }
        };
        const scOff = preScoreMonAgainstFoes(T, virtMon, curRes.arena.fighterOf, [curRes.arena.foeF], curRes.arena.sky);
        const scBulk = bulkyPreScore(virtMon);
        if (scOff > 0 || scBulk > 0) dexScored.push({ id, simMon: virtMon, score: scOff, bulkScore: scBulk });
      }
      const dexByBulk = dexScored.slice().sort((a, b) => b.bulkScore - a.bulkScore);
      dexScored.sort((a, b) => b.score - a.score);
      const dexTop = [];
      const pushDex = (list, lim) => {
        let n = 0;
        for (const it of list) {
          if (n >= lim) break;
          if (dexTop.some((x) => x.id === it.id)) continue;
          dexTop.push(it);
          n++;
        }
      };
      pushDex(dexByBulk.filter((x) => isLegend(T, x.simMon) && !isMega(T, x.simMon)), 6);
      pushDex(dexByBulk.filter((x) => isMega(T, x.simMon)), 6);
      pushDex(dexByBulk.filter((x) => !isLegend(T, x.simMon) && !isMega(T, x.simMon)), 6);
      pushDex(dexScored.filter((x) => isLegend(T, x.simMon) && !isMega(T, x.simMon)), 3);
      pushDex(dexScored.filter((x) => isMega(T, x.simMon)), 3);
      pushDex(dexScored.filter((x) => !isLegend(T, x.simMon) && !isMega(T, x.simMon)), 4);
      const acquirePicks = [];
      for (const cand of dexTop) {
        if (budget) await budget.maybeYield();
        const sw = findBestSwap(baseT, cand.simMon);
        if (!sw) continue;
        const ev = curRes.arena.evaluate(sw.trial, 36, "mp_acq");
        if (ev.winRate >= baseWr + 0.02 || baseWr < 0.15 && ev.avgFar >= baseFar + 0.03) {
          acquirePicks.push({
            id: cand.id,
            name: monName(T, cand.id),
            shiny: true,
            replaceName: monName(T, sw.replaceMon.id),
            newWinRate: ev.winRate,
            avgFar: ev.avgFar,
            gain: ev.winRate - baseWr,
            isLegend: isLegend(T, cand.simMon),
            isMega: isMega(T, cand.simMon),
            simMon: cand.simMon,
            source: "acquire"
          });
        }
      }
      acquirePicks.sort((a, b) => b.newWinRate - a.newWinRate || b.avgFar - a.avgFar);
      let combo = null;
      const poolAll = [...boxPicks.slice(0, 6), ...acquirePicks.slice(0, 12)];
      if (poolAll.length >= 2) {
        let curTeam = baseT.slice();
        let curBestWr = baseWr;
        let curBestFar = baseFar;
        const steps = [];
        const usedSpecies = /* @__PURE__ */ new Set();
        const lockedSlots = /* @__PURE__ */ new Set();
        for (let step = 0; step < 3 && curBestWr < 0.9; step++) {
          let bestStep = null;
          for (const p of poolAll) {
            const sb = speciesBaseOf(p.simMon);
            if (usedSpecies.has(sb)) continue;
            const sw = findBestSwap(curTeam, p.simMon, lockedSlots);
            if (!sw) continue;
            if (budget) await budget.maybeYield();
            const ev = curRes.arena.evaluate(sw.trial, 40, `mp_g${step}`);
            const better = ev.winRate > curBestWr + 0.02 || ev.winRate === curBestWr && ev.winRate < 0.15 && ev.avgFar > curBestFar + 0.03;
            if (better && (!bestStep || ev.winRate > bestStep.ev.winRate || ev.winRate === bestStep.ev.winRate && ev.avgFar > bestStep.ev.avgFar)) {
              bestStep = { p, sw, ev, sb };
            }
          }
          if (!bestStep) break;
          curTeam = bestStep.sw.trial;
          curBestWr = bestStep.ev.winRate;
          curBestFar = bestStep.ev.avgFar;
          usedSpecies.add(bestStep.sb);
          lockedSlots.add(bestStep.sw.slot);
          steps.push({
            id: bestStep.p.id,
            name: bestStep.p.name,
            replaceName: monName(T, bestStep.sw.replaceMon.id),
            source: bestStep.p.source,
            winRate: bestStep.ev.winRate
          });
        }
        if (steps.length >= 2 && curBestWr > Math.max(baseWr, poolAll[0]?.newWinRate || 0) + 0.02) {
          const finalCheck = curRes.arena.evaluate(curTeam, 60, "mp_combo_fin");
          combo = {
            names: steps.map((s) => s.name),
            ids: steps.map((s) => s.id),
            steps,
            winRate: finalCheck.winRate,
            gain: finalCheck.winRate - baseWr
          };
        }
      }
      const stripSim = ({ simMon: _drop, ...rest }) => rest;
      if (boxPicks.length || acquirePicks.length || combo) {
        upgradeAdvice = {
          targetWinRate: 0.9,
          baseWinRate: baseWr,
          boxPicks: boxPicks.slice(0, 3).map(stripSim),
          acquirePicks: acquirePicks.slice(0, 4).map(stripSim),
          combo
        };
      }
    }
    const alreadySafe = curRes.winRate >= 0.95;
    const members = curRes.team.map((m, i) => {
      const lv = Number(m.level) || 1;
      const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
      const share = shares[i] || 0;
      const tasteCount = Number(m.taste?.n) || 0;
      const isCarry = share >= 0.18;
      const atkStat = getMainAttackStatOf(T, m);
      const needsLevel = lv < 100;
      const needsTaste = !alreadySafe && !m.lent && isCarry && tasteCount < 25;
      const needsRank = !alreadySafe && !m.lent && fedRes.winRate < 0.9 && rk < 5;
      const maxed = !needsLevel && !needsTaste && !needsRank;
      const adviceParts = [];
      if (m.lent) adviceParts.push(`\u501F\u81EA\u597D\u53CB ${m.lent.name || "\u597D\u53CB"}\uFF080 \u57F9\u517B\u6210\u672C\uFF09`);
      else {
        if (needsLevel) adviceParts.push(`\u5403\u7CD6\u5347 Lv.100\uFF08\u5DEE ${100 - lv} \u7EA7\uFF09`);
        if (needsTaste) adviceParts.push(`\u5582 ${atkStat.label} \xD7${25 - tasteCount}`);
        if (needsRank) adviceParts.push(`\u5347\u9636 R${rk}\u2192R${rk + 1}`);
        if (!adviceParts.length) adviceParts.push(alreadySafe ? "\u73B0\u72B6\u5DF2\u7A33\u8FC7\uFF0C\u65E0\u9700\u989D\u5916\u6295\u5165" : isCarry ? "\u5DF2\u6EE1\u914D" : "\u8F85\u52A9\u4F4D\u9ED8\u8BA4\u7701\u7CD6");
      }
      return {
        uid: m.uid,
        id: m.id,
        name: monName(T, m.id),
        lv,
        rk,
        shiny: !!m.shiny,
        lent: !!m.lent,
        friendName: m.lent?.name || "",
        dmgShare: share,
        isCarry,
        tasteCount,
        maxed,
        advice: adviceParts.join(" \xB7 ")
      };
    }).sort((a, b) => b.dmgShare - a.dmgShare);
    const wxZh = z.weatherDamage ? Object.entries(z.weatherDamage).map(([tp, mult]) => `${typeName(tp)}\xD7${mult}`).join(" \xB7 ") : "";
    return {
      zoneId: z.id,
      name: monName(T, z.id),
      statusLabel: Number(z.id) === autoInfo.zoneId ? autoInfo.statusLabel : "\u624B\u52A8\u5207\u6362",
      tier,
      weatherDamage: z.weatherDamage || null,
      weatherZh: wxZh,
      alreadySafe,
      tastePlan,
      current: { winRate: curRes.winRate, avgSteps: curRes.avgSteps, wins: curRes.wins, attempts: curRes.attempts },
      lv100: { winRate: lv100Res.winRate, avgSteps: lv100Res.avgSteps },
      fed: { winRate: fedRes.winRate, avgSteps: fedRes.avgSteps },
      upgraded: { winRate: upgRes.winRate, avgSteps: upgRes.avgSteps },
      upgradeAdvice,
      members,
      ms: Math.round(performance.now() - t0)
    };
  }
  async function runTowerTrial(T, { runs = 1, maxFloors = 260, budget = null, onProgress = null } = {}) {
    const G = T.Game, TW = T.Tower, A = T.Adventure, C = T.CONFIG;
    if (!G || !TW || !A) return { error: "\u5BF9\u6218\u5854\u6A21\u5757\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const port = createSimPort(T);
    const samples = [];
    for (let r = 0; r < runs; r++) {
      if (budget?.signal?.aborted) break;
      const snap = JSON.parse(JSON.stringify(G.S));
      let floors = 0, steps = 0, lostTo = null, finished = false;
      const diceSeed = `pd3_tw|${Date.now()}|${r}`;
      let chunkIdx = 0;
      G.sandbox(snap, () => {
        try {
          G.setDice(G.awayDice(`${diceSeed}|init`));
          const adv = A.ensure();
          Object.assign(adv, { event: null, zone: null, league: null, battle: null, pending: null });
          if (typeof TW.newRun === "function") TW.newRun();
          if (typeof A.startTower === "function") A.startTower(true, "tower");
        } finally {
          G.setDice(null);
        }
      });
      while (!finished && floors < maxFloors && steps < 4e5) {
        if (budget?.signal?.aborted) break;
        G.sandbox(snap, () => {
          try {
            G.setDice(G.awayDice(`${diceSeed}|c${chunkIdx++}`));
            const adv = A.ensure();
            if (!adv.tower) {
              finished = true;
              return;
            }
            if (port && port.tower) {
              const res = port.tower(adv, 450);
              if (!res || !res.steps) {
                finished = true;
                return;
              }
              steps += res.steps;
              floors = Math.max(floors, Number(res.end?.floor) || Number(TW.run?.()?.floor) || Number(adv.tower?.floor) || floors);
              if (res.end || !adv.tower) finished = true;
            } else {
              for (let k = 0; k < 40 && adv.tower; k++) {
                A.addTime(C.ACTION_MS);
                A.step();
                steps++;
              }
              floors = Math.max(floors, Number(TW.run?.()?.floor) || floors);
              if (!adv.tower) finished = true;
            }
            if (finished) {
              const foe = adv.battle?.enemies?.[0];
              if (foe && foe.id) lostTo = { id: foe.id, name: monName(T, foe.id), lv: foe.level };
            }
          } finally {
            G.setDice(null);
          }
        });
        const pct = Math.min(0.99, (r + Math.min(0.95, floors / Math.max(80, maxFloors * 0.7))) / runs);
        if (onProgress) onProgress(`\u7B2C ${r + 1}/${runs} \u5C40 \xB7 \u5DF2\u63A8\u8FDB\u81F3 ${floors}F\u2026`, pct);
        if (budget) await budget.yieldFrame();
        else await new Promise((res) => setTimeout(res, 0));
      }
      samples.push({ run: r + 1, floors, steps, lostTo });
    }
    const avgFloor = Math.round(samples.reduce((s, x) => s + x.floors, 0) / Math.max(1, samples.length));
    const bestFloor = Math.max(0, ...samples.map((x) => x.floors));
    if (onProgress) onProgress("\u7CBE\u786E\u8BD5\u8DD1\u5B8C\u6210", 1);
    return {
      runs: samples.length,
      avgFloor,
      bestFloor,
      samples,
      ms: Math.round(performance.now() - t0)
    };
  }
  async function solveCandyRun(T, { budget = null, onProgress = null } = {}) {
    const G = T.Game, CR = T.CandyRun, C = T.CONFIG;
    if (!G || !CR || !C?.CANDY_RUN) return { error: "\u7CD6\u679C\u5DE5\u5382\u6A21\u5757\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const cfg = C.CANDY_RUN;
    const ctx = createArenaContext(T);
    let today = resolveCandyToday(T);
    if (!today) {
      if (onProgress) onProgress("\u6B63\u5728\u540C\u6B65\u4ECA\u65E5\u7CD6\u679C\u5C5E\u6027\u2026");
      await hydrateDailyCloudMeta(T, { timeoutMs: 2500 }).catch(() => {
      });
      today = resolveCandyToday(T);
    }
    const typeUnknown = !today?.type;
    const safeToday = today && today.type ? today : { day: typeof CR.dayKey === "function" ? CR.dayKey() : "", type: "normal" };
    const dayType = safeToday.type;
    const ownedAllCandy = getBattleAvailableMons(T, { mode: "battle" }).filter((m) => {
      if (!m || !m.id || m.lent) return false;
      try {
        if (typeof CR.allowed === "function" && !CR.allowed(m)) return false;
      } catch {
      }
      return true;
    });
    const ownedHighCandy = ownedAllCandy.filter((m) => (Number(m.level) || 1) >= 60);
    const owned = ownedHighCandy.length >= 6 ? ownedHighCandy : ownedAllCandy;
    if (!owned.length) return { error: "\u65E0\u53EF\u7528\u7CD6\u679C\u5DE5\u5382\u5B9D\u53EF\u68A6" };
    const chart = T.TYPE_CHART || {};
    const types = Object.keys(chart);
    const sky = types.map(() => 1);
    const floorCache = /* @__PURE__ */ new Map();
    const getFloorFighters = (f) => {
      if (floorCache.has(f)) return floorCache.get(f);
      let fl = null;
      try {
        fl = typeof CR.floorOf === "function" ? CR.floorOf(f, safeToday) : null;
      } catch {
      }
      if (!fl || !Array.isArray(fl.team) || !fl.team.length) {
        floorCache.set(f, null);
        return null;
      }
      const foes = [];
      for (let i = 0; i < fl.team.length; i++) {
        const [fid, flv] = fl.team[i];
        const fm = {
          uid: `cr_${f}_${i}_${fid}`,
          id: fid,
          level: flv || fl.level || 50,
          xp: 0,
          foe: true,
          rank: fl.rank || 0,
          statMult: fl.statMult || 1,
          hp: 1
        };
        const compiled = compileFighter(T, fm, [], null, null);
        if (compiled) foes.push(compiled);
      }
      floorCache.set(f, foes);
      return foes;
    };
    const scored = owned.map((m) => {
      const dex = G.DEX[m.id];
      const bst = dex?.stats ? Object.values(dex.stats).reduce((a, b) => a + b, 0) : 0;
      const rk = G.rankOf ? G.rankOf(m) : m.rank || 0;
      let off = 1, def = 1;
      if (dex?.types?.length && chart) {
        off = Math.max(...dex.types.map((at) => chart[at]?.[dayType] ?? 1));
        def = dex.types.reduce((acc, dt) => acc * (chart[dayType]?.[dt] ?? 1), 1);
      }
      const sc = bst * ((Number(m.level) || 1) / 100) * Math.pow(1.15, rk) * (m.shiny ? 1.15 : 1) * (off / Math.sqrt(Math.max(0.4, def)));
      return { mon: m, score: sc };
    }).sort((a, b) => b.score - a.score);
    const rules = { maxLen: 6, maxLegend: 6, maxMega: 1, maxLent: 0, uniqueSpecies: true, uniqueBySpecies: false };
    const candyCands = [
      ...scored.filter((x) => isMega(T, x.mon)).slice(0, 4),
      ...scored.filter((x) => !isMega(T, x.mon)).slice(0, 20)
    ];
    const fighterCache = /* @__PURE__ */ new Map();
    const compileAlly = (m) => {
      const k = `${m.uid}|${m.level}|${m.rank || 0}|${(m.ban || []).join(",")}`;
      if (fighterCache.has(k)) return fighterCache.get(k);
      const cp = Object.assign({}, m);
      delete cp.hp;
      delete cp.status;
      const f = compileFighter(T, cp, [], null, null);
      fighterCache.set(k, f);
      return f;
    };
    const stepMod = Number(cfg.STEP) || 5;
    const campMod = Number(cfg.CAMP) || 5;
    const evalTeam = (team, seeds = 2) => {
      const allies = team.map(compileAlly).filter(Boolean);
      if (!allies.length) return { floors: 0, steps: 0 };
      let fSum = 0, sSum = 0;
      for (let s = 0; s < seeds; s++) {
        const r = ctx.core.candyRun(allies, getFloorFighters, 1337 + s * 9973, stepMod, campMod, sky, 320);
        fSum += r.floors;
        sSum += r.steps;
      }
      return { floors: Math.round(fSum / seeds), steps: Math.round(sSum / seeds) };
    };
    let bestTeam = buildSeedTeam(T, scored, rules);
    let bestRes = evalTeam(bestTeam, 2);
    for (let slot = 0; slot < bestTeam.length; slot++) {
      if (budget) await budget.maybeYield();
      if (onProgress) onProgress(`\u7CD6\u679C\u5DE5\u5382\u5BFB\u4F18 ${slot + 1}/${bestTeam.length}\u2026`);
      for (let ci = 0; ci < candyCands.length; ci++) {
        const cand = candyCands[ci].mon;
        if (bestTeam.some((x) => x.uid === cand.uid)) continue;
        const trial = bestTeam.slice();
        trial[slot] = cand;
        if (!isValidEventTeam(T, trial, rules)) continue;
        const res = evalTeam(trial, 2);
        if (res.floors > bestRes.floors || res.floors === bestRes.floors && res.steps < bestRes.steps) {
          bestTeam = trial;
          bestRes = res;
        }
      }
    }
    const finalEv = evalTeam(bestTeam, 4);
    const predFloor = finalEv.floors;
    let rareCandies = 0;
    const sbAt = Number(cfg.SB_AT) || 10, sbEv = Number(cfg.SB_EVERY) || 10;
    const sbSlow = Number(cfg.SB_SLOW) || 30, sbSlowEv = Number(cfg.SB_SLOW_EVERY) || 20;
    for (let f = sbAt; f <= predFloor; f += f >= sbSlow ? sbSlowEv : sbEv) rareCandies++;
    const candyStops = Math.floor(predFloor / stepMod);
    const perDay = typeof CR.perDay === "function" ? Number(CR.perDay()) : Number(cfg.PER_DAY) || 1;
    const runsToday = typeof CR.runsToday === "function" ? Number(CR.runsToday()) : G.S?.candy?.day === safeToday.day ? Number(G.S?.candy?.runs) || 0 : 0;
    return {
      dayType,
      dayTypeZh: typeName(dayType),
      typeUnknown,
      predFloor,
      candyStops,
      rareCandies,
      perDay,
      runsToday,
      leftRuns: Math.max(0, perDay - runsToday),
      bestEver: typeof CR.best === "function" ? Number(CR.best()) || 0 : 0,
      teamKey: CR.TEAM_KEY || "candy",
      team: bestTeam.map((m, idx) => ({
        slot: idx + 1,
        uid: m.uid,
        id: m.id,
        name: monName(T, m.id),
        level: m.level,
        rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
        shiny: !!m.shiny
      })),
      ms: Math.round(performance.now() - t0)
    };
  }
  async function solveBlocBoss(T, { budget = null, onProgress = null } = {}) {
    const G = T.Game, BB = T.BlocBoss, C = T.CONFIG?.BLOC_BOSS || {};
    if (!G || !BB) return { error: "\u65B9\u5757\u9996\u9886\u6A21\u5757\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const teamSize = Number(C.TEAM) || 10;
    let today = resolveBlocToday(T);
    if (!today) {
      if (onProgress) onProgress("\u6B63\u5728\u540C\u6B65\u4ECA\u65E5\u65B9\u5757\u9996\u9886\u2026");
      await hydrateDailyCloudMeta(T, { timeoutMs: 2500 }).catch(() => {
      });
      today = resolveBlocToday(T);
    }
    const bossId = Number(today?.boss || today?.id || 0) || null;
    const tasteKey = today?.taste || "atk";
    const isMulti = typeof BB.isMulti === "function" ? !!BB.isMulti(tasteKey) : false;
    const ownedAllBloc = getBattleAvailableMons(T, { mode: "battle" }).filter((m) => {
      if (!m || !m.id || m.lent) return false;
      try {
        if (typeof BB.allowed === "function" && !BB.allowed(m)) return false;
      } catch {
      }
      return true;
    });
    const ownedHighBloc = ownedAllBloc.filter((m) => (Number(m.level) || 1) >= 40);
    const owned = ownedHighBloc.length >= teamSize ? ownedHighBloc : ownedAllBloc;
    if (!owned.length) return { error: "\u65E0\u53EF\u7528\u65B9\u5757\u9996\u9886\u5B9D\u53EF\u68A6" };
    const bossTypes = bossId && G.DEX[bossId]?.types ? G.DEX[bossId].types : [];
    const pool = owned.map((m) => {
      const dex = G.DEX[m.id];
      const bst = dex?.stats ? Object.values(dex.stats).reduce((a, b) => a + b, 0) : 0;
      const rk = G.rankOf ? G.rankOf(m) : m.rank || 0;
      let eff = 1;
      if (bossTypes.length && dex?.types?.length && T.TYPE_CHART) {
        eff = Math.max(...dex.types.map((at) => bossTypes.reduce((acc, dt) => acc * (T.TYPE_CHART[at]?.[dt] ?? 1), 1)));
      }
      return { mon: m, score: bst * ((Number(m.level) || 1) / 100) * Math.pow(1.15, rk) * (m.shiny ? 1.15 : 1) * Math.max(0.5, eff) };
    }).sort((a, b) => b.score - a.score);
    const rules = { maxLen: teamSize, maxLegend: teamSize, maxMega: 1, maxLent: 0, uniqueSpecies: true, uniqueBySpecies: false };
    const blocCands = [
      ...pool.filter((x) => isMega(T, x.mon)).slice(0, 4),
      ...pool.filter((x) => !isMega(T, x.mon)).slice(0, 24)
    ];
    let bestTeam = buildSeedTeam(T, pool, rules);
    const memo = /* @__PURE__ */ new Map();
    const evalTeam = (team) => {
      const key = team.map((m) => m.uid).join(",");
      if (memo.has(key)) return memo.get(key);
      let out = null;
      try {
        if (typeof BB.plan === "function") {
          const p = BB.plan(team, today);
          if (p && (Number.isFinite(Number(p.step)) || Number.isFinite(Number(p.dmg)))) {
            out = {
              native: true,
              step: Number(p.step) || 0,
              pct: Number(p.pct ?? 1),
              dmg: Math.round(Number(p.dmg || p.damage || 0)),
              got: Number(p.got) || 0,
              rb: Number(p.rb) || 0,
              raw: p
            };
          }
        }
      } catch {
      }
      if (!out) {
        const sc = team.reduce((s, m, idx) => {
          const it = pool.find((x) => x.mon.uid === m.uid);
          return s + (it ? it.score : 0) * (1.25 - idx * 0.04);
        }, 0);
        out = { native: false, step: 0, pct: 1, dmg: Math.round(sc), got: 0, rb: 0 };
      }
      memo.set(key, out);
      return out;
    };
    const cmpPlan = (a, b) => {
      if (a.step !== b.step) return a.step - b.step;
      if (Math.abs(a.pct - b.pct) > 1e-3) return b.pct - a.pct;
      return a.dmg - b.dmg;
    };
    let bestEv = evalTeam(bestTeam);
    for (let slot = 0; slot < bestTeam.length; slot++) {
      if (budget) await budget.maybeYield();
      if (onProgress) onProgress(`\u65B9\u5757\u9996\u9886 10 \u5BA0\u5BFB\u4F18 ${slot + 1}/${bestTeam.length}\u2026`);
      for (let ci = 0; ci < blocCands.length; ci++) {
        const cand = blocCands[ci].mon;
        if (bestTeam.some((m) => m.uid === cand.uid)) continue;
        const trial = bestTeam.slice();
        trial[slot] = cand;
        if (!isValidEventTeam(T, trial, rules)) continue;
        const ev = evalTeam(trial);
        if (cmpPlan(ev, bestEv) > 0) {
          bestTeam = trial;
          bestEv = ev;
        }
      }
    }
    for (let i = 0; i < Math.min(5, bestTeam.length); i++) {
      if (budget) await budget.maybeYield();
      for (let j = i + 1; j < bestTeam.length; j++) {
        const trial = bestTeam.slice();
        const tmp = trial[i];
        trial[i] = trial[j];
        trial[j] = tmp;
        const ev = evalTeam(trial);
        if (cmpPlan(ev, bestEv) > 0) {
          bestTeam = trial;
          bestEv = ev;
        }
      }
    }
    let stepLabel = `\u7B2C ${bestEv.step + 1} \u9636`;
    try {
      if (typeof BB.stepName === "function") {
        const sn = String(BB.stepName(bestEv.step, tasteKey) || "");
        if (sn && /[\u4e00-\u9fff]/.test(sn)) stepLabel = sn;
        else if (sn) stepLabel = sn.replace(/^Rang\s+/i, "\u9636\u4F4D ");
      }
    } catch {
    }
    const perDay = typeof BB.perDay === "function" ? Number(BB.perDay()) : Number(C.PER_DAY) || 2;
    const runsToday = typeof BB.runsToday === "function" ? Number(BB.runsToday()) : 0;
    return {
      bossId,
      bossName: bossId ? monName(T, bossId) : "\u4ECA\u65E5\u65B9\u5757\u9996\u9886",
      tasteKey,
      isMulti,
      native: bestEv.native,
      step: bestEv.step,
      stepLabel,
      remainPct: Math.round((bestEv.pct || 0) * 100),
      dmg: bestEv.dmg,
      score: bestEv.dmg,
      got: bestEv.got,
      rb: bestEv.rb,
      perDay,
      runsToday,
      leftRuns: Math.max(0, perDay - runsToday),
      teamKey: BB.TEAM_KEY || "bloc",
      tested: memo.size,
      team: bestTeam.map((m, idx) => ({
        slot: idx + 1,
        uid: m.uid,
        id: m.id,
        name: monName(T, m.id),
        level: m.level,
        rank: G.rankOf ? G.rankOf(m) : m.rank || 0,
        shiny: !!m.shiny,
        earlyBurst: idx < 3,
        spSec: (12 * (0.35 + 0.65 * idx / Math.max(1, teamSize))).toFixed(1)
      })),
      ms: Math.round(performance.now() - t0)
    };
  }

  // src/engine/cult-advisor.js
  var TIER_NAMES = ["\u666E\u901A", "\u5C11\u89C1", "\u7A00\u6709", "\u4F20\u8BF4", "\u81F3\u5C0A"];
  var LEGEND_CORE = {
    // T0 必满主力
    73831: { tier: "T0", base: 100, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u539F\u59CB\u56FA\u62C9\u591A" },
    73821: { tier: "T0", base: 100, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u539F\u59CB\u76D6\u6B27\u5361" },
    73841: { tier: "T0", base: 100, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u8D85\u7EA7\u70C8\u7A7A\u5750" },
    77191: { tier: "T0", base: 98, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u8D85\u7EA7\u8482\u5B89\u5E0C" },
    71501: { tier: "T0", base: 97, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u8D85\u7EA7\u8D85\u68A6X" },
    71502: { tier: "T0", base: 97, role: "T0 \u8D85\u4F20\u6838\u5FC3\xB7\u8D85\u7EA7\u8D85\u68A6Y" },
    250: { tier: "T0", base: 96, role: "T0 \u4E09\u4FEE\u4F20\u8BF4\xB7\u51E4\u738B" },
    64602: { tier: "T0", base: 96, role: "T0 \u7206\u53D1\u4F20\u8BF4\xB7\u6697\u9ED1\u914B\u96F7\u59C6" },
    483: { tier: "T0", base: 95, role: "T0 \u94A2\u9F99\u4E3B\u529B\xB7\u5E1D\u7259\u5362\u5361" },
    382: { tier: "T0", base: 95, role: "T0 \u6C34\u7CFB\u4E3B\u529B\xB7\u76D6\u6B27\u5361" },
    // T0.5 高优核心
    64601: { tier: "T0.5", base: 92, role: "T0.5 \u7279\u653B\u4F20\u8BF4\xB7\u7130\u767D\u914B\u96F7\u59C6" },
    384: { tier: "T0.5", base: 91, role: "T0.5 \u9F99\u98DE\u4E3B\u529B\xB7\u70C8\u7A7A\u5750" },
    383: { tier: "T0.5", base: 91, role: "T0.5 \u5730\u9762\u4E3B\u529B\xB7\u56FA\u62C9\u591A" },
    644: { tier: "T0.5", base: 90, role: "T0.5 \u9F99\u7535\u4E3B\u529B\xB7\u6377\u514B\u7F57\u59C6" },
    643: { tier: "T0.5", base: 90, role: "T0.5 \u9F99\u706B\u4E3B\u529B\xB7\u96F7\u5E0C\u62C9\u59C6" },
    484: { tier: "T0.5", base: 89, role: "T0.5 \u6C34\u9F99\u4E3B\u529B\xB7\u5E15\u8DEF\u5947\u4E9A" },
    487: { tier: "T0.5", base: 89, role: "T0.5 \u5E7D\u9F99\u4E3B\u529B\xB7\u9A91\u62C9\u5E1D\u7EB3" },
    48701: { tier: "T0.5", base: 90, role: "T0.5 \u8D77\u6E90\u5F62\u6001\xB7\u9A91\u62C9\u5E1D\u7EB3" },
    716: { tier: "T0.5", base: 89, role: "T0.5 \u5996\u7CBE\u4E3B\u529B\xB7\u54F2\u5C14\u5C3C\u4E9A\u65AF" },
    717: { tier: "T0.5", base: 89, role: "T0.5 \u6076\u98DE\u4E3B\u529B\xB7\u4F0A\u88F4\u5C14\u5854\u5C14" },
    150: { tier: "T0.5", base: 88, role: "T0.5 \u8D85\u80FD\u4E3B\u529B\xB7\u8D85\u68A6" },
    249: { tier: "T0.5", base: 87, role: "T0.5 \u8010\u4E45\u4F20\u8BF4\xB7\u6D1B\u5947\u4E9A" },
    493: { tier: "T0.5", base: 90, role: "T0.5 \u5168\u80FD\u77F3\u677F\xB7\u963F\u5C14\u5B99\u65AF" },
    // 边缘 T1（严格靠后，不触发留石锁）
    73811: { tier: "T1", base: 64, role: "\u8FB9\u7F18T1\xB7\u8D85\u7EA7\u62C9\u5E1D\u6B27\u65AF" },
    718: { tier: "T1", base: 64, role: "\u8FB9\u7F18T1\xB7\u57FA\u683C\u5C14\u5FB7" },
    72001: { tier: "T1", base: 64, role: "\u8FB9\u7F18T1\xB7\u89E3\u653E\u80E1\u5E15" },
    494: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1\xB7\u6BD4\u514B\u63D0\u5C3C" },
    145: { tier: "T1", base: 58, role: "\u8FB9\u7F18T1\xB7\u95EA\u7535\u9E1F" },
    146: { tier: "T1", base: 58, role: "\u8FB9\u7F18T1\xB7\u706B\u7130\u9E1F" },
    144: { tier: "T1", base: 56, role: "\u8FB9\u7F18T1\xB7\u6025\u51BB\u9E1F" },
    243: { tier: "T1", base: 56, role: "\u8FB9\u7F18T1\xB7\u96F7\u516C" },
    245: { tier: "T1", base: 56, role: "\u8FB9\u7F18T1\xB7\u6C34\u541B" },
    645: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1\xB7\u571F\u5730\u4E91" },
    64501: { tier: "T1", base: 62, role: "\u8FB9\u7F18T1\xB7\u7075\u517D\u571F\u5730\u4E91" },
    485: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1\xB7\u5E2D\u591A\u84DD\u6069" }
  };
  var MEGA_CORE = {
    72481: { tier: "T0", base: 96, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u73ED\u57FA\u62C9\u65AF" },
    72141: { tier: "T0", base: 95, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u8D6B\u62C9\u514B\u7F57\u65AF" },
    74451: { tier: "T0", base: 95, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u70C8\u54AC\u9646\u9CA8" },
    73761: { tier: "T0", base: 94, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u5DE8\u91D1\u602A" },
    74601: { tier: "T0", base: 93, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u66B4\u96EA\u738B" },
    71301: { tier: "T0", base: 93, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u66B4\u9CA4\u9F99" },
    72121: { tier: "T0", base: 92, role: "T0 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u5DE8\u94B3\u87B3\u8782" },
    72821: { tier: "T0.5", base: 90, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u6C99\u5948\u6735" },
    74751: { tier: "T0.5", base: 89, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u827E\u8DEF\u96F7\u6735" },
    70941: { tier: "T0.5", base: 89, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u803F\u9B3C" },
    70801: { tier: "T0.5", base: 88, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u5446\u58F3\u517D" },
    74481: { tier: "T0.5", base: 88, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u8DEF\u5361\u5229\u6B27" },
    73731: { tier: "T0.5", base: 87, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u66B4\u98DE\u9F99" },
    72571: { tier: "T0.5", base: 86, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u706B\u7130\u9E21" },
    72601: { tier: "T0.5", base: 86, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u5DE8\u6CBC\u602A" },
    70061: { tier: "T0.5", base: 85, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u55B7\u706B\u9F99X" },
    70062: { tier: "T0.5", base: 85, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u55B7\u706B\u9F99Y" },
    70651: { tier: "T0.5", base: 84, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u80E1\u5730" },
    71421: { tier: "T0.5", base: 84, role: "T0.5 \u6838\u5FC3Mega\xB7\u8D85\u7EA7\u5316\u77F3\u7FFC\u9F99" },
    // 边缘 T1 Mega（靠后且不锁留石）
    70031: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u5999\u86D9\u82B1" },
    70091: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u6C34\u7BAD\u9F9F" },
    73061: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u6CE2\u58EB\u53EF\u591A\u62C9" },
    71151: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u888B\u517D" },
    72541: { tier: "T1", base: 59, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u8725\u8734\u738B" },
    73591: { tier: "T1", base: 58, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u963F\u52C3\u68AD\u9C81" },
    72291: { tier: "T1", base: 56, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u9ED1\u9C81\u52A0" },
    73031: { tier: "T1", base: 56, role: "\u8FB9\u7F18T1 Mega\xB7\u8D85\u7EA7\u5927\u5634\u5A03" }
  };
  var SHINY_CORE = {
    409: { tier: "T0", base: 92, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u6218\u69CC\u9F99" },
    589: { tier: "T0", base: 91, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u9A91\u58EB\u8717\u725B" },
    471: { tier: "T0", base: 90, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u51B0\u4F0A\u5E03" },
    464: { tier: "T0", base: 90, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u8D85\u7532\u72C2\u7280" },
    637: { tier: "T0", base: 90, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u706B\u795E\u86FE" },
    534: { tier: "T0", base: 89, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u4FEE\u5EFA\u8001\u5320" },
    635: { tier: "T0", base: 89, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u4E09\u9996\u6076\u9F99" },
    149: { tier: "T0", base: 88, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u5FEB\u9F99" },
    612: { tier: "T0", base: 88, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u53CC\u65A7\u6218\u9F99" },
    530: { tier: "T0", base: 88, role: "\u95EA\u51494\u5751\u6218\u795E\xB7\u9F99\u5934\u5730\u9F20" },
    289: { tier: "T0.5", base: 86, role: "\u95EA\u5149\u9AD8\u653B\u4E3B\u529B\xB7\u8BF7\u5047\u738B" },
    609: { tier: "T0.5", base: 86, role: "\u95EA\u5149\u7279\u653B\u4E3B\u529B\xB7\u6C34\u6676\u706F\u706B\u7075" },
    462: { tier: "T0.5", base: 85, role: "\u95EA\u5149\u94A2\u7535\u4E3B\u529B\xB7\u81EA\u7206\u78C1\u602A" },
    468: { tier: "T0.5", base: 85, role: "\u95EA\u5149\u5996\u7CBE\u4E3B\u529B\xB7\u6CE2\u514B\u57FA\u65AF" },
    461: { tier: "T0.5", base: 84, role: "\u95EA\u5149\u51B0\u6076\u5FEB\u653B\xB7\u739B\u72C3\u62C9" },
    473: { tier: "T0.5", base: 84, role: "\u95EA\u5149\u51B0\u5730\u4E3B\u529B\xB7\u8C61\u7259\u732A" },
    248: { tier: "T0.5", base: 86, role: "\u95EA\u5149\u6838\u5FC3\xB7\u73ED\u57FA\u62C9\u65AF" },
    445: { tier: "T0.5", base: 86, role: "\u95EA\u5149\u6838\u5FC3\xB7\u70C8\u54AC\u9646\u9CA8" },
    376: { tier: "T0.5", base: 85, role: "\u95EA\u5149\u6838\u5FC3\xB7\u5DE8\u91D1\u602A" },
    212: { tier: "T0.5", base: 85, role: "\u95EA\u5149\u6838\u5FC3\xB7\u5DE8\u94B3\u87B3\u8782" },
    130: { tier: "T0.5", base: 84, role: "\u95EA\u5149\u6838\u5FC3\xB7\u66B4\u9CA4\u9F99" },
    658: { tier: "T0.5", base: 84, role: "\u95EA\u5149\u6C34\u6076\u4E3B\u529B\xB7\u7532\u8D3A\u5FCD\u86D9" },
    681: { tier: "T0.5", base: 85, role: "\u95EA\u5149\u94A2\u5E7D\u4E3B\u529B\xB7\u575A\u76FE\u5251\u602A" },
    474: { tier: "T0.5", base: 83, role: "\u95EA\u5149\u7279\u653B\u4E3B\u529B\xB7\u591A\u8FB9\u517DZ" },
    466: { tier: "T1", base: 62, role: "\u8FB9\u7F18T1\u95EA\xB7\u7535\u51FB\u9B54\u517D" },
    467: { tier: "T1", base: 62, role: "\u8FB9\u7F18T1\u95EA\xB7\u9E2D\u5634\u708E\u517D" },
    555: { tier: "T1", base: 62, role: "\u8FB9\u7F18T1\u95EA\xB7\u8FBE\u6469\u72D2\u72D2" },
    567: { tier: "T1", base: 60, role: "\u8FB9\u7F18T1\u95EA\xB7\u59CB\u7956\u5927\u9E1F" },
    700: { tier: "T1", base: 61, role: "\u8FB9\u7F18T1\u95EA\xB7\u4ED9\u5B50\u4F0A\u5E03" },
    103: { tier: "T1", base: 58, role: "\u8FB9\u7F18T1\u95EA\xB7\u6930\u86CB\u6811" },
    59: { tier: "T1", base: 58, role: "\u8FB9\u7F18T1\u95EA\xB7\u98CE\u901F\u72D7" }
  };
  function getGemInventory(T) {
    const gems = Object.assign({}, T.Game?.S?.under?.gems || {});
    const byTier = [0, 0, 0, 0, 0];
    let fusePairs = 0;
    for (const [k, raw] of Object.entries(gems)) {
      const n = Math.max(0, Number(raw) || 0);
      const parts = k.split(":");
      const ti = Number(parts[1]);
      if (ti >= 0 && ti < 5) byTier[ti] += n;
      if (ti === 0 || ti === 1) fusePairs += Math.floor(n / 3);
    }
    return {
      gems,
      byTier,
      fusePairs,
      shards: Number(T.Underground?.shards?.()) || Number(T.Game?.itemCount?.("event-shard")) || 0
    };
  }
  function getMonGemTier(T, m) {
    const G = T.Game;
    if (G.isSupreme && G.isSupreme(m.id)) return 4;
    if (G.isLegend && G.isLegend(m.id)) return 3;
    try {
      const ti = G.tierIndex ? Number(G.tierIndex(m.id)) : -1;
      if (ti >= 0 && ti <= 4) return ti;
    } catch {
    }
    const tk = G.tierOf ? G.tierOf(m.id)?.key : "";
    if (tk === "rare") return 2;
    if (tk === "uncommon") return 1;
    return 0;
  }
  function getRankCost(T, m) {
    const G = T.Game;
    const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
    if (rk >= 5) return null;
    const tier = getMonGemTier(T, m);
    const dex = G.DEX[m.id];
    const types = dex && dex.types || ["normal"];
    const need = rk + 1;
    return { rk, nextRk: rk + 1, tier, types, need };
  }
  function classifyCoreProfile(T, m) {
    const id = Number(m.id);
    if (LEGEND_CORE[id]) return { track: "legend", trackLabel: "\u4F20\u8BF4\u6838\u5FC3\u8F68", ...LEGEND_CORE[id] };
    if (MEGA_CORE[id]) return { track: "mega", trackLabel: "Mega \u6838\u5FC3\u8F68", ...MEGA_CORE[id] };
    if (m.shiny && SHINY_CORE[id]) return { track: "shiny", trackLabel: "\u95EA\u5149\u6218\u795E\u8F68", ...SHINY_CORE[id] };
    if (m.shiny && !(T.Game.isLegend && T.Game.isLegend(id)) && id < 1e4) {
      const seen = /* @__PURE__ */ new Set([id]);
      const queue = [id];
      while (queue.length) {
        const cur = queue.shift();
        for (const e of T.EVOLUTIONS && T.EVOLUTIONS[cur] || []) {
          const to = Number(e?.to);
          if (!to || seen.has(to)) continue;
          seen.add(to);
          if (SHINY_CORE[to]) {
            return {
              track: "shiny",
              trackLabel: "\u95EA\u5149\u80DA\u5B50\u6295\u5F71",
              tier: SHINY_CORE[to].tier,
              base: SHINY_CORE[to].base - 4,
              role: `\u8FDB\u5316\u540E\u4E3A${SHINY_CORE[to].role}`
            };
          }
          queue.push(to);
        }
      }
    }
    return null;
  }
  function checkGemAvailability(gems, types, tier, need, allowFuse = true) {
    const perType = types.map((tp) => {
      const direct2 = Math.max(0, Number(gems[`${tp}:${tier}`]) || 0);
      const fused2 = allowFuse && (tier === 1 || tier === 2) ? Math.floor(Math.max(0, Number(gems[`${tp}:${tier - 1}`]) || 0) / 3) : 0;
      return { tp, direct: direct2, fused: fused2, total: direct2 + fused2 };
    }).sort((a, b) => b.total - a.total);
    const direct = perType.reduce((s, x) => s + x.direct, 0);
    const fused = perType.reduce((s, x) => s + x.fused, 0);
    const total = direct + fused;
    const preferTip = perType.length >= 2 && perType[0].total > perType[1].total ? `\u4F18\u5148\u6D88\u8017\u5BCC\u88D5\u7684${typeName(perType[0].tp)}\u77F3\uFF0C\u4FDD\u62A4${typeName(perType[1].tp)}\u77F3` : "";
    return { direct, fused, total, perType, canAfford: total >= need, shortBy: Math.max(0, need - total), preferTip };
  }
  function deductGemsSmart(gems, perType, tier, need) {
    let rem = need;
    for (const item of perType) {
      if (rem <= 0) break;
      const k = `${item.tp}:${tier}`;
      const have = Math.max(0, Number(gems[k]) || 0);
      const take = Math.min(have, rem);
      gems[k] = have - take;
      rem -= take;
    }
    if (rem > 0 && (tier === 1 || tier === 2)) {
      for (const item of perType) {
        if (rem <= 0) break;
        const lk = `${item.tp}:${tier - 1}`;
        const haveL = Math.max(0, Number(gems[lk]) || 0);
        const canMake = Math.floor(haveL / 3);
        const takeMake = Math.min(canMake, rem);
        gems[lk] = haveL - takeMake * 3;
        rem -= takeMake;
      }
    }
  }
  async function computeCultivationPlan(T, {
    allowFuse = true,
    includeLowLv = true,
    budget = null,
    onProgress = null
  } = {}) {
    const G = T.Game;
    if (!G || !G.S) return { error: "\u6E38\u620F\u5C1A\u672A\u5C31\u7EEA" };
    const t0 = performance.now();
    const inv = getGemInventory(T);
    const focusSet = /* @__PURE__ */ new Set();
    for (const u of G.S.team || []) if (u) focusSet.add(String(u));
    for (const p of G.S.pension?.mons || []) if (p?.mon?.uid) focusSet.add(String(p.mon.uid));
    const megaZoneIds = new Set((T.LegendZones?.MEGA_ZONES || []).map((z) => String(z.id)));
    const reserveTeamRole = /* @__PURE__ */ new Map();
    for (const [etKey, arr] of Object.entries(G.S.eventTeams || {})) {
      if (!Array.isArray(arr)) continue;
      const isMegaZoneTeam = etKey.startsWith("zone:") && megaZoneIds.has(etKey.slice(5));
      const isRaidTeam = etKey.startsWith("zone:") || etKey.startsWith("league:");
      if (!isRaidTeam) continue;
      for (const u of arr) {
        if (!u) continue;
        const su = String(u);
        if (isMegaZoneTeam) reserveTeamRole.set(su, "\u8D85\u56E2\u50A8\u5907");
        else if (!reserveTeamRole.has(su)) reserveTeamRole.set(su, "\u56E2\u6218\u50A8\u5907");
      }
    }
    const autoMega = resolveDefaultMegaPrepTarget(T);
    const targetMegaId = autoMega.zoneId;
    const ctx = createArenaContext(T);
    let megaBaseRes = null;
    let megaBestTeam = [];
    if (targetMegaId) {
      if (onProgress) onProgress(`\u6B63\u5728\u5339\u914D\u4E0B\u671F\u8D85\u56E2 ${monName(T, targetMegaId)} \u771F\u5B9E\u4E3B\u529B\u2026`);
      try {
        megaBaseRes = await huntRaidTeam(ctx, targetMegaId, targetMegaId, 6, {
          includeLend: true,
          quick: true,
          finalRuns: 32,
          budget
        });
        if (megaBaseRes && megaBaseRes.team) megaBestTeam = megaBaseRes.team;
      } catch {
      }
    }
    const owned = (typeof G.ownedMons === "function" ? G.ownedMons() : G.S.mons || []).filter((m) => m && m.id && !m.lent);
    const r5ByType = /* @__PURE__ */ Object.create(null);
    for (const m of owned) {
      const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
      if (rk >= 5) {
        for (const tp of G.DEX[m.id]?.types || []) r5ByType[tp] = (r5ByType[tp] || 0) + 1;
      }
    }
    const megaTeamUids = new Set(megaBestTeam.map((m) => String(m.uid)));
    const candidates = [];
    const bestBySpecies = /* @__PURE__ */ new Map();
    for (const m of owned) {
      const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
      if (rk >= 5) continue;
      if (!includeLowLv && (Number(m.level) || 1) < 100) continue;
      let profile = classifyCoreProfile(T, m);
      const inMegaNeed = megaBaseRes && megaBaseRes.winRate < 0.92 && megaTeamUids.has(String(m.uid));
      const resRole = reserveTeamRole.get(String(m.uid)) || "";
      const isDeepInvested = (Number(m.level) || 1) >= 80 && (rk >= 4 || rk >= 3 && (!!resRole || m.shiny));
      const isReserveHigh = !!resRole && rk >= 2 && (Number(m.level) || 1) >= 80;
      if (!profile && !inMegaNeed && !isDeepInvested && !isReserveHigh) continue;
      if (!profile) {
        if (inMegaNeed) {
          profile = { track: "mega_need", trackLabel: "\u8D85\u56E2\u7834\u5C40\u521A\u9700", tier: "T0.5", base: 88, role: "\u4E0B\u671F\u8D85\u56E2\u771F\u5B9E\u9996\u53D1" };
        } else if (rk >= 4) {
          profile = { track: "r4_finish", trackLabel: resRole || "R4\u51B2R5\u6536\u5B98", tier: "T0.5", base: resRole === "\u8D85\u56E2\u50A8\u5907" ? 90 : 87, role: `${resRole || "\u76D2\u5185\u9AD8\u9636\u4E3B\u529B"}\u5DF2\u6295\u5165 R4\uFF0C\u4E34\u95E8\u4E00\u811A\u51B2 R5 \u6BD5\u4E1A` };
        } else {
          profile = { track: "reserve_team", trackLabel: resRole || "\u50A8\u5907\u4E3B\u529B", tier: "T0.5", base: 84, role: `${resRole || "\u50A8\u5907\u4E3B\u529B"}\u9AD8\u9636\u57F9\u517B\u4E2D\uFF08R${rk}\u2192R${rk + 1}\uFF09` };
        }
      }
      const spKey = String(m.id);
      const rankScore = rk * 1e3 + (m.shiny ? 200 : 0) + (Number(m.level) || 1);
      const prev = bestBySpecies.get(spKey);
      if (!prev || rankScore > prev.rankScore) {
        bestBySpecies.set(spKey, { mon: m, profile, resRole, rankScore });
      }
    }
    for (const v of bestBySpecies.values()) candidates.push(v);
    const port = createSimPort(T);
    const themes = T.CONFIG?.UNDERGROUND?.THEMES || [];
    const themeByKey = Object.fromEntries(themes.map((t) => [t.key, t]));
    const atlas = compute12ThemeAtlas(T, owned);
    const weakSet = new Set(atlas.weakThemes || []);
    const allStarts = typeof T.Underground?.starts === "function" ? T.Underground.starts() : [1, ...T.CONFIG?.UNDERGROUND?.START_FLOORS || [25, 50, 75, 100, 150]];
    const evalStart = allStarts.length ? Math.max(...allStarts) : 1;
    const crnSeeds = ["cult.crn.0", "cult.crn.1", "cult.crn.2"];
    const ugJob = {};
    const topOwnMates = owned.filter((m) => (Number(m.level) || 1) >= 80).sort((a, b) => (G.rankOf?.(b) || 0) * 100 + (b.shiny ? 30 : 0) - ((G.rankOf?.(a) || 0) * 100 + (a.shiny ? 30 : 0)));
    function pickBestThemeFor(m) {
      const cov = atlas.monCoverage.get(String(m.uid));
      if (cov) {
        const weakHit = (cov.mainThemes || []).find((k) => weakSet.has(k));
        if (weakHit && themeByKey[weakHit]) return themeByKey[weakHit];
        if (cov.mainThemes?.[0] && themeByKey[cov.mainThemes[0]]) return themeByKey[cov.mainThemes[0]];
        if (cov.subThemes?.[0] && themeByKey[cov.subThemes[0]]) return themeByKey[cov.subThemes[0]];
      }
      const types = G.DEX[m.id]?.types || [];
      const chart = T.TYPE_CHART || {};
      let bestTh = themes[0], bestFit = -1;
      for (const th of themes) {
        let fit = 0;
        for (const mt of types) {
          for (const tt of th.types || []) fit += chart[mt]?.[tt] ?? 1;
        }
        if (fit > bestFit) {
          bestFit = fit;
          bestTh = th;
        }
      }
      return bestTh;
    }
    const scored = [];
    for (let i = 0; i < candidates.length; i++) {
      if (budget) await budget.maybeYield();
      const { mon: m, profile, resRole } = candidates[i];
      const cost = getRankCost(T, m);
      if (!cost) continue;
      const isCoreHigh = profile.tier === "T0" || profile.tier === "T0.5";
      const isFocus9 = focusSet.has(String(m.uid));
      const cov = atlas.monCoverage.get(String(m.uid)) || { mainThemes: [], subThemes: [] };
      const mainThemeList = cov.mainThemes || [];
      const subThemeList = cov.subThemes || [];
      const weakCover = [...mainThemeList, ...subThemeList].filter((k) => weakSet.has(k));
      let raidDelta = 0;
      let raidNote = "";
      if (megaBaseRes && megaBaseRes.arena && megaTeamUids.has(String(m.uid)) && megaBaseRes.winRate < 0.95) {
        const upTeam = megaBestTeam.map((x) => x.uid === m.uid ? Object.assign({}, x, { rank: cost.nextRk }) : x);
        const nextRes = megaBaseRes.arena.evaluate(upTeam, 32, "final");
        raidDelta = Math.max(0, nextRes.winRate - megaBaseRes.winRate);
        if (raidDelta >= 0.03) {
          raidNote = `${monName(T, targetMegaId)} \u80DC\u7387 ${Math.round(megaBaseRes.winRate * 100)}%\u2192${Math.round(nextRes.winRate * 100)}%`;
        }
      }
      let ugFloorDelta = 0;
      let ugNote = "";
      if (port && port.ugSim && isCoreHigh && i < 22) {
        const bestTh = pickBestThemeFor(m);
        const thInfo = bestTh ? atlas.byTheme[bestTh.key] : null;
        const thMates = (thInfo?.main || []).filter((x) => x.uid !== m.uid && x.id !== m.id).slice(0, 2);
        const mates = thMates.length === 2 ? thMates : topOwnMates.filter((x) => x.uid !== m.uid && x.id !== m.id).slice(0, 2);
        if (bestTh && mates.length === 2) {
          const upMon = Object.assign({}, m, { rank: cost.nextRk });
          let f0Sum = 0, f1Sum = 0, cnt = 0;
          for (const sd of crnSeeds) {
            const s0 = port.ugSim([m, ...mates], bestTh, evalStart, sd, ugJob, true, true);
            const s1 = port.ugSim([upMon, ...mates], bestTh, evalStart, sd, ugJob, true, true);
            if (s0 && s1) {
              f0Sum += s0.floors || 0;
              f1Sum += s1.floors || 0;
              cnt++;
            }
          }
          if (cnt > 0) {
            const avg0 = Math.round(f0Sum / cnt);
            const avg1 = Math.round(f1Sum / cnt);
            ugFloorDelta = Math.max(0, avg1 - avg0);
            if (ugFloorDelta >= 2) {
              ugNote = `${themeName(bestTh.key)}\u77FF ${evalStart}F \u5747\u63A8 +${ugFloorDelta}F (${avg0}\u2192${avg1}F)`;
            }
          }
        }
      }
      const multiThemeBonus = Math.min(18, mainThemeList.length * 4.5 + subThemeList.length * 1.5);
      const weakGapBonus = weakCover.length ? Math.min(10, weakCover.length * 5) : 0;
      const focusR5Mult = cost.rk === 4 ? 1.38 : cost.rk === 3 ? 1.26 : cost.rk === 2 ? 1.15 : cost.rk === 1 ? 1.07 : 1;
      const tierOrderWeight = profile.tier === "T0" ? 1.15 : profile.tier === "T0.5" ? 1 : 0.62;
      const minSat = Math.min(...cost.types.map((tp) => r5ByType[tp] || 0));
      const satMult = minSat >= 4 ? 0.8 : minSat >= 2 ? 0.92 : 1;
      const focus9Bonus = isFocus9 && isCoreHigh ? 8 : 0;
      const shinyBonus = m.shiny ? 6 : 0;
      const totalScore = (profile.base + raidDelta * 360 + ugFloorDelta * 2.2 + multiThemeBonus + weakGapBonus + focus9Bonus + shinyBonus) * tierOrderWeight * focusR5Mult * satMult;
      const reasons = [];
      if (raidNote) reasons.push(raidNote);
      if (ugNote) reasons.push(ugNote);
      if (mainThemeList.length >= 2) {
        reasons.push(`\u8986\u76D6 ${mainThemeList.slice(0, 3).map(themeName).join("/")}${mainThemeList.length > 3 ? ` \u7B49${mainThemeList.length}\u77FF` : " \u77FF"}\u4E3B\u529B`);
      }
      if (weakCover.length) {
        reasons.push(`\u8865\u5F3A\u77ED\u677F\u77FF\u533A\uFF08${weakCover.slice(0, 2).map(themeName).join("/")}\uFF09`);
      }
      if (cost.rk >= 3 && isCoreHigh) reasons.push(`\u96C6\u4E2D\u51B2 R5 \u5173\u952E\u9636\u6BB5\uFF08R${cost.rk}\u2192R${cost.nextRk}\uFF09`);
      else if (!reasons.length) reasons.push(profile.role);
      const tags = [profile.tier, profile.trackLabel];
      if (resRole && !tags.includes(resRole)) tags.push(resRole);
      if (isFocus9) tags.push("9\u69FD\u805A\u7126");
      scored.push({
        uid: m.uid,
        id: m.id,
        name: monName(T, m.id),
        lv: Number(m.level) || 1,
        shiny: !!m.shiny,
        tierRank: profile.tier,
        // 'T0' | 'T0.5' | 'T1'
        canLockReserve: isCoreHigh,
        // 严格仅 T0/T0.5 触发留石锁！边缘 T1 绝不锁留石！
        track: profile.track,
        role: profile.role,
        tags,
        cost,
        raidDelta,
        ugFloorDelta,
        reasons,
        score: Math.round(totalScore * 10) / 10
      });
    }
    const tierPri = { T0: 3, "T0.5": 2, T1: 1 };
    scored.sort((a, b) => tierPri[b.tierRank] - tierPri[a.tierRank] || b.score - a.score);
    const simGems = Object.assign({}, inv.gems);
    const picks = [];
    const reserves = [];
    for (const item of scored) {
      if (picks.length >= 12 && reserves.length >= 5) break;
      const avail = checkGemAvailability(simGems, item.cost.types, item.cost.tier, item.cost.need, allowFuse);
      if (avail.canAfford && picks.length < 12) {
        deductGemsSmart(simGems, avail.perType, item.cost.tier, item.cost.need);
        const reasons = item.reasons.slice();
        if (avail.preferTip) reasons.push(avail.preferTip);
        picks.push({
          ...item,
          avail,
          reasons,
          costLabel: `${TIER_NAMES[item.cost.tier]}\xB7${item.cost.types.map(typeName).join("/")} \xD7${item.cost.need}`
        });
      } else if (!avail.canAfford && item.canLockReserve && reserves.length < 5) {
        const lockAmount = Math.min(avail.total, item.cost.need);
        if (lockAmount > 0) deductGemsSmart(simGems, avail.perType, item.cost.tier, lockAmount);
        reserves.push({
          ...item,
          avail,
          needLabel: `${TIER_NAMES[item.cost.tier]}\xB7${item.cost.types.map(typeName).join("/")} \xD7${avail.shortBy}`
        });
      }
    }
    return {
      targetBossName: targetMegaId ? monName(T, targetMegaId) : "",
      targetBossStatus: autoMega.statusLabel,
      inventory: inv,
      reserves,
      picks,
      ms: Math.round(performance.now() - t0)
    };
  }

  // src/engine/world-trade-predict.js
  function pickVal(v, idx, def) {
    if (Array.isArray(v)) return Number(v[idx] != null ? v[idx] : def);
    return v != null ? Number(v) : Number(def);
  }
  function parisDayKey(ts) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(ts || Date.now()));
    } catch {
      const d = new Date(ts || Date.now());
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
  }
  function fmtClockHM(ts, steadyRef) {
    const wall = steadyRef ? Date.now() + (ts - steadyRef) : ts;
    const d = new Date(wall);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function fmtCdShort(ms) {
    const s = Math.max(0, Math.floor(ms / 1e3));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor(s % 3600 / 60);
    const ss = s % 60;
    return `${hh > 0 ? `${hh}\u65F6` : ""}${mm}\u5206${ss < 10 ? "0" : ""}${ss}\u79D2`;
  }
  function estimateTradeFee(T, c) {
    try {
      if (c && Number(c.paid) > 0) return Number(c.paid);
      const G = T && T.Game;
      const C = T && T.CONFIG;
      const fees = Array.isArray(C?.ONLINE_TRADE?.FEE) ? C.ONLINE_TRADE.FEE : [3e4, 12e4, 45e4];
      let ti = G?.tierIndex && c?.mon ? Number(G.tierIndex(c.mon.id)) : 0;
      if (ti < 0 || ti > 2) ti = 0;
      const base = Number(fees[ti]) || 3e4;
      return c?.mon?.shiny ? base * 5 : base;
    } catch {
      return 0;
    }
  }
  function calcPreTradeOdds(T, dem, startMs) {
    const C = T && T.CONFIG && T.CONFIG.WORLD_TRADE || {};
    const WT = T && T.WorldTrade;
    if (!WT) return null;
    const sa = Math.max(0, Math.min(3, Number(dem) || 0));
    const tx = pickVal(C.SHINY_TICK || [0, 20, 8, 12], sa, 0);
    if (!tx) {
      return { prob: 0, sure: false, firstMin: 0, p25: 0, p50: 0, p75: 0, dem: sa };
    }
    const tp = pickVal(C.SHINY_TICK_P || [0, 9e-3, 9e-3, 0.12], sa, 0);
    const tf = pickVal(C.SHINY_TICK_FIRST || [0, 0.06, 0.13, 0.8], sa, tp);
    const tr = C.SHINY_TICK_DECAY != null ? Number(C.SHINY_TICK_DECAY) : 0.82;
    const sure = !!pickVal(C.SHINY_SURE || [0, 0, 0, 1], sa, 0);
    const tt = pickVal(C.SHINY_TARGET || [180, 180, 90, 120], sa, 0);
    const ta = C.SHINY_AFTER != null ? Number(C.SHINY_AFTER) : 0.25;
    const lifeMin = Number(C.SHINY_LIFE) || 180;
    const minT0 = pickVal(C.SHINY_MIN || [3, 3, 3, 12], sa, 3);
    const t0Min = Math.max(minT0, tx);
    const endCut = startMs + (lifeMin - 5) * 6e4;
    const targetAt = tt ? startMs + tt * 6e4 : Infinity;
    let surv = 1;
    let m = startMs;
    let firstMin = 0;
    const pts = [];
    for (let j = 0; j < 200; j++) {
      let spd = 1;
      try {
        spd = Number(WT.speed(m)) || 1;
      } catch {
        spd = 1;
      }
      m += (j === 0 ? t0Min : tx) * 6e4 / spd;
      if (j === 0) firstMin = Math.max(1, Math.round((m - startMs) / 6e4));
      if (sure && m > Math.min(targetAt, endCut)) {
        const capMin = Math.max(1, Math.round((Math.min(targetAt, endCut) - startMs) / 6e4));
        pts.push({ min: capMin, cdf: 1 });
        surv = 0;
        break;
      }
      if (m > endCut) break;
      let pj = Math.max(tp, tf * Math.pow(tr, j)) * (m > targetAt ? ta : 1);
      pj = Math.max(0, Math.min(1, pj));
      surv *= 1 - pj;
      pts.push({ min: Math.max(1, Math.round((m - startMs) / 6e4)), cdf: 1 - surv });
    }
    const totalP = 1 - surv;
    const qMin = (q) => {
      if (!(totalP > 0) || !pts.length) return 0;
      const want = q * totalP;
      for (const pt of pts) if (pt.cdf >= want) return pt.min;
      return pts[pts.length - 1].min;
    };
    return {
      dem: sa,
      sure,
      prob: totalP,
      firstMin,
      p25: qMin(0.25),
      p50: qMin(0.5),
      p75: qMin(0.75)
    };
  }
  function mystPoolFor(T, mon) {
    try {
      const G = T && T.Game;
      const S = G && G.S;
      const EVOS = T && T.EVOLUTIONS || {};
      if (!G || !G.DEX || !mon) return [];
      const tIdx = G.tierIndex ? Number(G.tierIndex(mon.id)) : 0;
      const shinyBaseOnly = !!T?.CONFIG?.ONLINE_TRADE?.SHINY_BASE;
      const prevMap = /* @__PURE__ */ Object.create(null);
      if (shinyBaseOnly) {
        for (const [fromId, edges] of Object.entries(EVOS)) {
          for (const e of edges || []) if (e && e.to) prevMap[Number(e.to)] = Number(fromId);
        }
      }
      const ownedSet = /* @__PURE__ */ Object.create(null);
      for (const m of getAllOwnedMons(T)) {
        if (!m || !m.id || !!m.shiny !== !!mon.shiny) continue;
        const mid = Number(m.id);
        ownedSet[mid] = 1;
        try {
          const b = T.FORMS?.baseOf?.(mid);
          if (b) ownedSet[Number(b)] = 1;
        } catch {
        }
      }
      const unlockedRegs = /* @__PURE__ */ new Set();
      try {
        for (const r of T.STORY?.REGIONS || []) {
          if (!r?.key) continue;
          if (typeof G.regionUnlocked === "function" ? G.regionUnlocked(r.key) : true) unlockedRegs.add(r.key);
        }
      } catch {
      }
      const pool = [];
      for (const [k, d] of Object.entries(G.DEX)) {
        const id = Number(k);
        if (!d || d.mega || d.legendary || d.mythical || id >= 1e4) continue;
        if (shinyBaseOnly && prevMap[id]) continue;
        if (unlockedRegs.size && d.reg && !unlockedRegs.has(d.reg)) continue;
        if (G.tierIndex && Number(G.tierIndex(id)) !== tIdx) continue;
        if (G.shinyTradeOk && mon.shiny && !G.shinyTradeOk(id)) continue;
        if (mon.shiny) {
          if (ownedSet[id] || typeof G.shinyGot === "function" && G.shinyGot(id) || S?.dex?.[id]?.s || S?.dex?.[id]?.shiny) continue;
        } else if (ownedSet[id] || (S?.dex?.[id]?.n || 0) > 0) {
          continue;
        }
        pool.push(id);
      }
      return pool;
    } catch {
      return [];
    }
  }
  function getShinyMystCfg(T) {
    const m = T?.CONFIG?.WORLD_TRADE?.SHINY_MYST;
    return {
      EVERY: Array.isArray(m?.EVERY) && m.EVERY.length >= 3 ? m.EVERY.map(Number) : [7.5, 15, 10],
      FIRST: Array.isArray(m?.FIRST) && m.FIRST.length >= 2 ? m.FIRST.map(Number) : [2, 8],
      P: Array.isArray(m?.P) && m.P.length >= 2 ? m.P.map(Number) : [0.02, 0.108],
      BANDS: Array.isArray(m?.BANDS) && m.BANDS.length >= 3 ? m.BANDS : [[0.8, 1.25], [0.5, 1], [0, 0.8]],
      POP: Number(m?.POP) || 2 / 3
    };
  }
  function fnv1aHash(str) {
    let h = 2166136261;
    for (let k = 0; k < str.length; k++) h = Math.imul(h ^ str.charCodeAt(k), 16777619);
    return h >>> 0;
  }
  function mulberry32(a) {
    let t = a >>> 0;
    return () => {
      t = t + 1831565813 >>> 0;
      let r = Math.imul(t ^ t >>> 15, 1 | t);
      r ^= r + Math.imul(r ^ r >>> 7, 61 | r);
      return ((r ^ r >>> 14) >>> 0) / 4294967296;
    };
  }
  function predictActiveTradeExact(T, c) {
    if (!c || !c.world) {
      return { kind: "online", endAt: Number(c?.expires) || 0, expiresAt: Number(c?.expires) || 0 };
    }
    if (c.ready && !c.no) {
      return { kind: "match", endAt: Number(c.ready), expiresAt: Number(c.expires) || 0, myst: !!c.myst, anyId: Number(c.anyId) || 0, mb: c.mb };
    }
    if (c.no === true) {
      return { kind: "expire", endAt: Number(c.expires) || 0, expiresAt: Number(c.expires) || 0, myst: !!c.myst };
    }
    if (c.myst && c.expires) {
      if (T?.WorldTrade && typeof T.WorldTrade.mystTick === "function") {
        try {
          const x = Object.assign({}, c);
          const pool = mystPoolFor(T, c.mon);
          T.WorldTrade.mystTick(x, Number(c.expires), () => pool);
          if (x.ready) {
            return {
              kind: "match",
              endAt: Math.round(Number(x.ready)),
              expiresAt: Number(c.expires),
              myst: true,
              anyId: Number(x.anyId) || 0,
              mb: x.mb
            };
          }
          return { kind: "expire", endAt: Number(c.expires), expiresAt: Number(c.expires), myst: true };
        } catch {
        }
      }
      if (c.at) {
        const WT = T && T.WorldTrade;
        const myst = getShinyMystCfg(T);
        const cut = Number(c.expires) - 5 * 6e4;
        const segMs = (Number(c.expires) - Number(c.at)) / 3;
        const pHit = myst.P[0] + myst.P[1] * (Number(c.pop) || 0);
        for (let k = Number(c.mk) || 0, t = Number(c.mt) || Number(c.at); k < 1e3; k++) {
          const rng = mulberry32(fnv1aHash(`${c.id}:${k}`));
          const roll = rng();
          let spd = 1;
          try {
            if (WT && WT.speed) spd = Number(WT.speed(t)) || 1;
          } catch {
            spd = 1;
          }
          const seg = Math.min(2, Math.max(0, Math.floor((t - Number(c.at)) / Math.max(1, segMs))));
          const stepMin = k ? myst.EVERY[seg] : myst.FIRST[0] + (myst.FIRST[1] - myst.FIRST[0]) * rng();
          t += stepMin * 6e4 / spd;
          if (t > cut) {
            if (c.sure) return { kind: "match", endAt: Math.round(cut), expiresAt: Number(c.expires), myst: true, mb: 2 };
            return { kind: "expire", endAt: Number(c.expires), expiresAt: Number(c.expires), myst: true };
          }
          if (roll < pHit) {
            return { kind: "match", endAt: Math.round(t), expiresAt: Number(c.expires), myst: true, mb: Math.min(2, Math.max(0, Math.floor((t - Number(c.at)) / Math.max(1, segMs)))) };
          }
        }
      }
    }
    if (c.tx && c.at && c.expires) {
      const WT = T && T.WorldTrade;
      const s = Number(c.expires) - 5 * 6e4;
      let m = Number(c.at);
      const fe = c.tt ? Number(c.at) + Number(c.tt) * 6e4 : Infinity;
      for (let j = 0; j < 1e3; j++) {
        let spd = 1;
        try {
          if (WT && WT.speed) spd = Number(WT.speed(m)) || 1;
        } catch {
          spd = 1;
        }
        m += (j === 0 && c.t0 ? Number(c.t0) : Number(c.tx)) * 6e4 / spd;
        if (c.sure && m > Math.min(fe, s)) return { kind: "match", endAt: Math.round(Math.min(fe, s)), expiresAt: Number(c.expires) };
        if (m > s) return { kind: "expire", endAt: Number(c.expires), expiresAt: Number(c.expires) };
        const str = `${c.id}:${j}`;
        let h = 2166136261;
        for (let k = 0; k < str.length; k++) h = Math.imul(h ^ str.charCodeAt(k), 16777619);
        h ^= h >>> 15;
        h = Math.imul(h, 2246822507);
        h ^= h >>> 13;
        const roll = (h >>> 0) / 4294967296;
        const p = Math.max(
          Number(c.tp) || 0,
          ((c.tf != null ? Number(c.tf) : Number(c.tp)) || 0) * Math.pow(Number(c.tr) || 0, j)
        ) * (m > fe ? c.ta != null ? Number(c.ta) : 1 : 1);
        if (roll < p) return { kind: "match", endAt: Math.round(m), expiresAt: Number(c.expires) };
      }
    }
    return { kind: "expire", endAt: Number(c.expires) || 0, expiresAt: Number(c.expires) || 0 };
  }
  function predictWorldOutsMap(T, outs) {
    const map = /* @__PURE__ */ Object.create(null);
    if (!Array.isArray(outs) || !outs.length) return map;
    const now = getClockNow(T);
    const today = parisDayKey(now);
    const G = T && T.Game;
    const S = G && G.S;
    const WT = T && T.WorldTrade;
    let caps = [5, 2, 1];
    try {
      const wc = WT && WT.caps ? WT.caps() : null;
      if (Array.isArray(wc) && wc.length >= 3) caps = [Number(wc[0]) || 5, Number(wc[1]) || 2, Number(wc[2]) || 1];
    } catch {
    }
    let usedToday = [0, 0, 0];
    try {
      if (S?.worldReset1912 && S.worldDay && S.worldDay.d >= today && Array.isArray(S.worldDay.ns)) {
        usedToday = [Number(S.worldDay.ns[0]) || 0, Number(S.worldDay.ns[1]) || 0, Number(S.worldDay.ns[2]) || 0];
      } else if (WT && WT.day) {
        const wd = WT.day();
        if (wd && Array.isArray(wd.ns)) usedToday = [Number(wd.ns[0]) || 0, Number(wd.ns[1]) || 0, Number(wd.ns[2]) || 0];
      }
    } catch {
    }
    const list = outs.map((c, idx) => {
      const key = String(c.id || `main_${idx}`);
      const eta = predictActiveTradeExact(T, c);
      map[key] = eta;
      return { key, c, eta };
    });
    const byDayUsed = /* @__PURE__ */ Object.create(null);
    byDayUsed[today] = usedToday.slice();
    list.filter((x) => x.c?.world && x.c?.mon?.shiny && x.eta.kind === "match").sort((a, b) => (a.eta.endAt || 0) - (b.eta.endAt || 0)).forEach((x) => {
      const dayK = parisDayKey(x.eta.endAt || now);
      if (!byDayUsed[dayK]) byDayUsed[dayK] = [0, 0, 0];
      const ti = G?.tierIndex ? Number(G.tierIndex(x.c.mon.id)) : 0;
      if (ti < 0 || ti > 2) return;
      if (byDayUsed[dayK][ti] >= caps[ti]) x.eta.capOut = true;
      else byDayUsed[dayK][ti]++;
    });
    return map;
  }
  function getActiveTradeSummaries(T) {
    const G = T && T.Game;
    const S = G && G.S;
    if (!S) return [];
    const rawOuts = [];
    if (S.tradeOut && S.tradeOut.mon) rawOuts.push(S.tradeOut);
    if (Array.isArray(S.worldOuts)) {
      for (const w of S.worldOuts) if (w && w.mon) rawOuts.push(w);
    }
    if (!rawOuts.length) return [];
    const now = getClockNow(T);
    const etaMap = predictWorldOutsMap(T, rawOuts);
    return rawOuts.map((c, idx) => {
      const tid = String(c.id || `main_${idx}`);
      const eta = etaMap[tid] || predictActiveTradeExact(T, c);
      const paid = estimateTradeFee(T, c);
      const giveName = monName(T, c.mon.id) + (c.mon.shiny ? "\u2726" : "");
      const predAnyId = Number(eta.anyId) || Number(c.anyId) || 0;
      const wantId = c.want || predAnyId || 0;
      const wantName = c.myst ? predAnyId ? `\u795E\u79D8\u4EA4\u6362\uFF08\u9884\u8BA1 ${monName(T, predAnyId)}${c.mon.shiny ? "\u2726" : ""}\uFF09` : "\u795E\u79D8\u4EA4\u6362" : wantId ? monName(T, wantId) + (c.mon.shiny ? "\u2726" : "") : "\u4EFB\u610F\u7B49\u4EF7\u76EE\u6807";
      const targetTs = eta.kind === "match" ? eta.endAt : eta.expiresAt;
      const leftMs = Math.max(0, (Number(targetTs) || 0) - now);
      return {
        tid,
        raw: c,
        giveName,
        wantName,
        lv: Number(c.mon.level) || 1,
        myst: !!c.myst,
        mystAnyId: predAnyId,
        mystBand: eta.mb != null ? Number(eta.mb) : null,
        world: !!c.world,
        paid,
        etaKind: eta.kind,
        capOut: !!eta.capOut,
        endAt: eta.endAt || 0,
        expiresAt: eta.expiresAt || Number(c.expires) || 0,
        leftMs,
        cdTxt: leftMs <= 0 ? "\u5373\u5C06\u7ED3\u7B97" : fmtCdShort(leftMs),
        clockHM: targetTs > now ? fmtClockHM(targetTs, now) : ""
      };
    });
  }

  // src/engine/mega-and-trade.js
  var RARE_WEATHER_SET = /* @__PURE__ */ new Set(["rain", "storm", "fog", "sun", "snow", "blizzard", "sand", "sandstorm", "wind", "gale"]);
  var TRADE_CORE_LINES = [
    // 核心 Mega 进化终态线（权重最高）
    { finalId: 248, tag: "\u6838\u5FC3Mega\xB7\u73ED\u57FA\u62C9\u65AF", pri: 100 },
    { finalId: 214, tag: "\u6838\u5FC3Mega\xB7\u8D6B\u62C9\u514B\u7F57\u65AF", pri: 98 },
    { finalId: 445, tag: "\u6838\u5FC3Mega\xB7\u70C8\u54AC\u9646\u9CA8", pri: 98 },
    { finalId: 376, tag: "\u6838\u5FC3Mega\xB7\u5DE8\u91D1\u602A", pri: 97 },
    { finalId: 212, tag: "\u6838\u5FC3Mega\xB7\u5DE8\u94B3\u87B3\u8782", pri: 96 },
    { finalId: 130, tag: "\u6838\u5FC3Mega\xB7\u66B4\u9CA4\u9F99", pri: 96 },
    { finalId: 460, tag: "\u6838\u5FC3Mega\xB7\u66B4\u96EA\u738B", pri: 95 },
    { finalId: 282, tag: "\u6838\u5FC3Mega\xB7\u6C99\u5948\u6735", pri: 94 },
    { finalId: 475, tag: "\u6838\u5FC3Mega\xB7\u827E\u8DEF\u96F7\u6735", pri: 93 },
    { finalId: 94, tag: "\u6838\u5FC3Mega\xB7\u803F\u9B3C", pri: 93 },
    { finalId: 80, tag: "\u6838\u5FC3Mega\xB7\u5446\u58F3\u517D", pri: 92 },
    { finalId: 448, tag: "\u6838\u5FC3Mega\xB7\u8DEF\u5361\u5229\u6B27", pri: 92 },
    { finalId: 373, tag: "\u6838\u5FC3Mega\xB7\u66B4\u98DE\u9F99", pri: 91 },
    { finalId: 257, tag: "\u6838\u5FC3Mega\xB7\u706B\u7130\u9E21", pri: 90 },
    { finalId: 260, tag: "\u6838\u5FC3Mega\xB7\u5DE8\u6CBC\u602A", pri: 90 },
    { finalId: 6, tag: "\u6838\u5FC3Mega\xB7\u55B7\u706B\u9F99", pri: 89 },
    { finalId: 65, tag: "\u6838\u5FC3Mega\xB7\u80E1\u5730", pri: 88 },
    { finalId: 142, tag: "\u6838\u5FC3Mega\xB7\u5316\u77F3\u7FFC\u9F99", pri: 87 },
    { finalId: 3, tag: "\u6838\u5FC3Mega\xB7\u5999\u86D9\u82B1", pri: 86 },
    { finalId: 9, tag: "\u6838\u5FC3Mega\xB7\u6C34\u7BAD\u9F9F", pri: 86 },
    { finalId: 306, tag: "\u6838\u5FC3Mega\xB7\u6CE2\u58EB\u53EF\u591A\u62C9", pri: 85 },
    { finalId: 115, tag: "\u6838\u5FC3Mega\xB7\u888B\u517D", pri: 84 },
    { finalId: 254, tag: "\u6838\u5FC3Mega\xB7\u8725\u8734\u738B", pri: 84 },
    { finalId: 359, tag: "\u6838\u5FC3Mega\xB7\u963F\u52C3\u68AD\u9C81", pri: 83 },
    // 常规闪光 4 坑战神 & 团战/糖果高频主力
    { finalId: 409, tag: "4\u5751\u6218\u795E\xB7\u6218\u69CC\u9F99", pri: 94 },
    { finalId: 589, tag: "4\u5751\u6218\u795E\xB7\u9A91\u58EB\u8717\u725B", pri: 93 },
    { finalId: 471, tag: "4\u5751\u6218\u795E\xB7\u51B0\u4F0A\u5E03", pri: 92 },
    { finalId: 464, tag: "4\u5751\u6218\u795E\xB7\u8D85\u7532\u72C2\u7280", pri: 92 },
    { finalId: 637, tag: "4\u5751\u6218\u795E\xB7\u706B\u795E\u86FE", pri: 92 },
    { finalId: 534, tag: "4\u5751\u6218\u795E\xB7\u4FEE\u5EFA\u8001\u5320", pri: 91 },
    { finalId: 635, tag: "4\u5751\u6218\u795E\xB7\u4E09\u9996\u6076\u9F99", pri: 91 },
    { finalId: 149, tag: "4\u5751\u6218\u795E\xB7\u5FEB\u9F99", pri: 90 },
    { finalId: 612, tag: "4\u5751\u6218\u795E\xB7\u53CC\u65A7\u6218\u9F99", pri: 90 },
    { finalId: 530, tag: "4\u5751\u6218\u795E\xB7\u9F99\u5934\u5730\u9F20", pri: 90 },
    { finalId: 289, tag: "\u56E2\u6218\u9AD8\u653B\xB7\u8BF7\u5047\u738B", pri: 89 },
    { finalId: 609, tag: "\u9AD8\u7279\u653B\xB7\u6C34\u6676\u706F\u706B\u7075", pri: 89 },
    { finalId: 462, tag: "\u94A2\u7535\u4E3B\u529B\xB7\u81EA\u7206\u78C1\u602A", pri: 88 },
    { finalId: 468, tag: "\u5996\u7CBE\u4E3B\u529B\xB7\u6CE2\u514B\u57FA\u65AF", pri: 88 },
    { finalId: 461, tag: "\u51B0\u6076\u5FEB\u653B\xB7\u739B\u72C3\u62C9", pri: 87 },
    { finalId: 473, tag: "\u51B0\u5730\u4E3B\u529B\xB7\u8C61\u7259\u732A", pri: 87 },
    { finalId: 466, tag: "\u7535\u7CFB\u4E3B\u529B\xB7\u7535\u51FB\u9B54\u517D", pri: 86 },
    { finalId: 467, tag: "\u706B\u7CFB\u4E3B\u529B\xB7\u9E2D\u5634\u708E\u517D", pri: 86 },
    { finalId: 555, tag: "\u706B\u7CFB\u7206\u53D1\xB7\u8FBE\u6469\u72D2\u72D2", pri: 86 },
    { finalId: 567, tag: "\u5CA9\u98DE\u9AD8\u653B\xB7\u59CB\u7956\u5927\u9E1F", pri: 85 },
    { finalId: 571, tag: "\u6076\u7CFB\u4E3B\u529B\xB7\u7D22\u7F57\u4E9A\u514B", pri: 85 },
    { finalId: 134, tag: "\u6C34\u7CFB\u8010\u4E45\xB7\u6C34\u4F0A\u5E03", pri: 84 },
    { finalId: 196, tag: "\u8D85\u80FD\u7279\u653B\xB7\u592A\u9633\u4F0A\u5E03", pri: 84 },
    { finalId: 700, tag: "\u5996\u7CBE\u7279\u653B\xB7\u4ED9\u5B50\u4F0A\u5E03", pri: 85 },
    { finalId: 143, tag: "\u8010\u4E45\u4E3B\u529B\xB7\u5361\u6BD4\u517D", pri: 83 },
    { finalId: 350, tag: "\u6C34\u7CFB\u4E3B\u529B\xB7\u7F8E\u7EB3\u65AF", pri: 83 },
    { finalId: 706, tag: "\u9F99\u7CFB\u8010\u4E45\xB7\u9ECF\u7F8E\u9F99", pri: 83 },
    { finalId: 658, tag: "\u6C34\u6076\u9AD8\u901F\xB7\u7532\u8D3A\u5FCD\u86D9", pri: 86 },
    { finalId: 681, tag: "\u94A2\u5E7D\u4E3B\u529B\xB7\u575A\u76FE\u5251\u602A", pri: 87 },
    { finalId: 474, tag: "\u4E00\u822C\u7279\u653B\xB7\u591A\u8FB9\u517DZ", pri: 85 },
    { finalId: 59, tag: "\u706B\u7CFB\u4E3B\u529B\xB7\u98CE\u901F\u72D7", pri: 82 },
    { finalId: 103, tag: "\u8349\u8D85\u4E3B\u529B\xB7\u6930\u86CB\u6811", pri: 82 },
    { finalId: 407, tag: "\u8349\u6BD2\u7279\u653B\xB7\u7F57\u4E1D\u96F7\u6735", pri: 82 },
    { finalId: 465, tag: "\u8349\u7CFB\u4E3B\u529B\xB7\u5DE8\u8513\u85E4", pri: 81 },
    { finalId: 242, tag: "\u7279\u9632\u5899\xB7\u5E78\u798F\u86CB", pri: 80 }
  ];
  function analyzeMegaStones(T) {
    const G = T.Game, M = T.Mega, MC = T.MegaChapters, WX = T.WEATHER, DT = T.DAYTIME, ST = T.STORY;
    if (!G || !M || !G.S) {
      return { totalGems: 0, gotGems: 0, gotShiny: 0, readyNow: [], upcoming2h: [], categories: [] };
    }
    const now = getClockNow(T);
    const ownedGems = /* @__PURE__ */ new Set();
    const ownedShiny = /* @__PURE__ */ new Set();
    const gemToMega = /* @__PURE__ */ new Map();
    const gemsList = Array.isArray(M.GEMS) ? M.GEMS : Object.values(M.byKey || {});
    for (const g of gemsList) {
      const key = typeof g === "string" ? g : g.key || g.gem;
      if (!key) continue;
      if (g && typeof g === "object" && g.mega) gemToMega.set(key, Number(g.mega));
      let hasN = false, hasS = false;
      try {
        if (typeof M.found === "function") {
          hasN = !!M.found(key, false);
          hasS = !!M.found(key, true);
        }
      } catch {
      }
      if (!hasN) hasN = !!(G.S.mega?.stones?.[key] || G.S.mega?.g?.[key] || G.itemCount && G.itemCount(key) > 0);
      if (!hasS) hasS = !!G.S.mega?.s?.[key];
      if (hasN) ownedGems.add(key);
      if (hasS) ownedShiny.add(key);
    }
    const phaseKey = DT && typeof DT.phase === "function" ? DT.phase()?.key || "day" : "day";
    const dayNorm = phaseKey === "morning" ? "day" : phaseKey;
    const phaseUntil = DT && typeof DT.until === "function" ? Number(DT.until()) || now + 36e5 : now + 36e5;
    const weatherEndsAt = WX && typeof WX.endsAt === "function" ? Number(WX.endsAt()) || now + 36e5 : now + 36e5;
    function resolveNodeForPlace(rawPlace, regHint = null, chHint = null) {
      if (!ST || !Array.isArray(ST.CHAPTERS)) return { name: String(rawPlace || ""), bg: "prairie", ch: chHint ?? 0 };
      if (chHint != null && ST.CHAPTERS[chHint]) {
        const clean2 = String(rawPlace || "").replace(/^[a-z]+:/i, "").trim();
        const step = (ST.CHAPTERS[chHint].steps || []).find((s) => s && (s.name === clean2 || Array.isArray(s.areas) && s.areas.includes(clean2)));
        if (step) return Object.assign({ ch: chHint }, step);
        return { name: clean2 || ST.CHAPTERS[chHint].name, bg: "prairie", ch: chHint };
      }
      if (!rawPlace) return null;
      const clean = String(rawPlace).replace(/^[a-z]+:/i, "").trim();
      const regMatch = /^([a-z]+):/i.exec(String(rawPlace));
      const regWanted = (regMatch ? regMatch[1] : regHint || "").toLowerCase() || null;
      for (let ch = 0; ch < ST.CHAPTERS.length; ch++) {
        const c = ST.CHAPTERS[ch];
        if (!c) continue;
        if (regWanted && ST.regionOf && ST.regionOf(ch)?.key !== regWanted) continue;
        for (const step of c.steps || []) {
          if (step && (step.name === clean || Array.isArray(step.areas) && step.areas.includes(clean))) {
            return Object.assign({ ch }, step);
          }
        }
      }
      return { name: clean, bg: "prairie", ch: null };
    }
    function resolveHomeChapter(gemKey, fallbackCh) {
      try {
        if (MC && typeof MC.chapterOf === "function") {
          const c = MC.chapterOf(gemKey);
          if (Number.isFinite(Number(c)) && Number(c) >= 0) return Number(c);
        }
      } catch {
      }
      try {
        if (M && typeof M.homeOf === "function") {
          const h = M.homeOf(gemKey);
          if (h != null) {
            const ch = typeof h === "object" ? h.ch : h;
            if (Number.isFinite(Number(ch)) && Number(ch) >= 0) return Number(ch);
          }
        }
      } catch {
      }
      return fallbackCh != null && Number.isFinite(Number(fallbackCh)) ? Number(fallbackCh) : null;
    }
    function predictMegaDrops(tag, gemKeys, rate, fromPity, startCount, dryInit, shinyRate = 0.1, nsPrefix = "gem:") {
      if (!G || typeof G.fixedRoll !== "function") return { nextNormal: null, nextShiny: null, forecastTxt: "" };
      const needKeys = gemKeys.filter((k) => !ownedGems.has(k) || !ownedShiny.has(k));
      if (!needKeys.length) return { nextNormal: null, nextShiny: null, forecastTxt: "" };
      let nextNormal = null;
      let nextShiny = null;
      const simHasN = new Set(ownedGems);
      const simHasS = new Set(ownedShiny);
      const needN = needKeys.some((k) => !simHasN.has(k));
      const needS = needKeys.some((k) => !simHasS.has(k));
      let dry = Math.max(0, Number(dryInit) || 0);
      const baseRate = Math.max(1e-3, Number(rate) || 0.01);
      const pityFrom = Number(fromPity) || Math.round(1.5 / baseRate);
      const maxScan = 3e3;
      const rollNs = `${nsPrefix}${tag}`;
      const isSpot = nsPrefix === "spot:";
      for (let step = 1; step <= maxScan; step++) {
        const c = startCount + step - 1;
        const chance = Math.min(1, baseRate + Math.max(0, dry + 2 - pityFrom) * 5e-3);
        if (G.fixedRoll(rollNs, c, 0) >= chance) {
          dry++;
          continue;
        }
        dry = 0;
        const pool = gemKeys.filter((k) => !simHasN.has(k) || !simHasS.has(k));
        if (!pool.length) break;
        const picked = isSpot ? pool[0] : pool[Math.min(pool.length - 1, Math.floor(G.fixedRoll(rollNs, c, 1) * pool.length))];
        const shinyCh = isSpot ? 1 : 2;
        const isShiny = simHasN.has(picked) ? true : simHasS.has(picked) ? false : G.fixedRoll(rollNs, c, shinyCh) < shinyRate;
        if (isShiny) {
          simHasS.add(picked);
          if (nextShiny == null) nextShiny = step;
        } else {
          simHasN.add(picked);
          if (nextNormal == null) nextNormal = step;
        }
        if ((!needN || nextNormal != null) && (!needS || nextShiny != null)) break;
      }
      const parts = [];
      if (needN && nextNormal != null) parts.push(`\u5269${nextNormal}\u6B21\u77F3`);
      if (needS && nextShiny != null) parts.push(`\u5269${nextShiny}\u6B21\u95EA`);
      return { nextNormal, nextShiny, forecastTxt: parts.join(" \xB7 ") };
    }
    function predictMegaChapterBoss(key, raidObj, hasNInit, hasSInit) {
      if (!G || typeof G.fixedRoll !== "function" || hasNInit && hasSInit) {
        return { nextNormal: null, nextShiny: null, forecastTxt: "" };
      }
      const cfg = T.CONFIG?.MEGA_CHAPTER || {};
      const shinyP = Number(cfg.SHINY) || 0.2;
      const baseGem = raidObj?.gem != null ? Number(raidObj.gem) : Number(cfg.GEM) || 0.25;
      const fixedGem = raidObj?.gem != null;
      const pity = cfg.PITY || null;
      const c0 = Math.max(0, Math.floor(Number(G.S.mega?.r?.[key]) || 0));
      const dryObj = G.S.mega?.dry?.[key];
      let dryN = dryObj && Number.isFinite(Number(dryObj.n)) ? Number(dryObj.n) : c0;
      let dryS = dryObj && Number.isFinite(Number(dryObj.s)) ? Number(dryObj.s) : Math.floor(c0 * shinyP);
      let simHasN = !!hasNInit;
      let simHasS = !!hasSInit;
      let nextNormal = null;
      let nextShiny = null;
      const rollNs = `mraid:${key}`;
      for (let step = 1; step <= 600; step++) {
        const c = c0 + step - 1;
        const isShiny = !!raidObj?.shiny || simHasN || G.fixedRoll(rollNs, c, 0) < shinyP;
        let chance = baseGem;
        if (!fixedGem && pity) {
          const pe = (isShiny ? dryS : dryN) + 1;
          const from = Number(isShiny ? pity.SHINY_FROM : pity.FROM) || 0;
          const st = Number(isShiny ? pity.SHINY_STEP : pity.STEP) || 0;
          chance = Math.min(1, baseGem + Math.max(0, pe - from + 1) * st);
        }
        const hit = G.fixedRoll(rollNs, c, 1) < chance;
        const already = isShiny ? simHasS : simHasN;
        if (!already) {
          if (isShiny) dryS = hit ? 0 : dryS + 1;
          else dryN = hit ? 0 : dryN + 1;
          if (hit) {
            if (isShiny) {
              simHasS = true;
              if (nextShiny == null) nextShiny = step;
            } else {
              simHasN = true;
              if (nextNormal == null) nextNormal = step;
            }
          }
        }
        if (simHasN && simHasS) break;
      }
      const parts = [];
      if (!hasNInit && nextNormal != null) parts.push(`\u5269${nextNormal}\u573A\u77F3`);
      if (!hasSInit && nextShiny != null) parts.push(`\u5269${nextShiny}\u573A\u95EA`);
      return { nextNormal, nextShiny, forecastTxt: parts.join(" \xB7 ") };
    }
    const readyNow = [];
    const upcoming2h = [];
    const bossRows = [];
    const mcRaids = Array.isArray(MC?.RAIDS) ? MC.RAIDS : [];
    for (const r of mcRaids) {
      const key = r.key || r.gem;
      if (!key) continue;
      const hasN = ownedGems.has(key);
      const hasS = ownedShiny.has(key);
      const fullyDone = hasN && hasS;
      const ch = resolveHomeChapter(key, null);
      const placesRaw = Array.isArray(r.at) ? r.at : r.at ? [r.at] : [];
      const primaryPlace = placesRaw[0] || r.chapter || "";
      const node = resolveNodeForPlace(primaryPlace, r.reg, ch);
      let conditionMet = false;
      try {
        if (typeof MC.active === "function") conditionMet = !!MC.active(key);
        else if (typeof MC.here === "function" && ch != null) conditionMet = !!MC.here(ch);
      } catch {
      }
      if (!conditionMet && r.when && WX && typeof WX.current === "function" && node) {
        try {
          conditionMet = WX.current(node) === r.when;
        } catch {
        }
      }
      const condLabel = r.when ? `\u8D85Boss\xB7${weatherName(r.when)}` : "\u7AE0\u8282\u8D85\u7EA7Boss";
      const isRareWeather = !!(r.when && RARE_WEATHER_SET.has(r.when));
      const regPrefix = r.reg ? `${regionName(r.reg)}\xB7` : "";
      const placeObjs = (placesRaw.length ? placesRaw : [r.chapter || ""]).filter(Boolean).map((p) => {
        const zh = placeName(T, p, ch);
        return { raw: p, label: zh.startsWith(regPrefix) ? zh : regPrefix + zh, ch };
      });
      if (!fullyDone && !conditionMet && r.when && WX && typeof WX.hours === "function" && node) {
        try {
          const hrs = WX.hours(node, 4) || [];
          for (const h of hrs) {
            if (h && h.key === r.when && h.at > now && h.at - now <= 2 * 36e5 + 6e4) {
              upcoming2h.push({
                gemKey: key,
                name: r.mega ? monName(T, r.mega) : itemName(T, key),
                weather: r.when,
                weatherLabel: weatherName(r.when),
                at: h.at,
                place: placeObjs[0]?.label || "",
                missingN: !hasN,
                missingS: !hasS
              });
              break;
            }
          }
        } catch {
        }
      }
      const mcPred = fullyDone ? { nextNormal: null, nextShiny: null, forecastTxt: "" } : predictMegaChapterBoss(key, r, hasN, hasS);
      const row = {
        keys: [key],
        gemKey: key,
        megaId: Number(r.mega) || gemToMega.get(key) || 0,
        monName: r.mega ? monName(T, r.mega) : itemName(T, key),
        gemName: itemName(T, key),
        catType: "boss",
        when: r.when || "boss",
        condLabel,
        isRareWeather,
        conditionMet,
        fullyDone,
        missingN: !hasN,
        missingS: !hasS,
        nextNormal: mcPred.nextNormal,
        nextShiny: mcPred.nextShiny,
        forecastTxt: mcPred.forecastTxt,
        places: placeObjs,
        ch,
        endsAt: weatherEndsAt,
        priority: isRareWeather ? 32 : 24
      };
      bossRows.push(row);
      if (!fullyDone && conditionMet) readyNow.push(row);
    }
    function checkCondition(entry, catType, origKeys = null) {
      const keys = Array.isArray(entry.gem) ? entry.gem : [entry.gem];
      const missingN = keys.some((k) => !ownedGems.has(k));
      const missingS = keys.some((k) => !ownedShiny.has(k));
      const fullyDone = !missingN && !missingS;
      const when = entry.when || null;
      const places = Array.isArray(entry.at) ? entry.at : entry.at ? [entry.at] : [];
      const primaryPlace = places[0] || "";
      const node = resolveNodeForPlace(primaryPlace);
      const homeCh = resolveHomeChapter(keys[0], node?.ch);
      let conditionMet = !when;
      let priority = 10;
      let condLabel = "";
      let endsAt = null;
      let isRareWeather = false;
      if (when) {
        if (when === "day" || when === "night") {
          conditionMet = dayNorm === when;
          priority = 10;
          condLabel = when === "day" ? "\u767D\u5929" : "\u591C\u665A";
          endsAt = phaseUntil;
        } else {
          isRareWeather = RARE_WEATHER_SET.has(when);
          priority = isRareWeather ? 30 : 15;
          condLabel = weatherName(when);
          const curWx = WX && typeof WX.current === "function" && node ? WX.current(node) : null;
          conditionMet = curWx === when;
          endsAt = weatherEndsAt;
          if (!fullyDone && !conditionMet && isRareWeather && WX && typeof WX.hours === "function" && node) {
            try {
              const hrs = WX.hours(node, 4) || [];
              for (const h of hrs) {
                if (h && h.key === when && h.at > now && h.at - now <= 2 * 36e5 + 6e4) {
                  upcoming2h.push({
                    gemKey: keys[0],
                    name: itemName(T, keys[0]),
                    weather: when,
                    weatherLabel: condLabel,
                    at: h.at,
                    place: placeName(T, primaryPlace, homeCh),
                    missingN,
                    missingS
                  });
                  break;
                }
              }
            } catch {
            }
          }
        }
      }
      const baseId = Array.isArray(entry.fam) ? entry.fam[entry.fam.length - 1] : Array.isArray(entry.team) ? entry.team[0] : null;
      let labelName = baseId ? monName(T, baseId) : itemName(T, keys[0]);
      if (keys[0] === "charizardite-x") labelName = `${labelName}X`;
      else if (keys[0] === "charizardite-y") labelName = `${labelName}Y`;
      let pred = { nextNormal: null, nextShiny: null, forecastTxt: "" };
      let spotCooldown = null;
      let spotGap = null;
      let spotWaiting = false;
      let spotTeamNames = [];
      if (catType === "spot") {
        const tag = keys[0];
        spotGap = Math.max(1, Number(M?.SPOT_GAP) || 15);
        const curBattles = Math.max(0, Math.floor(Number(G.S?.stats?.battles) || 0));
        const lastB = Number(G.S?.mega?.qb?.[tag]);
        if (Number.isFinite(lastB) && curBattles >= lastB && curBattles - lastB < spotGap) {
          spotCooldown = spotGap - (curBattles - lastB);
        } else {
          spotCooldown = 0;
        }
        spotWaiting = !!(G.S?.mega?.wait && Object.prototype.hasOwnProperty.call(G.S.mega.wait, tag));
        if (Array.isArray(entry.team) && entry.team.length) {
          spotTeamNames = entry.team.map((id) => monName(T, id));
        }
      }
      if (!fullyDone) {
        if (catType === "drop") {
          const tag = entry.tag || (origKeys ? origKeys[0] : keys[0]);
          const rate = Number(entry.rate) || 0.01;
          const fromMap = { 0.01: 100, 0.015: 75, 0.03: 50 };
          const fromPity = fromMap[rate] ?? Math.round(1.5 / rate);
          const startN = Number(G.S.mega?.n?.[tag] || 0);
          const ndRaw = G.S.mega?.nd?.[tag];
          const dryInit = ndRaw != null && Number.isFinite(Number(ndRaw)) ? Number(ndRaw) : ownedGems.has(keys[0]) || ownedShiny.has(keys[0]) ? 0 : startN;
          pred = predictMegaDrops(tag, origKeys || keys, rate, fromPity, startN, dryInit, Number(M?.SHINY_FIRST) || 0.1);
        } else if (catType === "spot") {
          const tag = keys[0];
          const spotRate = Number(M?.SPOT_RATE) || Number(T.CONFIG?.MEGA?.SPOT_RATE) || 0.01;
          const spotPity = Number(T.CONFIG?.MEGA?.SPOT_PITY) || 35;
          const startQ = Number(G.S.mega?.q?.[tag] || 0);
          const qdRaw = G.S.mega?.qd?.[tag];
          const dryInit = qdRaw != null && Number.isFinite(Number(qdRaw)) ? Number(qdRaw) : ownedGems.has(tag) || ownedShiny.has(tag) ? 0 : startQ;
          pred = predictMegaDrops(tag, keys, spotRate, spotPity, startQ, dryInit, Number(M?.SHINY_FIRST) || 0.1, "spot:");
          const needStep = missingN ? pred.nextNormal : pred.nextShiny;
          if (needStep != null && spotGap > 0) {
            const totalBattles = (Number(spotCooldown) || 0) + Math.max(0, needStep - 1) * spotGap;
            pred.totalBattles = totalBattles;
            pred.forecastTxt = `${pred.forecastTxt}${pred.forecastTxt ? " \xB7 " : ""}\u7EA6${totalBattles}\u573A`;
          }
        }
      }
      const item = {
        keys,
        gemKey: keys[0],
        megaId: gemToMega.get(keys[0]) || Number(baseId) || 0,
        monId: Number(baseId) || 0,
        monName: labelName,
        gemName: itemName(T, keys[0]),
        catType,
        when,
        condLabel,
        isRareWeather,
        conditionMet,
        fullyDone,
        missingN,
        missingS,
        nextNormal: pred.nextNormal,
        nextShiny: pred.nextShiny,
        totalBattles: pred.totalBattles ?? null,
        forecastTxt: pred.forecastTxt,
        spotCooldown,
        spotGap,
        spotWaiting,
        spotTeamNames,
        ch: homeCh,
        places: places.map((p) => {
          const nd = resolveNodeForPlace(p);
          const pCh = nd?.ch ?? homeCh;
          return { raw: p, label: placeName(T, p, pCh), ch: pCh };
        }),
        endsAt,
        priority: catType === "spot" && !spotWaiting && Number(spotCooldown) > 0 ? Math.max(1, priority - 8) : priority
      };
      if (!fullyDone && (when && conditionMet || catType === "spot" && (conditionMet || spotWaiting))) {
        readyNow.push(item);
      }
      return item;
    }
    const dropRows = [];
    for (const d of M.DROPS || []) {
      if (Array.isArray(d.gem) && d.gem.length > 1) {
        for (const gk of d.gem) dropRows.push(checkCondition(Object.assign({}, d, { gem: gk }), "drop", d.gem));
      } else {
        dropRows.push(checkCondition(d, "drop"));
      }
    }
    const spotRows = (M.SPOTS || []).map((s) => checkCondition(s, "spot"));
    const covered = new Set([...bossRows, ...dropRows, ...spotRows].flatMap((r) => r.keys));
    const rawUgCfg = T.CONFIG?.UNDERGROUND?.MEGA_STONES;
    const ugMegaKeys = Array.isArray(rawUgCfg) ? rawUgCfg : Array.isArray(rawUgCfg?.KEYS) ? rawUgCfg.KEYS : ["aerodactylite", "steelixite", "sablenite"];
    const ugMegaSet = new Set(ugMegaKeys);
    const ugRate = Number(rawUgCfg?.RATE) || 0.1;
    const ugPityFrom = Number(rawUgCfg?.PITY?.FROM) || 10;
    const ugPityStep = Number(rawUgCfg?.PITY?.STEP) || 0.025;
    const rankGemMap = M && typeof M.RANK_GEMS === "object" && M.RANK_GEMS ? new Set(Object.values(M.RANK_GEMS)) : /* @__PURE__ */ new Set(["gardevoirite", "salamencite", "garchompite"]);
    const towerGemKey = typeof M?.TOWER_GEM === "object" ? M.TOWER_GEM?.key || "metagrossite" : M?.TOWER_GEM || "metagrossite";
    const towerNeedN = Number(M?.TOWER_GEM?.floor) || 165;
    const towerNeedS = Number(M?.TOWER_GEM?.shiny) || 200;
    const kalosDone = (() => {
      try {
        return typeof G.regionDone === "function" ? !!G.regionDone("kalos") : true;
      } catch {
        return true;
      }
    })();
    const ugOpened4 = Math.max(0, Math.floor(Number(G.S?.under?.opened?.[4]) || 0));
    const ugAnyFound = ugMegaKeys.some((k) => ownedGems.has(k) || ownedShiny.has(k));
    const ugStoneDry = Number.isFinite(Number(G.S?.under?.stoneDry)) ? Math.max(0, Math.floor(Number(G.S.under.stoneDry))) : ugAnyFound ? 0 : Math.max(0, ugOpened4 - 1);
    const ugCurProb = Math.min(1, ugRate + Math.max(0, ugStoneDry + 2 - ugPityFrom) * ugPityStep);
    const ugGeodeNextByKey = /* @__PURE__ */ new Map();
    if (kalosDone && typeof G.fixedRoll === "function") {
      const simN = new Set(ownedGems);
      const simS = new Set(ownedShiny);
      let simDry = ugStoneDry;
      const shinyFirst = Number(M?.SHINY_FIRST) || 0.1;
      for (let step = 1; step <= 400; step++) {
        const pool = ugMegaKeys.filter((k) => !(simN.has(k) && simS.has(k)));
        if (!pool.length) break;
        const idx = ugOpened4 + step - 1;
        const chance = Math.min(1, ugRate + Math.max(0, simDry + 2 - ugPityFrom) * ugPityStep);
        if (G.fixedRoll("geode4", idx, 20) >= chance) {
          simDry++;
          continue;
        }
        simDry = 0;
        const picked = pool[Math.min(pool.length - 1, Math.floor(G.fixedRoll("geode4", idx, 21) * pool.length))];
        const isSh = simN.has(picked) ? true : simS.has(picked) ? false : G.fixedRoll("geode4", idx, 22) < shinyFirst;
        const rec = ugGeodeNextByKey.get(picked) || { nextN: null, nextS: null };
        if (isSh) {
          simS.add(picked);
          if (rec.nextS == null) rec.nextS = step;
        } else {
          simN.add(picked);
          if (rec.nextN == null) rec.nextN = step;
        }
        ugGeodeNextByKey.set(picked, rec);
      }
    }
    function describeSpecialMega(key, hasN, hasS) {
      const wantShiny = hasN && !hasS;
      let goal = null;
      try {
        if (typeof M?.goalOf === "function") goal = M.goalOf(key, wantShiny);
      } catch {
      }
      if (ugMegaSet.has(key)) {
        const probPct = (ugCurProb * 100).toFixed(1).replace(/\.0$/, "");
        const predRec = ugGeodeNextByKey.get(key);
        const predParts = [];
        if (!hasN && predRec?.nextN != null) predParts.push(`\u518D\u7838${predRec.nextN}\u9897\u81F3\u5C0A\u51FA\u77F3`);
        if (!hasS && predRec?.nextS != null) predParts.push(`\u518D\u7838${predRec.nextS}\u9897\u81F3\u5C0A\u51FA\u95EA`);
        return {
          shortTag: "\u7838\u81F3\u5C0A\u6676\u6D1E",
          condLabel: "\u5730\u4E0B\u7838\u5F00\u300C\u81F3\u5C0A\u6676\u6D1E\u300D\u6982\u7387\u989D\u5916\u6389\u843D\uFF08\u5316\u77F3\u7FFC\u9F99 / \u5927\u94A2\u86C7 / \u52FE\u9B42\u773C 3 \u77F3\u5171\u4EAB\u4FDD\u5E95\uFF09",
          detail: !kalosDone ? "\u9700\u5148\u901A\u5173\u5361\u6D1B\u65AF\u5730\u533A\u540E\uFF0C\u5728\u5730\u4E0B\u300C\u6676\u6D1E\u300D\u9875\u7838\u5F00\u81F3\u5C0A\u6676\u6D1E\u624D\u4F1A\u89E6\u53D1\u6389\u843D" : `${predParts.length ? predParts.join(" \xB7 ") + " \xB7 " : ""}\u57FA\u784010%\uFF08\u8FDE\u7A7A10\u9897\u8D77+2.5%/\u9897\uFF0C\u5F53\u524D\u8FDE\u7A7A${ugStoneDry}\u9897\xB7\u51FA\u7387${probPct}%\uFF09`,
          specialJump: { screen: "underground", label: "\u53BB\u5730\u4E0B \u2197" }
        };
      }
      if (rankGemMap.has(key) || goal?.kind === "rank") {
        const curN = Number(goal?.n) || 0;
        const need = Number(goal?.need) || Number(T.CONFIG?.UNDERGROUND?.RANK_MAX) || 5;
        return {
          shortTag: `\u5347\u81F3R${need}`,
          condLabel: wantShiny ? `\u5F02\u8272\u672C\u4F53\u5347\u81F3 R${need} \u81EA\u52A8\u89E3\u9501\u95EA\u77F3` : `\u672C\u4F53\u5347\u81F3 R${need} \u89E3\u9501\uFF08\u5F02\u8272 R${need} \u5F97\u95EA\u77F3\uFF09`,
          detail: `\u5F53\u524D\u6700\u9AD8\u8FDB\u5EA6\uFF1AR${curN} / R${need}`,
          specialJump: { screen: "team", label: "\u53BB\u7CBE\u7075\u76D2 \u2197" }
        };
      }
      if (key === towerGemKey || goal?.kind === "tower") {
        const curN = Number(goal?.n) || Number(T.Tower?.top?.()) || Number(G.S?.tower?.best?.floor) || 0;
        const need = wantShiny ? towerNeedS : towerNeedN;
        return {
          shortTag: `\u5BF9\u6218\u5854${need}F`,
          condLabel: `\u5BF9\u6218\u5854\u5386\u53F2\u6700\u9AD8\u8FBE ${towerNeedN}F \u5F97\u666E\u901A\u77F3 / ${towerNeedS}F \u5F97\u95EA\u77F3`,
          detail: `\u5386\u53F2\u6700\u9AD8\u8FDB\u5EA6\uFF1A${curN} / ${need}F`,
          specialJump: { screen: "tower", label: "\u53BB\u5BF9\u6218\u5854 \u2197" }
        };
      }
      if (key === "kangaskhanite") {
        return {
          shortTag: "\u57F9\u80B2\u5C4B\u5B75\u86CB",
          condLabel: wantShiny ? "\u57F9\u80B2\u5C4B\u5B75\u51FA\u5F02\u8272\u888B\u517D\u86CB\u89E3\u9501\u95EA\u77F3" : "\u57F9\u80B2\u5C4B\u5B75\u51FA\u888B\u517D\u86CB\u89E3\u9501\uFF08\u95EA\u86CB\u5F97\u95EA\u77F3\uFF09",
          detail: "\u5728\u57F9\u80B2\u5C4B\u653E\u5165\u888B\u517D\u4EA7\u86CB\u5E76\u5B75\u5316\u5373\u53EF\u89E3\u9501\uFF08\u9700\u901A\u5173\u5361\u6D1B\u65AF\uFF09",
          specialJump: { screen: "pension", label: "\u53BB\u57F9\u80B2\u5C4B \u2197" }
        };
      }
      if (key === "audinite" || goal?.kind === "births") {
        const curN = Number(goal?.n) || Number(G.S?.mega?.au?.[wantShiny ? 1 : 0]) || 0;
        const need = Number(goal?.need) || Number(M?.NURSE_EGGS) || 25;
        return {
          shortTag: `\u52A9\u4EA7${curN}/${need}`,
          condLabel: wantShiny ? `\u5F02\u8272\u5DEE\u4E0D\u591A\u5A03\u5A03\u5728\u57F9\u80B2\u5C4B\u966A\u4F34\u5176\u4ED6\u7CBE\u7075\u4EA7\u86CB ${need} \u9897` : `\u5DEE\u4E0D\u591A\u5A03\u5A03\u5728\u57F9\u80B2\u5C4B\u966A\u4F34\u5176\u4ED6\u7CBE\u7075\u4EA7\u86CB ${need} \u9897\uFF08\u5F02\u8272\u5F97\u95EA\u77F3\uFF09`,
          detail: `\u9700\u4E0E\u5176\u4ED6\u975E\u767E\u53D8\u602A\u7CBE\u7075\u540C\u4F4F\u57F9\u80B2\u5C4B\u52A9\u4EA7 \xB7 \u5F53\u524D\u8FDB\u5EA6 ${curN}/${need} \u86CB`,
          specialJump: { screen: "pension", label: "\u53BB\u57F9\u80B2\u5C4B \u2197" }
        };
      }
      if (key === "alakazite") {
        return {
          shortTag: "\u6E38\u620F\u57CE\u63A8\u5E01\u673A",
          condLabel: "\u6E38\u620F\u57CE\u63A8\u5E01\u673A\u9876\u90E8\u4E2D\u95F4\u69FD\u6389\u843D\u81F3\u53F0\u9762\u540E\u63A8\u4E0B\u8FB9\u7F18\u83B7\u53D6",
          detail: "\u5148\u83B7\u5F97\u666E\u901A\u80E1\u5730\u77F3\uFF0C\u518D\u83B7\u5F97\u5F02\u8272\u80E1\u5730\u77F3\uFF08\u9700\u901A\u5173\u5361\u6D1B\u65AF\uFF09",
          specialJump: { screen: "casino", label: "\u53BB\u6E38\u620F\u57CE \u2197" }
        };
      }
      return {
        shortTag: "\u7279\u6B8A\u9014\u5F84",
        condLabel: "\u8FBE\u6210\u5BF9\u5E94\u91CC\u7A0B\u7891\u89E3\u9501",
        detail: "",
        specialJump: null
      };
    }
    const specialRows = [];
    for (const g of gemsList) {
      const key = typeof g === "string" ? g : g.key || g.gem;
      if (!key || covered.has(key)) continue;
      const hasN = ownedGems.has(key);
      const hasS = ownedShiny.has(key);
      const spInfo = describeSpecialMega(key, hasN, hasS);
      specialRows.push({
        keys: [key],
        gemKey: key,
        megaId: Number(g.mega) || gemToMega.get(key) || 0,
        monName: g.mega ? monName(T, g.mega) : itemName(T, key),
        gemName: itemName(T, key),
        catType: "special",
        when: null,
        shortTag: spInfo.shortTag,
        condLabel: spInfo.condLabel,
        forecastTxt: spInfo.detail,
        specialJump: spInfo.specialJump,
        isRareWeather: false,
        conditionMet: true,
        fullyDone: hasN && hasS,
        missingN: !hasN,
        missingS: !hasS,
        ch: null,
        places: [],
        endsAt: null,
        priority: 0
      });
    }
    readyNow.sort((a, b) => b.priority - a.priority || (a.missingN === b.missingN ? 0 : a.missingN ? -1 : 1));
    upcoming2h.sort((a, b) => a.at - b.at);
    const mkCat = (id, title, rows) => ({
      id,
      title,
      fullCount: rows.filter((r) => r.fullyDone).length,
      gemCount: rows.filter((r) => !r.missingN).length,
      shinyCount: rows.filter((r) => !r.missingS).length,
      total: rows.length,
      rows
    });
    return {
      totalGems: gemsList.length || 42,
      gotGems: ownedGems.size,
      gotShiny: ownedShiny.size,
      readyNow,
      upcoming2h,
      categories: [
        mkCat("boss", "\u8D85\u7EA7 Boss\uFF08\u7AE0\u8282\u5929\u6C14\uFF09", bossRows),
        mkCat("drop", "\u91CE\u751F\u6389\u843D", dropRows),
        mkCat("spot", "\u5B9A\u70B9\u4EEA\u5F0F", spotRows),
        mkCat("special", "\u7279\u6B8A\u9014\u5F84", specialRows)
      ]
    };
  }
  function analyzeShinyTrade(T) {
    const G = T.Game, C = T.CONFIG, WT = T.WorldTrade;
    if (!G || !G.S) {
      return {
        wantByTier: { rare: [], uncommon: [], common: [] },
        dexWantByTier: { rare: [], uncommon: [], common: [] },
        offerableByTier: { rare: [], uncommon: [], common: [] },
        offerable: [],
        activeOrders: [],
        caps: [5, 2, 1],
        used: [0, 0, 0],
        rem: [5, 2, 1],
        mood: { label: "\u5E73\u7A33", hot: false }
      };
    }
    const tradeCfg = C.ONLINE_TRADE || {};
    const noShiny = new Set(tradeCfg.NO_SHINY || [132]);
    const questIds = new Set(tradeCfg.QUEST || []);
    const questShinyOk = tradeCfg.QUEST_SHINY !== false;
    const prevo = G.PREVO || {};
    const baseIdOf = (rawId) => {
      const nid = Number(rawId);
      if (!nid) return 0;
      try {
        const b = T.FORMS?.baseOf?.(nid);
        if (b) return Number(b);
      } catch {
      }
      return nid;
    };
    const allOwnedPool = getAllOwnedMons(T);
    const ownedShinyBases = /* @__PURE__ */ new Set();
    const shinyBaseCounts = /* @__PURE__ */ new Map();
    for (const m of allOwnedPool) {
      if (!m || !m.shiny || m.lent) continue;
      const id = Number(m.id);
      if (!id) continue;
      const bId = baseIdOf(id);
      ownedShinyBases.add(id);
      ownedShinyBases.add(bId);
      shinyBaseCounts.set(bId, (shinyBaseCounts.get(bId) || 0) + 1);
    }
    const hasShinyDex = (id) => {
      const nid = Number(id);
      if (!nid) return false;
      if (ownedShinyBases.has(nid)) return true;
      try {
        if (typeof G.shinyGot === "function" && G.shinyGot(nid)) return true;
      } catch {
      }
      const d = G.S.dex?.[nid];
      return !!(d && (d.s || d.shiny));
    };
    const canShinyTrade = (id) => {
      if (!id || id > 1e4) return false;
      if (T.FORMS?.isForm?.(id) || T.FORMS?.isMega?.(id) || G.DEX[id]?.mega) return false;
      if (noShiny.has(id)) return false;
      if (!questShinyOk && questIds.has(id)) return false;
      if (G.isLegend && G.isLegend(id)) return false;
      if (typeof G.shinyTradeOk === "function") {
        try {
          return !!G.shinyTradeOk(id);
        } catch {
        }
      }
      return true;
    };
    function tierKeyOf(id) {
      try {
        const tk = G.tierOf ? G.tierOf(id)?.key : null;
        if (tk === "rare" || tk === "uncommon" || tk === "common") return tk;
      } catch {
      }
      return "common";
    }
    function getDescendantEvolutions(speciesId) {
      const start = baseIdOf(speciesId);
      if (!start || !G.DEX[start]) return [];
      const out = [];
      const seen = /* @__PURE__ */ new Set([start]);
      const walk = (id) => {
        const evos = T.EVOLUTIONS && T.EVOLUTIONS[id] || [];
        for (const e of evos) {
          const to = Number(e?.to);
          if (!to || to >= 1e4 || seen.has(to) || !G.DEX[to]) continue;
          seen.add(to);
          out.push(to);
          walk(to);
        }
      };
      walk(start);
      return out;
    }
    function getEvolutionChain(speciesId) {
      let cur = baseIdOf(speciesId);
      const guard = /* @__PURE__ */ new Set();
      while (prevo[cur] && !guard.has(cur)) {
        guard.add(cur);
        const from = Number(prevo[cur].from);
        if (!from || !G.DEX[from]) break;
        cur = from;
      }
      const chain = [];
      const seen = /* @__PURE__ */ new Set();
      const walk = (id) => {
        if (seen.has(id) || !G.DEX[id]) return;
        seen.add(id);
        chain.push(id);
        const evos = T.EVOLUTIONS && T.EVOLUTIONS[id] || [];
        for (const e of evos) {
          if (e && e.to && Number(e.to) < 1e4 && G.DEX[e.to]) walk(Number(e.to));
        }
      };
      walk(cur);
      return chain;
    }
    function getDirectAncestryChain(targetId) {
      const rev = [];
      const guard = /* @__PURE__ */ new Set();
      let cur = Number(targetId);
      while (cur && G.DEX[cur] && !guard.has(cur)) {
        guard.add(cur);
        rev.push(cur);
        const from = prevo[cur] ? Number(prevo[cur].from) : 0;
        if (!from || !G.DEX[from]) break;
        cur = from;
      }
      return rev.reverse();
    }
    function pickFrontMissingTradeId(speciesId) {
      const finalId = Number(speciesId);
      if (hasShinyDex(finalId)) return null;
      const direct = getDirectAncestryChain(finalId);
      const tradeable = direct.filter((id) => canShinyTrade(id));
      if (!tradeable.length) return null;
      const firstMissing = tradeable.find((id) => !hasShinyDex(id));
      if (!firstMissing) return null;
      return {
        askId: firstMissing,
        finalId,
        isPreEvo: firstMissing !== finalId,
        chain: direct
      };
    }
    const seenAsk = /* @__PURE__ */ new Set();
    const wantList = [];
    const coreFinalSet = new Set(TRADE_CORE_LINES.map((x) => x.finalId));
    for (const entry of TRADE_CORE_LINES) {
      const picked = pickFrontMissingTradeId(entry.finalId);
      if (!picked || seenAsk.has(picked.askId)) continue;
      seenAsk.add(picked.askId);
      const tierKey = tierKeyOf(picked.askId);
      wantList.push({
        askId: picked.askId,
        askName: monName(T, picked.askId),
        finalId: entry.finalId,
        finalName: monName(T, entry.finalId),
        isPreEvo: picked.isPreEvo,
        tag: entry.tag,
        pri: entry.pri,
        tierKey
      });
    }
    wantList.sort((a, b) => b.pri - a.pri || a.askId - b.askId);
    const wantByTier = {
      rare: wantList.filter((x) => x.tierKey === "rare"),
      uncommon: wantList.filter((x) => x.tierKey === "uncommon"),
      common: wantList.filter((x) => x.tierKey === "common")
    };
    const dexMissingList = [];
    const dexSeen = new Set(seenAsk);
    const allDexIds = Object.keys(G.DEX || {}).map(Number).filter((id) => id > 0 && id < 1e4).sort((a, b) => a - b);
    for (const id of allDexIds) {
      if (dexSeen.has(id) || !canShinyTrade(id) || hasShinyDex(id)) continue;
      const direct = getDirectAncestryChain(id).filter((cid) => canShinyTrade(cid));
      const front = direct.find((cid) => !hasShinyDex(cid));
      if (!front || front !== id || dexSeen.has(front)) continue;
      dexSeen.add(front);
      const fullFam = getEvolutionChain(front);
      const missingCnt = fullFam.filter((cid) => !hasShinyDex(cid)).length;
      const endId = fullFam[fullFam.length - 1] || front;
      dexMissingList.push({
        askId: front,
        askName: monName(T, front),
        finalId: endId,
        finalName: monName(T, endId),
        isPreEvo: missingCnt > 1 && endId !== front,
        missingCnt,
        tag: missingCnt > 1 ? `\u8FDB\u5316\u94FE\u53EF\u8FDE\u5F00 ${missingCnt} \u683C\u95EA\u5149\u56FE\u9274` : "\u8865\u9F50\u672A\u5F00\u95EA\u5149\u56FE\u9274",
        pri: missingCnt * 20 + (coreFinalSet.has(endId) ? 5 : 0),
        tierKey: tierKeyOf(front)
      });
    }
    dexMissingList.sort((a, b) => b.pri - a.pri || a.askId - b.askId);
    const dexWantByTier = {
      rare: dexMissingList.filter((x) => x.tierKey === "rare"),
      uncommon: dexMissingList.filter((x) => x.tierKey === "uncommon"),
      common: dexMissingList.filter((x) => x.tierKey === "common")
    };
    const nowTs = getClockNow(T);
    const busyUids = new Set([...G.S.team || []].map(String));
    for (const p of G.S.pension?.mons || []) if (p?.mon?.uid) busyUids.add(String(p.mon.uid));
    const valueBandOf = (sc) => {
      if (sc >= 2.2) return { label: "\u9AD8\u4EF7\u503C", tone: "good" };
      if (sc >= 1.1) return { label: "\u4E2D\u9AD8", tone: "accent" };
      if (sc >= 0.55) return { label: "\u4E2D\u7B49", tone: "muted" };
      return { label: "\u504F\u4F4E", tone: "warn" };
    };
    const suggestTargetsForOffer = (monObj, tk) => {
      const coreTargets = (wantByTier[tk] || []).map((x) => Object.assign({ isCore: true }, x));
      const dexTargets = (dexWantByTier[tk] || []).map((x) => Object.assign({ isCore: false }, x));
      const merged = [];
      const seenT = /* @__PURE__ */ new Set();
      for (const t of [...coreTargets, ...dexTargets]) {
        if (!t || !t.askId || t.askId === Number(monObj.id) || seenT.has(t.askId)) continue;
        seenT.add(t.askId);
        merged.push(t);
      }
      const ranked = [];
      for (const t of merged) {
        let dem = 0;
        try {
          if (WT && typeof WT.shinyDemand === "function") dem = Number(WT.shinyDemand(monObj, t.askId)) || 0;
        } catch {
        }
        if (dem <= 0) continue;
        const odds = calcPreTradeOdds(T, dem, nowTs);
        const probPct = odds?.sure ? 100 : Math.round((Number(odds?.prob) || 0) * 100);
        if (probPct < 12) continue;
        ranked.push({
          askId: t.askId,
          askName: t.askName,
          finalName: t.finalName,
          isPreEvo: !!t.isPreEvo,
          isCore: !!t.isCore,
          pri: Number(t.pri) || 0,
          dem,
          sure: !!odds?.sure,
          probPct,
          p50: Number(odds?.p50) || 0
        });
      }
      ranked.sort(
        (a, b) => (b.dem >= 2 ? 1 : 0) - (a.dem >= 2 ? 1 : 0) || (b.isCore ? 1 : 0) - (a.isCore ? 1 : 0) || b.dem - a.dem || b.probPct - a.probPct || b.pri - a.pri
      );
      return ranked.slice(0, 3);
    };
    const offerable = [];
    for (const m of G.S.mons || []) {
      if (!m || !m.shiny || m.lent || busyUids.has(String(m.uid)) || !canShinyTrade(m.id)) continue;
      if ((Number(m.rank) || 0) > 0) continue;
      if (typeof G.tradeBlock === "function") {
        try {
          if (G.tradeBlock(m)) continue;
        } catch {
        }
      }
      const baseId = baseIdOf(m.id);
      const descendants = getDescendantEvolutions(baseId);
      const missingDescendant = descendants.some((cid) => !hasShinyDex(cid));
      if (missingDescendant) continue;
      const cnt = shinyBaseCounts.get(baseId) || 0;
      const hasHigherOwned = descendants.some((cid) => (shinyBaseCounts.get(cid) || 0) > 0);
      const isCoreLine = [baseId, ...descendants].some((cid) => coreFinalSet.has(cid));
      if (cnt >= 2 || hasHigherOwned || !isCoreLine) {
        const tk = tierKeyOf(m.id);
        let shinyScore = 1;
        try {
          if (WT && typeof WT.shinyScore === "function") shinyScore = Number(WT.shinyScore(m.id)) || 1;
        } catch {
        }
        const band = valueBandOf(shinyScore);
        const suggestions = suggestTargetsForOffer(m, tk);
        const bestProb = suggestions.length ? suggestions[0].probPct : 0;
        const bestDem = suggestions.length ? suggestions[0].dem : 0;
        offerable.push({
          uid: m.uid,
          id: m.id,
          name: monName(T, m.id),
          lv: Number(m.level) || 1,
          tierKey: tk,
          dupCount: cnt,
          shinyScore: Math.round(shinyScore * 100) / 100,
          valueLabel: band.label,
          valueTone: band.tone,
          suggestions,
          bestProb,
          bestDem,
          hardToTrade: suggestions.length === 0
        });
      }
    }
    offerable.sort(
      (a, b) => b.bestDem - a.bestDem || b.bestProb - a.bestProb || b.shinyScore - a.shinyScore || b.lv - a.lv
    );
    const offerableByTier = {
      rare: offerable.filter((x) => x.tierKey === "rare"),
      uncommon: offerable.filter((x) => x.tierKey === "uncommon"),
      common: offerable.filter((x) => x.tierKey === "common")
    };
    const dayInfo = WT && typeof WT.day === "function" ? WT.day() : { ns: [0, 0, 0] };
    const caps = WT && typeof WT.caps === "function" ? WT.caps() : [5, 2, 1];
    const used = dayInfo.ns || [0, 0, 0];
    const rem = [
      Math.max(0, (caps[0] || 5) - (used[0] || 0)),
      Math.max(0, (caps[1] || 2) - (used[1] || 0)),
      Math.max(0, (caps[2] || 1) - (used[2] || 0))
    ];
    const mood = WT && typeof WT.mood === "function" ? WT.mood() : { label: "\u5E73\u7A33", hot: false };
    const todayParisKey = getDayKey(T);
    const nowDate = /* @__PURE__ */ new Date();
    const todayLocalKey = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, "0")}-${String(nowDate.getDate()).padStart(2, "0")}`;
    const fmtParisDay = (ts) => {
      try {
        return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(ts));
      } catch {
        const d = new Date(ts);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      }
    };
    const fmtLocalDay = (ts) => {
      const d = new Date(ts);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const obtainedAtOf = (m) => {
      const ts = Number(m?.caughtAt) || Number(m?.hatchedAt) || Number(m?.obtainedAt) || Number(m?.at) || 0;
      if (ts > 15e11) return ts;
      try {
        const u = String(m?.uid || "");
        if (/^[0-9a-z]{8}/i.test(u)) {
          const ce = parseInt(u.slice(0, 8), 36);
          if (ce > 15e11 && ce < Date.now() + 864e5) return ce;
        }
      } catch {
      }
      return 0;
    };
    const ledgerToday = readLedger(todayParisKey);
    const ledgerUidMap = new Map((ledgerToday?.shinies || []).map((x) => [String(x.uid), Number(x.at) || Date.now()]));
    const locLabelOf = (loc) => {
      if (loc === "pension") return "\u57F9\u80B2\u5C4B";
      if (loc === "mining" || loc === "claimable") return "\u6316\u77FF\u4E2D";
      if (loc === "trade") return "\u6302\u5355\u4E2D";
      return "";
    };
    const allShinies = [];
    const seenShinyUid = /* @__PURE__ */ new Set();
    const locByUid = /* @__PURE__ */ new Map();
    for (const m of allOwnedPool) {
      if (!m || !m.shiny || m.lent || !m.id || !G.DEX?.[m.id]) continue;
      const u = String(m.uid || `${m.id}_${allShinies.length}`);
      if (seenShinyUid.has(u)) continue;
      seenShinyUid.add(u);
      const lbl = locLabelOf(m._pdLoc);
      if (lbl) locByUid.set(u, lbl);
      allShinies.push(m);
    }
    const tierCnMap = { rare: "\u7A00\u6709", uncommon: "\u5C11\u89C1", common: "\u5E38\u89C1" };
    const todayShinies = [];
    for (const m of allShinies) {
      const u = String(m.uid || "");
      const ts = obtainedAtOf(m) || ledgerUidMap.get(u) || 0;
      const isToday = ledgerUidMap.has(u) || ts > 0 && (fmtParisDay(ts) === todayParisKey || fmtLocalDay(ts) === todayLocalKey);
      if (!isToday) continue;
      const id = Number(m.id);
      const baseId = baseIdOf(id);
      const rk = Number(G.rankOf ? G.rankOf(m) : m.rank) || 0;
      const lv = Number(m.level) || 1;
      const isLeg = !!(G.isLegend?.(id) || G.isSupreme?.(id) || G.DEX[id]?.legendary || G.DEX[id]?.mythical);
      const tk = tierKeyOf(id);
      const dupCnt = shinyBaseCounts.get(baseId) || 1;
      const descendants = getDescendantEvolutions(baseId);
      const missingEvos = descendants.filter((cid) => !hasShinyDex(cid));
      const hasHigherOwned = descendants.some((cid) => (shinyBaseCounts.get(cid) || 0) > 0);
      const isCoreLine = [baseId, ...descendants].some((cid) => coreFinalSet.has(cid));
      const locLabel = locByUid.get(u) || "";
      const isBusy = busyUids.has(u) || !!locLabel;
      let statusTag = "\u53EF\u4EA4\u6613";
      let statusTone = "good";
      if (isLeg) {
        statusTag = "\u4F20\u8BF4\u4FDD\u62A4";
        statusTone = "warn";
      } else if (missingEvos.length > 0) {
        statusTag = `\u5148\u7559\u8FDB\u5316\u5F00\u95EA\u56FE\u9274(${monName(T, missingEvos[0])})`;
        statusTone = "warn";
      } else if (rk >= 1) {
        statusTag = `\u5DF2\u5347\u9636 R${rk}`;
        statusTone = "muted";
      } else if (isBusy) {
        statusTag = locLabel || "\u7F16\u961F\u4FDD\u62A4";
        statusTone = "muted";
      } else if (isCoreLine && dupCnt <= 1 && !hasHigherOwned) {
        statusTag = "\u57F9\u517B\u6838\u5FC3\u4FDD\u62A4";
        statusTone = "warn";
      } else if (dupCnt > 1 || hasHigherOwned) {
        statusTag = dupCnt > 1 ? `\u91CD\u590D\xD7${dupCnt} \u53EF\u4EA4` : "\u5DF2\u6709\u7EC8\u6001\u95EA\xB7\u53EF\u4EA4";
        statusTone = "good";
      } else if (!isCoreLine) {
        statusTag = "\u65E0\u5F85\u5F00\u95EA\u540E\u4EE3\xB7\u53EF\u4EA4";
        statusTone = "good";
      }
      todayShinies.push({
        uid: u,
        id,
        name: monName(T, id),
        lv,
        rk,
        tierKey: tk,
        tierCn: isLeg ? "\u4F20\u8BF4" : tierCnMap[tk] || "\u5E38\u89C1",
        dupCnt,
        statusTag,
        statusTone,
        locLabel,
        isHatched: !!(m.egg || m.where === "Pension" || m.how === "egg"),
        ts
      });
    }
    todayShinies.sort((a, b) => (b.ts || 0) - (a.ts || 0) || a.id - b.id);
    const waitingShinyEggs = (G.S.pension?.eggs || []).filter((eg) => eg && (eg.so === 1 || eg.shiny === true) && G.DEX?.[eg.id]).map((eg) => ({ id: Number(eg.id), name: monName(T, eg.id) }));
    return {
      wantByTier,
      dexWantByTier,
      offerableByTier,
      offerable,
      activeOrders: Array.isArray(G.S.worldOuts) ? G.S.worldOuts : [],
      todayShinies,
      waitingShinyEggs,
      todayDateLabel: todayLocalKey,
      caps,
      used,
      rem,
      mood
    };
  }
  var EVO_SELL_KEYS = [
    "fire-stone",
    "water-stone",
    "thunder-stone",
    "leaf-stone",
    "moon-stone",
    "sun-stone",
    "shiny-stone",
    "dusk-stone",
    "dawn-stone",
    "ice-stone",
    "oval-stone",
    "link-cable",
    "soothe-bell",
    "kings-rock",
    "metal-coat",
    "dragon-scale",
    "up-grade",
    "prism-scale",
    "deep-sea-tooth",
    "deep-sea-scale",
    "shed-shell",
    "protector",
    "electirizer",
    "magmarizer",
    "reaper-cloth",
    "razor-claw",
    "razor-fang",
    "sachet",
    "whipped-dream"
  ];
  var BERRY_PROTECTED = /* @__PURE__ */ new Set(["berry-oran", "berry-pecha", "berry-sitrus", "berry-leppa", "belue-berry", "starf-berry"]);
  var BERRY_SELL_KEYS = ["enigma-berry", "razz-berry", "golden-razz-berry", "cheri-berry", "bluk-berry", "nanab-berry", "pinap-berry", "lansat-berry", "rowap-berry", "pomeg-berry"];
  function buildOneClickSellPlan(T, mode = "evo", keepEach = 1) {
    const G = T.Game;
    if (!G || !G.S) return { sell: [], keep: [], totalItems: 0, totalMoney: 0, keepEach };
    const keys = mode === "berry" ? BERRY_SELL_KEYS : EVO_SELL_KEYS;
    const sell = [];
    const keep = [];
    let totalItems = 0;
    let totalMoney = 0;
    for (const k of keys) {
      if (mode === "berry" && BERRY_PROTECTED.has(k)) continue;
      const count = typeof G.itemCount === "function" ? Number(G.itemCount(k)) || 0 : Number(G.S.items?.[k]) || 0;
      if (count <= 0) continue;
      const unitPrice = typeof G.sellPrice === "function" ? Number(G.sellPrice(k)) || 5e4 : mode === "berry" ? 15e3 : 1e5;
      const toSell = Math.max(0, count - keepEach);
      const entry = {
        key: k,
        name: itemName(T, k),
        have: count,
        sellCount: toSell,
        keepCount: count - toSell,
        subtotal: toSell * unitPrice
      };
      if (toSell > 0) {
        sell.push(entry);
        totalItems += toSell;
        totalMoney += entry.subtotal;
      } else {
        keep.push(entry);
      }
    }
    return { mode, keepEach, sell, keep, totalItems, totalMoney };
  }

  // src/engine/exp-tracker.js
  var HALF_LIFE_MS = 45e3;
  var MAX_SAMPLE_GAP_MS = 9e4;
  var _ewmaRate = 0;
  var _ewmaWeight = 0;
  var _lastSnap = null;
  function resetExpTracker() {
    _ewmaRate = 0;
    _ewmaWeight = 0;
    _lastSnap = null;
  }
  function getMainAdventureTeam(T) {
    const G = T?.Game;
    if (!G || !G.S) return [];
    const uids = Array.isArray(G.S.team) ? G.S.team : [];
    if (uids.length) {
      const byUid = /* @__PURE__ */ new Map();
      for (const m of G.S.mons || []) {
        if (m && m.uid != null) byUid.set(String(m.uid), m);
      }
      const list = [];
      for (const u of uids) {
        if (!u) continue;
        let m = null;
        try {
          if (typeof G.getMon === "function") m = G.getMon(u);
        } catch {
        }
        if (!m) m = byUid.get(String(u)) || null;
        if (m) list.push(m);
      }
      if (list.length) return list;
    }
    return typeof G.teamMons === "function" ? G.teamMons() || [] : [];
  }
  function remXpToLevel(G, mon, targetLv) {
    const curLv = Math.max(1, Number(mon.level) || 1);
    if (curLv >= targetLv) return 0;
    let need = Math.max(0, (Number(G.xpForNext(curLv, mon)) || 1) - (Number(mon.xp) || 0));
    for (let lv = curLv + 1; lv < targetLv; lv++) {
      need += Math.max(1, Number(G.xpForNext(lv, mon)) || 1);
    }
    return need;
  }
  function totalLevel100Progress(G, mon) {
    const lv = Math.max(1, Number(mon.level) || 1);
    if (lv >= 100) return { totalPct: 100, curLvPct: 100 };
    const curReq = Math.max(1, Number(G.xpForNext(lv, mon)) || 1);
    const curLvPct = Math.min(100, Math.round((Number(mon.xp) || 0) / curReq * 100));
    let earned = Number(mon.xp) || 0;
    for (let l = 1; l < lv; l++) earned += Math.max(1, Number(G.xpForNext(l, mon)) || 1);
    let total = earned + Math.max(0, curReq - (Number(mon.xp) || 0));
    for (let l = lv + 1; l < 100; l++) total += Math.max(1, Number(G.xpForNext(l, mon)) || 1);
    return {
      totalPct: Math.min(99, Math.max(1, Math.round(earned / Math.max(1, total) * 100))),
      curLvPct
    };
  }
  function getExpCandyXlXp(T) {
    try {
      const map = T?.CONFIG?.EXP_CANDIES;
      if (map && typeof map === "object") {
        let best = 0;
        for (const k of Object.keys(map)) {
          const v = Number(T?.Game?.expCandyXp?.(k)) || Number(map[k]?.xp) || 0;
          if (v > best) best = v;
        }
        if (best > 0) return best;
      }
    } catch {
    }
    return 25e4;
  }
  function computeChapterBaseXpPerHour(T) {
    const G = T.Game, A = T.Adventure, C = T.CONFIG, ST = T.STORY;
    if (!G || !A || !C || !G.S) return 0;
    const adv = G.S.adv || {};
    const ch = Number(adv.chapter) || 0;
    const speed = typeof A.speed === "function" ? Math.max(1, Number(A.speed()) || 1) : 1;
    const actionMs = (Number(C.ACTION_MS) || 2800) / speed;
    let avgFoeLv = 30;
    let avgBaseExp = Number(C.XP_BASE_REF) || 60;
    let isTrainer = false;
    const enemies = adv.battle && Array.isArray(adv.battle.enemies) ? adv.battle.enemies : null;
    if (enemies && enemies.length) {
      avgFoeLv = enemies.reduce((s, e) => s + (Number(e.level) || 30), 0) / enemies.length;
      const baseSum = enemies.reduce((s, e) => s + (Number(T.BASE_EXP?.[e.id]) || avgBaseExp), 0);
      avgBaseExp = baseSum / enemies.length;
      isTrainer = adv.battle.kind === "trainer" || adv.battle.kind === "gym";
    } else if (ST && typeof ST.bandOf === "function") {
      const band = ST.bandOf(ch);
      if (Array.isArray(band) && band.length >= 2) avgFoeLv = (band[0] + band[1]) / 2;
    }
    const winsPerLv = Number(C.XP_WINS_PER_LEVEL) || 15;
    const baseRef = Number(C.XP_BASE_REF) || 60;
    const xpLow = C.XP_LOW;
    const lowMult = xpLow && avgFoeLv < xpLow.BELOW ? 1 + (xpLow.MAX - 1) * Math.min(1, (xpLow.BELOW - avgFoeLv) / Math.max(1, xpLow.BELOW - 2)) : 1;
    const lvXp = typeof G.levelXp === "function" ? Math.max(10, Number(G.levelXp(Math.round(avgFoeLv))) || 10) : Math.max(10, Number(G.xpForNext ? G.xpForNext(Math.round(avgFoeLv)) : avgFoeLv * avgFoeLv * 10));
    let xpPerKill = lowMult * (lvXp / winsPerLv) * Math.sqrt(Math.max(1, avgBaseExp) / baseRef) * (isTrainer ? 1.5 : 1);
    let buffMult = 1;
    try {
      if (typeof G.buffMult === "function") buffMult = Number(G.buffMult("xp")) || 1;
    } catch {
    }
    xpPerKill *= buffMult;
    const team = getMainAdventureTeam(T);
    const avgTeamLv = team.length ? team.reduce((s, m) => s + (Number(m.level) || 1), 0) / team.length : avgFoeLv;
    const lvAdv = avgTeamLv - avgFoeLv;
    const stepsPerKill = lvAdv >= 15 ? 2.6 : lvAdv >= 5 ? 3.5 : lvAdv >= -3 ? 4.8 : 6.5;
    const killsPerHour = 36e5 / Math.max(900, actionMs * stepsPerKill);
    return Math.max(0, Math.round(xpPerKill * killsPerHour));
  }
  function sampleLiveXp(T, chapterBase = 0) {
    const G = T.Game, C = T.CONFIG || {};
    if (!G || !G.S) return { liveRate: 0, sampleWeight: 0 };
    const adv = G.S.adv || {};
    const team = getMainAdventureTeam(T);
    const contextKey = `${adv.chapter || 0}|${adv.zone?.id || 0}|${team.map((m) => m.uid).join(",")}`;
    const now = Date.now();
    const xpMap = {};
    for (const m of team) {
      if (!m || (Number(m.level) || 1) >= 100) continue;
      xpMap[m.uid] = { lv: Number(m.level) || 1, xp: Number(m.xp) || 0 };
    }
    if (!_lastSnap || _lastSnap.contextKey !== contextKey) {
      resetExpTracker();
      _lastSnap = { at: now, contextKey, xpMap };
      return { liveRate: 0, sampleWeight: 0 };
    }
    const dt = now - _lastSnap.at;
    if (dt >= 2500 && dt <= MAX_SAMPLE_GAP_MS) {
      const activeBonus = Number(C.XP_ACTIVE_BONUS) || 1.1;
      const buddyMult = Number(C.BUDDY_XP_MULT) || 1.3;
      const buddyUid = G.S.buddy ? String(G.S.buddy.uid) : "";
      const maxPlausibleRate = chapterBase > 0 ? chapterBase * 2.8 : Infinity;
      const perMonRates = [];
      for (let idx = 0; idx < team.length; idx++) {
        const m = team[idx];
        if (!m || !xpMap[m.uid] || !_lastSnap.xpMap[m.uid]) continue;
        const prev = _lastSnap.xpMap[m.uid];
        const cur = xpMap[m.uid];
        if (cur.lv - prev.lv >= 2) continue;
        let diff = 0;
        if (cur.lv === prev.lv) diff = cur.xp - prev.xp;
        else if (cur.lv === prev.lv + 1) diff = Math.max(0, (Number(G.xpForNext(prev.lv, m)) || 0) - prev.xp) + cur.xp;
        if (diff <= 0) continue;
        const mult = (idx === 0 ? activeBonus : 1) * (buddyUid && String(m.uid) === buddyUid ? buddyMult : 1);
        const normRate = diff / mult * (36e5 / dt);
        if (normRate > maxPlausibleRate) continue;
        perMonRates.push(normRate);
      }
      if (perMonRates.length > 0) {
        perMonRates.sort((a, b) => a - b);
        const medRate = perMonRates[Math.floor(perMonRates.length / 2)];
        const decay = Math.pow(0.5, dt / HALF_LIFE_MS);
        _ewmaRate = _ewmaWeight > 0 ? _ewmaRate * decay + medRate * (1 - decay) : medRate;
        _ewmaWeight = Math.min(1, _ewmaWeight * decay + (1 - decay));
      }
      _lastSnap = { at: now, contextKey, xpMap };
    } else if (dt > MAX_SAMPLE_GAP_MS) {
      _lastSnap = { at: now, contextKey, xpMap };
    }
    return { liveRate: Math.round(_ewmaRate), sampleWeight: _ewmaWeight };
  }
  function computeTrainDashboard(T, candyAt = 5) {
    const G = T.Game, C = T.CONFIG;
    if (!G || !G.S) return { chapterBase: 0, liveRate: 0, blendedBase: 0, rows: [] };
    const chapterBase = computeChapterBaseXpPerHour(T);
    const { liveRate, sampleWeight } = sampleLiveXp(T, chapterBase);
    const wLive = liveRate > 0 ? Math.min(0.85, sampleWeight * 0.9) : 0;
    const blendedBase = Math.round(chapterBase * (1 - wLive) + liveRate * wLive);
    const activeBonus = Number(C.XP_ACTIVE_BONUS) || 1.1;
    const buddyMult = Number(C.BUDDY_XP_MULT) || 1.3;
    const xlXp = getExpCandyXlXp(T);
    const buddyUid = G.S.buddy ? String(G.S.buddy.uid) : "";
    const team = getMainAdventureTeam(T);
    const rows = team.map((m, idx) => {
      const lv = Math.max(1, Number(m.level) || 1);
      const rk = G.rankOf ? G.rankOf(m) : Number(m.rank) || 0;
      const isBuddy = buddyUid && String(m.uid) === buddyUid;
      const mult = (idx === 0 ? activeBonus : 1) * (isBuddy ? buddyMult : 1);
      const rate = Math.max(1, Math.round(blendedBase * mult));
      const prog = totalLevel100Progress(G, m);
      if (lv >= 100) {
        return {
          uid: m.uid,
          id: m.id,
          lv,
          rk,
          shiny: !!m.shiny,
          isBuddy,
          maxed: true,
          totalPct: 100,
          curLvPct: 100,
          rate: 0
        };
      }
      const rem90 = remXpToLevel(G, m, 90);
      const rem100 = remXpToLevel(G, m, 100);
      const eta90Ms = lv >= 90 ? 0 : rem90 / rate * 36e5;
      const eta100Ms = rem100 / rate * 36e5;
      let switchLv = 100;
      for (let l = lv; l < 100; l++) {
        const needL = Number(G.xpForNext(l, m)) || 1;
        if (needL / xlXp >= candyAt) {
          switchLv = l;
          break;
        }
      }
      const rareCount = Math.max(0, 100 - switchLv);
      const remToSwitch = remXpToLevel(G, m, switchLv);
      const grindToSwitchMs = remToSwitch / rate * 36e5;
      const savedMs = Math.max(0, eta100Ms - grindToSwitchMs);
      return {
        uid: m.uid,
        id: m.id,
        lv,
        rk,
        shiny: !!m.shiny,
        isBuddy,
        maxed: false,
        totalPct: prog.totalPct,
        curLvPct: prog.curLvPct,
        rate,
        eta90Ms,
        eta100Ms,
        switchLv,
        rareCount,
        grindToSwitchMs,
        savedMs
      };
    });
    return {
      chapterBase,
      liveRate,
      blendedBase,
      sourceLabel: wLive >= 0.45 ? "\u5B9E\u65F6\u9632\u566A\u5B9E\u6D4B" : wLive > 0 ? "\u516C\u5F0F\u57FA\u51C6+\u5B9E\u65F6\u6821\u51C6" : "\u5B98\u65B9\u516C\u5F0F\u5373\u65F6\u89E3\u6790",
      rows
    };
  }
  function computeNurseryForecast(T, candyAt = 5) {
    const G = T.Game, C = T.CONFIG;
    if (!G || !G.S) return [];
    const pen = G.S.pension || {};
    const list = Array.isArray(pen.mons) ? pen.mons : [];
    const share = Number(C.CANDY_LEVEL_SHARE) || 3;
    const shinyMult = Number(C.PENSION?.SHINY_CANDY_MULT) || 10;
    const candyMin = Number(C.PENSION?.CANDY_MIN) || 5;
    const xlXp = getExpCandyXlXp(T);
    const allUnmaxed = getAllOwnedMons(T).filter((m) => m && m.id && !m.lent && (Number(m.level) || 1) < (C.MAX_LEVEL || 100));
    const famHead = (id) => typeof G.famHead === "function" ? G.famHead(id) : id;
    return list.map((slot) => {
      const m = slot?.mon;
      if (!m) return null;
      const head = famHead(m.id);
      const sameFamUnmaxed = allUnmaxed.filter((x) => famHead(x.id) === head);
      const div = Math.max(1, sameFamUnmaxed.length);
      const lv0 = Math.max(1, Number(m.level) || 1);
      const mult = m.shiny ? shinyMult : 1;
      const prog = totalLevel100Progress(G, m);
      const singleCandyXpAt = (lv) => {
        const baseLvXp = typeof G.levelXp === "function" ? Math.max(10, Number(G.levelXp(lv)) || 10) : Math.max(10, Number(G.xpForNext?.(lv, m)) || 10);
        return Math.max(1, Math.round(baseLvXp * share * mult / div));
      };
      const simCandiesTo = (targetLv) => {
        if (lv0 >= targetLv) return 0;
        let simLv = lv0, simXp = Number(m.xp) || 0, c = 0;
        while (simLv < targetLv && c < 5e4) {
          const needCur = Math.max(1, Number(G.xpForNext?.(simLv, m)) || 1);
          const gain = singleCandyXpAt(simLv);
          const remCur = Math.max(0, needCur - simXp);
          if (gain >= remCur) {
            simXp = simXp + gain - needCur;
            simLv++;
            c++;
          } else {
            const steps = Math.ceil(remCur / gain);
            simXp += steps * gain;
            c += steps;
          }
          while (simLv < targetLv) {
            const nextNeed = Math.max(1, Number(G.xpForNext?.(simLv, m)) || 1);
            if (simXp >= nextNeed) {
              simXp -= nextNeed;
              simLv++;
            } else break;
          }
        }
        return c;
      };
      const xpPerCandy = singleCandyXpAt(lv0);
      const candies90 = simCandiesTo(90);
      const candiesNeed = simCandiesTo(100);
      const eta90Ms = candies90 * candyMin * 6e4;
      const etaMs = candiesNeed * candyMin * 6e4;
      let switchLv = 100;
      for (let l = lv0; l < 100; l++) {
        const needL = Number(G.xpForNext?.(l, m)) || 1;
        if (needL / xlXp >= candyAt) {
          switchLv = l;
          break;
        }
      }
      const rareCount = Math.max(0, 100 - switchLv);
      const candiesToSwitch = simCandiesTo(switchLv);
      const savedMs = Math.max(0, etaMs - candiesToSwitch * candyMin * 6e4);
      const candyBrief = rareCount > 0 ? { switchLv, rareCount, grindToSwitchMs: candiesToSwitch * candyMin * 6e4, savedMs } : { switchLv, rareCount: 0, grindToSwitchMs: etaMs, savedMs: 0 };
      return {
        uid: m.uid,
        id: m.id,
        lv: lv0,
        rk: G.rankOf ? G.rankOf(m) : Number(m.rank) || 0,
        shiny: !!m.shiny,
        totalPct: prog.totalPct,
        sameFamCount: div,
        xpPerCandy,
        candiesNeed,
        eta90Ms,
        etaMs,
        switchLv: candyBrief.switchLv,
        rareCount: candyBrief.rareCount,
        grindToSwitchMs: candyBrief.grindToSwitchMs,
        savedMs: candyBrief.savedMs,
        maxed: lv0 >= 100
      };
    }).filter(Boolean);
  }

  // src/engine/shiny-predict.js
  var _wildShinyCache = /* @__PURE__ */ new WeakMap();
  function predictWildShiny(T) {
    const G = T?.Game, C = T?.CONFIG || {}, ST = T?.STORY;
    if (!G || !G.S || typeof G.fixedRoll !== "function") return null;
    const S = G.S;
    const now = getClockNow(T);
    const start = Math.max(0, Number(S.wildN) || 0);
    const ch = Number(S.adv?.chapter) || 0;
    const regObj = ST && typeof ST.regionOf === "function" ? ST.regionOf(ch) : null;
    const regKey = regObj?.key || "kanto";
    let baseRate = Number(C.SHINY_RATE) || 1 / 512;
    try {
      if (typeof G.wildShinyRate === "function") {
        const r = Number(G.wildShinyRate(regKey));
        if (Number.isFinite(r) && r > 0) baseRate = r;
      } else if (typeof G.shinyRate === "function") {
        const r = Number(G.shinyRate(regKey));
        if (Number.isFinite(r) && r > 0) baseRate = r;
      }
    } catch {
    }
    const buffUntil = Number(S.buffs?.shiny?.until) || 0;
    const buffOn = buffUntil > now;
    const buffLeftMs = buffOn ? Math.max(0, buffUntil - now) : 0;
    const buffRate = Math.min(1, baseRate * (Number(C.SHINY_BERRY_MULT) || 2));
    const starfCnt = Number(G.itemCount?.("starf-berry")) || Number(S.items?.["starf-berry"]) || 0;
    const cacheKey = `${start}|${regKey}|${baseRate}|${buffRate}`;
    const prev = _wildShinyCache.get(T);
    let hitsOff, hitsOn;
    if (prev && prev.key === cacheKey) {
      hitsOff = prev.hitsOff;
      hitsOn = prev.hitsOn;
    } else {
      hitsOff = [];
      hitsOn = [];
      const maxNeed = 5;
      const limitOff = Math.min(2e5, Math.ceil(14 / Math.max(1e-6, baseRate)));
      const limitOn = Math.min(2e5, Math.ceil(14 / Math.max(1e-6, buffRate)));
      const maxLim = Math.max(limitOff, limitOn);
      for (let i = 0; i < maxLim && (hitsOff.length < maxNeed || hitsOn.length < maxNeed); i++) {
        const r = G.fixedRoll("wild", start + i, 0);
        if (hitsOff.length < maxNeed && i < limitOff && r < baseRate) hitsOff.push(i + 1);
        if (hitsOn.length < maxNeed && i < limitOn && r < buffRate) hitsOn.push(i + 1);
      }
      _wildShinyCache.set(T, { key: cacheKey, hitsOff, hitsOn });
    }
    const nextOff = hitsOff[0] ?? null;
    const nextOn = hitsOn[0] ?? null;
    const curNext = buffOn ? nextOn : nextOff;
    let advice = "\u5F53\u524D\u8DDD\u4E0B\u6B21\u51FA\u95EA\u8F83\u8FDC\uFF0C\u6682\u53EF\u7701\u679C";
    let adviceTone = "muted";
    if (buffOn) {
      advice = curNext != null ? `\u661F\u6843\u679C\u751F\u6548\u4E2D\uFF01\u518D\u9047 ${curNext} \u53EA\u91CE\u751F\u5FC5\u51FA\u95EA` : "\u661F\u6843\u679C\u751F\u6548\u4E2D";
      adviceTone = "good";
    } else if (nextOn != null && nextOff != null) {
      const saved = nextOff - nextOn;
      if (nextOn <= 40 && saved >= 60) {
        advice = `\u5F3A\u70C8\u5EFA\u8BAE\u73B0\u5728\u5403\u661F\u6843\u679C\uFF01\u53EF\u628A\u9047\u95EA\u4ECE ${nextOff} \u53EA\u63D0\u524D\u5230 ${nextOn} \u53EA\uFF08\u7ACB\u7701 ${saved} \u6B21\u9047\u654C\uFF09`;
        adviceTone = "warn";
      } else if (nextOff <= 30) {
        advice = `\u4E0D\u5F00\u679C\u4E5F\u4EC5\u5269 ${nextOff} \u53EA\u5FC5\u51FA\u95EA\uFF01\u76F4\u63A5\u6293\u5373\u53EF\uFF0C\u65E0\u9700\u6D6A\u8D39\u661F\u6843\u679C`;
        adviceTone = "good";
      } else if (saved >= 120 && nextOn <= 100) {
        advice = `\u5403\u661F\u6843\u679C\u53EF\u63D0\u524D ${saved} \u53EA\u51FA\u95EA\uFF08${nextOff} \u2192 ${nextOn} \u53EA\uFF09\uFF0C\u624B\u5934\u5BBD\u88D5\u53EF\u5403`;
        adviceTone = "accent";
      }
    }
    return {
      start,
      baseRate,
      buffRate,
      buffOn,
      buffLeftMs,
      hitsOff,
      hitsOn,
      nextOff,
      nextOn,
      curNext,
      starfCnt,
      advice,
      adviceTone
    };
  }
  function predictNurseryEggs(T) {
    const G = T?.Game, C = T?.CONFIG || {};
    if (!G || !G.S) return null;
    const S = G.S;
    const P = C.PENSION || {};
    const serverEgg = !!(T.Cloud && T.Cloud.eggServer);
    const pen = S.pension || {};
    const mons = (Array.isArray(pen.mons) ? pen.mons : []).map((x) => x?.mon).filter(Boolean);
    const eggs = Array.isArray(pen.eggs) ? pen.eggs : [];
    const now = getClockNow(T);
    const curK = Math.max(0, Number(pen.k ?? pen.eggN ?? S.eggN) || 0);
    const belueCnt = Number(G.itemCount?.("belue-berry")) || Number(S.items?.["belue-berry"]) || 0;
    const belueOn = !!(pen.bx || pen.belue || pen.belueNext || (Number(pen.belueUntil) || 0) > now);
    let baseRate = Number(P.SHINY_RATE) || 1 / 512;
    try {
      if (typeof G.pensionShinyRate === "function") {
        const r = Number(G.pensionShinyRate());
        if (Number.isFinite(r) && r > 0) baseRate = r;
      }
    } catch {
    }
    const shinyParentRate = Number(P.SHINY_PARENT_RATE) || 1 / 16;
    const berryMult = Number(P.SHINY_BERRY_MULT) || (Number(C.SHINY_BERRY_MULT) || 2);
    const hasShinyParent = mons.some((m) => !!m.shiny);
    const shinyLocks = new Set(P.SHINY_LOCK || [490]);
    const hasLockedSpecies = mons.some((m) => shinyLocks.has(Number(m.id)));
    const spikyCfg = P.SPIKY_PICHU || { parents: [25, 26], form: 17201, rate: 0.01 };
    const hasPikachuParent = mons.some((m) => (spikyCfg.parents || [25, 26]).includes(Number(m.id)));
    const hasSpikyAlready = getAllOwnedMons(T).some((m) => Number(m.id) === Number(spikyCfg.form || 17201));
    const effectiveBase = hasShinyParent ? shinyParentRate : baseRate;
    const rateOff = effectiveBase;
    const rateOn = Math.min(1, effectiveBase * berryMult);
    const hitsOff = [];
    const hitsOn = [];
    if (!serverEgg && typeof G.fixedRoll === "function" && !hasLockedSpecies) {
      const scanMax = hasShinyParent ? 60 : 400;
      for (let step = 1; step <= scanMax && (hitsOff.length < 4 || hitsOn.length < 4); step++) {
        const r = G.fixedRoll("egg", curK + step - 1, 0);
        if (hitsOff.length < 4 && r < rateOff) hitsOff.push(step);
        if (hitsOn.length < 4 && r < rateOn) hitsOn.push(step);
      }
    }
    const incubating = eggs.map((e, idx) => {
      const id = Number(e.id || e.species || 0);
      const hatchAt = Number(e.at || e.hatchAt || e.end || 0);
      const remMs = hatchAt > now ? hatchAt - now : 0;
      let isShiny = !!(e.shiny || e.s || Number(e.so) === 1);
      if (!isShiny && !serverEgg && e.k != null && typeof G.fixedRoll === "function" && !shinyLocks.has(id)) {
        let er = rateOff;
        try {
          if (typeof G.eggRate === "function") er = Number(G.eggRate(e)) || er;
        } catch {
        }
        isShiny = G.fixedRoll("egg", Number(e.k), 0) < er;
      }
      return {
        idx: idx + 1,
        id,
        name: id ? monName(T, id) : "\u672A\u77E5\u86CB",
        isShiny,
        remMs,
        ready: remMs <= 0
      };
    });
    let advice = "\u5F53\u524D\u5728\u56ED\u4EB2\u672C\u5DF2\u5F00\u59CB\u63A8\u6F14\u4E0B\u4E00\u9897\u95EA\u5149\u86CB";
    let adviceTone = "muted";
    if (serverEgg) {
      advice = "\u5F53\u524D\u670D\u52A1\u5668\u542F\u7528\u4E86\u4E91\u7AEF\u751F\u86CB\u5224\u5B9A\uFF0C\u4EC5\u5C55\u793A\u5728\u5B75\u86CB\u4E0E\u4EB2\u672C\u72B6\u6001";
    } else if (hasLockedSpecies) {
      advice = "\u5F53\u524D\u4EB2\u672C\u5305\u542B\u9501\u95EA\u7269\u79CD\uFF08\u5982\u739B\u7EB3\u970F\uFF09\uFF0C\u4EA7\u86CB\u4E0D\u4F1A\u51FA\u95EA";
      adviceTone = "warn";
    } else if (hitsOn[0] != null && hitsOff[0] != null) {
      if (hitsOff[0] <= 2) {
        advice = `\u4E0D\u5F00\u975B\u8393\u679C\uFF0C\u63A5\u4E0B\u6765\u7B2C ${hitsOff[0]} \u9897\u86CB\u5C31\u5FC5\u51FA\u95EA\u5149\uFF01\u65E0\u9700\u5403\u679C`;
        adviceTone = "good";
      } else if (hitsOn[0] <= 5 && hitsOn[0] < hitsOff[0]) {
        advice = `\u5EFA\u8BAE\u5403\u975B\u8393\u679C\uFF01\u7B2C ${hitsOn[0]} \u9897\u86CB\u5373\u53EF\u63D0\u524D\u51FA\u95EA\uFF08\u539F\u7B2C ${hitsOff[0]} \u9897\uFF09`;
        adviceTone = "warn";
      } else {
        advice = `\u65E0\u679C\u7B2C ${hitsOff[0]} \u9897\u5FC5\u95EA \xB7 \u5F00\u975B\u8393\u679C\u7B2C ${hitsOn[0]} \u9897\u5FC5\u95EA`;
        adviceTone = "accent";
      }
    } else if (hitsOn[0] != null) {
      advice = `\u5F00\u975B\u8393\u679C\u540E\u7B2C ${hitsOn[0]} \u9897\u86CB\u5FC5\u51FA\u95EA\u5149`;
      adviceTone = "warn";
    }
    return {
      serverEgg,
      curK,
      belueCnt,
      belueOn,
      hasShinyParent,
      hasLockedSpecies,
      spikyStatus: hasPikachuParent ? hasSpikyAlready ? "\u5DF2\u62E5\u6709\u523A\u523A\u8033\u76AE\u4E18\uFF08\u96501\u53EA\uFF09" : "\u5728\u56ED\u76AE\u5361\u4E18/\u96F7\u4E18\u53EF\u4EA7\u523A\u523A\u8033\u76AE\u4E18 (1%)" : "",
      rateOff,
      rateOn,
      hitsOff,
      hitsOn,
      incubating,
      advice,
      adviceTone
    };
  }

  // src/ui/helpers.js
  function escHtml(str) {
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function fmtNum(n) {
    const v = Number(n) || 0;
    if (Math.abs(v) >= 1e8) return (v / 1e8).toFixed(2) + "\u4EBF";
    if (Math.abs(v) >= 1e4) return (v / 1e4).toFixed(1) + "\u4E07";
    return Math.round(v).toLocaleString("zh-CN");
  }
  function fmtMoney(n) {
    return Math.round(Number(n) || 0).toLocaleString("zh-CN") + " \u20BD";
  }
  function fmtEta(ms) {
    const sec = Math.max(0, Math.round((Number(ms) || 0) / 1e3));
    if (sec < 60) return `${sec}\u79D2`;
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}\u5206${sec % 60 ? sec % 60 + "\u79D2" : ""}`;
    const hr = Math.floor(min / 60);
    const remM = min % 60;
    if (hr < 24) return `${hr}\u65F6${remM}\u5206`;
    const day = Math.floor(hr / 24);
    const remH = hr % 24;
    return `${day}\u5929${remH}\u65F6`;
  }
  function fmtClockHM2(ts) {
    try {
      const d = new Date(Number(ts));
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    } catch {
      return "--:--";
    }
  }
  function fmtPct(rate) {
    return `${Math.round((Number(rate) || 0) * 100)}%`;
  }
  function monSpriteUrl(T, id, shiny = false) {
    const numId = Number(id) || 0;
    if (!numId) return "";
    try {
      if (T?.UI && typeof T.UI.monSrc === "function") {
        const s = T.UI.monSrc(numId, !!shiny);
        if (s) return s;
      }
    } catch {
    }
    const rev = T?.ICON_REV || "";
    return `assets/pokemon/${shiny ? "shiny/" : ""}${numId}.png${rev}`;
  }
  function itemSpriteUrl(T, key) {
    if (!key) return "";
    try {
      if (T?.UI && typeof T.UI.itemSrc === "function") {
        const s = T.UI.itemSrc(key);
        if (s) return s;
      }
    } catch {
    }
    return `assets/items/${key}.png`;
  }
  function monSpriteImg(T, id, shiny = false, cls = "pd-mon-ic", alt = "") {
    const numId = Number(id) || 0;
    const src = monSpriteUrl(T, numId, shiny);
    if (!src) return "";
    let imgStyle = "";
    try {
      const b = T?.SPRITE_BOUNDS?.[`assets/pokemon/${numId}.png`];
      if (Array.isArray(b) && b.length === 4) {
        const bw = Math.max(1, Number(b[2]) - Number(b[0]));
        const bh = Math.max(1, Number(b[3]) - Number(b[1]));
        const cx = (Number(b[0]) + Number(b[2])) / 2;
        const cy = (Number(b[1]) + Number(b[3])) / 2;
        const fillRatio = cls.includes("pd-home-blastoise") ? 0.96 : 0.86;
        const scale = Math.min(2.6, Math.max(1, fillRatio / (Math.max(bw, bh) / 68)));
        const tx = (34 - cx) / 68 * 100;
        const ty = (28 - cy) / 68 * 100;
        imgStyle = ` style="transform:scale(${scale.toFixed(3)}) translate(${tx.toFixed(2)}%,${ty.toFixed(2)}%)"`;
      }
    } catch {
    }
    return `<span class="pd-sp-box ${escHtml(cls)}"><img class="pd-sp-img" src="${escHtml(src)}" alt="${escHtml(alt)}" loading="lazy"${imgStyle}></span>`;
  }
  function itemSpriteImg(T, key, cls = "pd-item-ic", alt = "") {
    const src = itemSpriteUrl(T, key);
    if (!src) return "";
    return `<img class="${cls}" src="${escHtml(src)}" alt="${escHtml(alt)}" loading="lazy">`;
  }
  async function copyText(text) {
    const s = String(text || "");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(s);
        return true;
      }
    } catch {
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = s;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
  var BLASTOISE_FAB_HTML = `<span class="pd-fab-avatar" aria-hidden="true"><img class="pd-fab-sp" src="assets/pokemon/9.png" alt="\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F"><svg class="pd-fab-fallback" style="display:none" width="44" height="44" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="34" r="21" fill="#1d6de5" stroke="#07080d" stroke-width="3"/><path d="M16 20L10 8L22 14M48 20L54 8L42 14" fill="#cbd5e1" stroke="#07080d" stroke-width="3" stroke-linejoin="round"/><ellipse cx="25" cy="31" rx="3.2" ry="4" fill="#ffffff"/><ellipse cx="39" cy="31" rx="3.2" ry="4" fill="#ffffff"/><circle cx="25.8" cy="31.5" r="1.8" fill="#0f172a"/><circle cx="38.2" cy="31.5" r="1.8" fill="#0f172a"/><path d="M23 43C27 46 37 46 41 43" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/></svg></span>`;
  var ROTOM_FAB_SVG = BLASTOISE_FAB_HTML;
  var ICONS = {
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
    monitor: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    explore: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg>',
    combat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/></svg>',
    growth: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    menuGrid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="6.5" r="2.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
  };
  var FEATURE_ICONS = {
    daily: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h6M7 17h4"/></svg>',
    train: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    shiny: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>',
    nursery: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3.4 7-8.2C19 8.2 15.6 2 12 2S5 8.2 5 13.8C5 18.6 7.6 22 12 22z"/><path d="M8.5 13.5l2.5 2 4.5-4"/></svg>',
    underground: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    mega: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c0-4 2-6.5 3.5-6.5s3.5 2.5 3.5 6.5"/><path d="M7.5 10.5c3-2 6-2 9 0"/></svg>',
    raid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/><path d="M5 19l3-3M19 19l-3-3"/></svg>',
    tower: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21h12M8 21V8l4-5 4 5v13M10 13h4M10 17h4"/></svg>',
    candy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M7 7L3 5l2 4M17 17l4 2-2-4M17 7l4-2-2 4M7 17l-4 2 2-4"/></svg>',
    bloc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    cult: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 18 3 22 9 12 22 2 9 6 3"/><line x1="2" y1="9" x2="22" y2="9"/></svg>',
    mega_prep: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    trade: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    sell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5c0 2-2.5 2-2.5 4M12 17h.01"/></svg>',
    ban: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
  };

  // src/features/monitor/views.js
  var PROTECTED_NO_SELL = /* @__PURE__ */ new Set(["berry-oran", "berry-pecha", "berry-sitrus", "berry-leppa", "starf-berry", "belue-berry", "rare-candy", "mystery-candy", "master-ball", "event-shard"]);
  function syncDailyLedger(T) {
    const G = T && T.Game;
    if (!G || !G.S) return null;
    const day = getDayKey(T);
    const ledger = readLedger(day);
    const curMoney = Number(G.S.money) || 0;
    const curShards = Number(T.Underground?.shards?.()) || Number(G.itemCount?.("event-shard")) || 0;
    const curItems = G.S.items || {};
    const ownedShinies = getAllOwnedMons(T).filter((m) => m && m.shiny && !m.lent);
    if (!Array.isArray(ledger.shinies)) ledger.shinies = [];
    if (ledger.baseMoney == null) {
      ledger.baseMoney = curMoney;
      ledger.baseShards = curShards;
      ledger.baseItems = Object.assign({}, curItems);
      ledger.baseShinyUids = ownedShinies.map((m) => String(m.uid));
      const dayStartMs = Date.parse(`${day}T00:00:00Z`) - 2 * 36e5;
      for (const m of ownedShinies) {
        const cat = Number(m.caughtAt || m.at || 0);
        if (cat > dayStartMs && !ledger.shinies.some((x) => x.uid === String(m.uid))) {
          ledger.shinies.push({ uid: String(m.uid), id: Number(m.id), at: cat });
        }
      }
    } else {
      if (curMoney > ledger.baseMoney) ledger.money += curMoney - ledger.baseMoney;
      ledger.baseMoney = curMoney;
      if (curShards > ledger.baseShards) ledger.shards += curShards - ledger.baseShards;
      ledger.baseShards = curShards;
      const prevItems = ledger.baseItems || {};
      for (const [k, v] of Object.entries(curItems)) {
        const n = Number(v) || 0;
        const p = Number(prevItems[k]) || 0;
        if (n > p) ledger.items[k] = (Number(ledger.items[k]) || 0) + (n - p);
      }
      ledger.baseItems = Object.assign({}, curItems);
      const baseSet = new Set(Array.isArray(ledger.baseShinyUids) ? ledger.baseShinyUids : []);
      for (const m of ownedShinies) {
        const uid = String(m.uid);
        if (!baseSet.has(uid)) {
          baseSet.add(uid);
          if (!ledger.shinies.some((x) => x.uid === uid)) {
            ledger.shinies.push({ uid, id: Number(m.id), at: Date.now() });
          }
        }
      }
      ledger.baseShinyUids = Array.from(baseSet);
    }
    ledger.updatedAt = Date.now();
    writeLedger(ledger);
    return ledger;
  }
  function findNextHotMarketTime(T) {
    const WT = T?.WorldTrade;
    if (!WT || typeof WT.mood !== "function") return "\u4ECA\u65E5\u5DF2\u65E0";
    const now = getClockNow(T);
    const nowMin = Math.floor(now / 6e4);
    const curDay = getDayKey(T);
    const parisDay = (ts) => {
      try {
        return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(ts));
      } catch {
        return new Date(ts).toISOString().slice(0, 10);
      }
    };
    for (let add = 1; add <= 24 * 60; add += 5) {
      const ts = (nowMin + add) * 6e4;
      const dStr = parisDay(ts);
      if (dStr !== curDay && add > 120) break;
      try {
        const m = WT.mood(ts);
        if (m && (m.hot || /火爆|热|hot|boom|fièvre/i.test(String(m.label || m.key || "")))) {
          return fmtClockHM2(ts);
        }
      } catch {
      }
    }
    return "\u4ECA\u65E5\u5DF2\u65E0";
  }
  function getArceusStatus(T) {
    const G = T?.Game;
    if (!G || !G.S) return { text: "\u672A\u77E5", done: false };
    try {
      const ar = T.Arceus || T.LegendZones;
      if (ar && typeof ar.arceusCaught === "function" && ar.arceusCaught()) return { text: "\u672C\u5468\u671F\u5DF2\u6355\u83B7", done: true };
      const ownArc = getAllOwnedMons(T).some((m) => Number(m?.id) === 493 && !m.lent);
      const plates = Object.keys(G.S.plates || G.S.under?.plates || {}).length;
      if (G.S.arceus?.caught || ownArc) return { text: "\u672C\u5468\u671F\u5DF2\u6355\u83B7", done: true };
      return { text: plates > 0 ? `\u77F3\u677F ${plates}/17` : "\u5F85\u96C6\u9F50\u77F3\u677F", done: false };
    } catch {
      return { text: "\u5F85\u67E5\u770B", done: false };
    }
  }
  function renderDailyView(T) {
    const G = T.Game, U = T.Underground, CR = T.CandyRun, BB = T.BlocBoss, WT = T.WorldTrade, TW = T.Tower;
    const ledger = syncDailyLedger(T) || { money: 0, xp: 0, shards: 0, items: {}, shinies: [] };
    const mega = analyzeMegaStones(T);
    const train = computeTrainDashboard(T, settings.candyAt);
    const now = getClockNow(T);
    const dayKey = getDayKey(T);
    let alertHtml = "";
    if (mega.readyNow.length || settings.megaForecast2h && mega.upcoming2h.length) {
      const topItems = mega.readyNow.slice(0, 4).map((m) => {
        const rem = m.endsAt && m.endsAt > now ? `\u81F3 ${fmtClockHM2(m.endsAt)}` : "";
        const needTxt = m.missingN ? "\u7F3A\u77F3" : "\u7F3A\u5F02\u8272";
        const badgeCls = m.isRareWeather || m.catType === "boss" ? "pd-badge-warn" : "pd-badge";
        return `<div class="pd-row">
        <div class="pd-row-wrap">
          <b>${escHtml(m.monName)}</b>
          <span class="pd-badge ${badgeCls}">${escHtml(m.condLabel)}${rem ? " \xB7 " + escHtml(rem) : ""}</span>
          <span class="pd-muted">${escHtml(needTxt)}</span>
          ${m.forecastTxt ? `<span class="pd-badge pd-badge-accent pd-num">${escHtml(m.forecastTxt)}</span>` : ""}
        </div>
        <button class="pd-btn pd-btn-sm" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="mega">\u53BB\u5237 \u2197</button>
      </div>`;
      }).join("");
      const up2h = settings.megaForecast2h && mega.upcoming2h.length ? `<div class="pd-muted">\u672A\u6765 2 \u5C0F\u65F6\u7A00\u6709\u5929\u6C14\u9884\u544A\uFF1A${mega.upcoming2h.slice(0, 2).map((u) => `${escHtml(u.name)}(${escHtml(u.weatherLabel)} ${fmtClockHM2(u.at)})`).join("\u3001")}</div>` : "";
      alertHtml = `<div class="pd-card pd-card-warn">
      <div class="pd-card-title">
        <span>\u6761\u4EF6\u5DF2\u8FBE\u6210 \xB7 \u4F18\u5148\u53BB\u5237 Mega \u77F3 (${mega.readyNow.length})</span>
        <button class="pd-btn-link" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="mega">\u5168\u90E8 \u2197</button>
      </div>
      ${topItems || '<div class="pd-muted">\u5F53\u524D\u6682\u65E0\u5DF2\u8FBE\u6210\u9879\uFF0C\u8BF7\u7559\u610F\u4E0B\u65B9\u5373\u5C06\u5F00\u542F\u7684\u7A00\u6709\u5929\u6C14</div>'}
      ${up2h}
    </div>`;
    }
    const leftUg = typeof U?.left === "function" ? Math.max(0, Number(U.left()) || 0) : 0;
    const maxUg = getUndergroundMaxDay(T);
    const candyPer = typeof CR?.perDay === "function" ? Number(CR.perDay()) : 1;
    const candyRuns = typeof CR?.runsToday === "function" ? Number(CR.runsToday()) : 0;
    const candyDone = candyRuns >= candyPer;
    const blocPer = typeof BB?.perDay === "function" ? Number(BB.perDay()) : 2;
    const blocRuns = typeof BB?.runsToday === "function" ? Number(BB.runsToday()) : 0;
    const blocDone = blocRuns >= blocPer;
    const moodObj = WT && typeof WT.mood === "function" ? WT.mood() || {} : {};
    const speedVal = WT && typeof WT.speed === "function" ? Number(WT.speed()) : Number(moodObj.speed) || 1;
    const moodLabel = moodObj.label || (speedVal >= 1.5 ? "\u7E41\u5FD9" : "\u5E73\u7A33");
    const nextHot = findNextHotMarketTime(T);
    const raidDec = evaluateDailyShinyRaidDecision(T);
    const raidTxt = raidDec ? raidDec.action : "\u672A\u68C0\u6D4B";
    const raidCls = raidDec?.tone === "good" ? "pd-t-good" : raidDec?.tone === "warn" ? "pd-t-warn" : "pd-t-accent";
    const wtDay = WT && typeof WT.day === "function" ? WT.day() || { ns: [0, 0, 0] } : { ns: [0, 0, 0] };
    const wtCaps = WT && typeof WT.caps === "function" ? WT.caps() || [5, 2, 1] : [5, 2, 1];
    const wtUsed = wtDay.ns || [0, 0, 0];
    const arceus = getArceusStatus(T);
    const rawTwBest = typeof TW?.best === "function" ? TW.best() : G.S?.tower?.best;
    const twBest = Number(rawTwBest && typeof rawTwBest === "object" ? rawTwBest.floor : rawTwBest) || 0;
    const nextMega = resolveDefaultMegaPrepTarget(T);
    const nextMegaDate = nextMega.dateStr || (nextMega.nextAt ? new Date(nextMega.nextAt).toISOString().slice(0, 10) : nextMega.statusLabel);
    const summaryHtml = `<div class="pd-card pd-summary-card">
    <div class="pd-row">
      <span class="pd-card-title pd-t-accent" style="border-left:3px solid var(--pd-accent);padding-left:7px">\u6BCF\u65E5\u72B6\u6001\u6458\u8981</span>
      <span class="pd-badge pd-num">\u6E38\u620F\u65E5\u671F\uFF1A${escHtml(dayKey)}\uFF08\u5DF4\u9ECE\uFF09</span>
    </div>
    <div class="pd-sum-grid-3">
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="underground">
        <span class="pd-sum-lbl">\u5730\u4E0B\u63A2\u9669</span>
        <b class="pd-sum-val pd-num ${leftUg > 0 ? "pd-t-warn" : "pd-t-good"}">${leftUg > 0 ? `${leftUg}/${maxUg}` : "\u4ECA\u65E5\u5DF2\u5B8C\u6210"}</b>
      </div>
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="combat" data-pd-tab="candy">
        <span class="pd-sum-lbl">\u7CD6\u679C\u5DE5\u5382</span>
        <b class="pd-sum-val ${candyDone ? "pd-t-good" : "pd-t-warn"}">${candyDone ? "\u4ECA\u65E5\u5DF2\u5B8C\u6210" : `\u4F59 ${candyPer - candyRuns}/${candyPer}`}</b>
      </div>
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="combat" data-pd-tab="bloc">
        <span class="pd-sum-lbl">\u5B9D\u53EF\u65B9\u5757\u9996\u9886</span>
        <b class="pd-sum-val pd-num ${blocDone ? "pd-t-good" : "pd-t-warn"}">${blocDone ? "\u4ECA\u65E5\u5DF2\u5B8C\u6210" : `\u4F59 ${Math.max(0, blocPer - blocRuns)}/${blocPer}`}</b>
      </div>
    </div>
    <div class="pd-sum-grid-2">
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="trade">
        <span class="pd-sum-lbl">\u5F53\u524D\u4EA4\u6613\u5E02\u573A\u60C5\u7EEA</span>
        <b class="pd-sum-val pd-num">${escHtml(moodLabel)} \xB7 \u901F\u5EA6\xD7${speedVal.toFixed(1)}</b>
      </div>
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="trade">
        <span class="pd-sum-lbl">\u4E0B\u4E00\u6B21\u300C\u706B\u7206\u300D\u5E02\u573A</span>
        <b class="pd-sum-val pd-num ${nextHot !== "\u4ECA\u65E5\u5DF2\u65E0" ? "pd-t-warn" : ""}">${escHtml(nextHot)}</b>
      </div>
    </div>
    <div class="pd-sum-row" data-pd-act="go-tab" data-pd-group="combat" data-pd-tab="raid">
      <span class="pd-muted">\u4ECA\u65E5\u56E2\u4F53\u6218</span>
      <div class="pd-row-wrap" style="justify-content:flex-end">
        <b class="${raidCls}">${escHtml(raidTxt)}</b>
        ${raidDec?.rerollPreview?.nextItem?.formId ? `<span class="pd-badge ${raidDec.rerollPreview.nextItem.shinyOwned ? "" : "pd-badge-good"}">\u91CD\u62BD\u2192${escHtml(raidDec.rerollPreview.nextItem.name)}\u2726${raidDec.rerollPreview.nextItem.shinyOwned ? "(\u5DF2\u95EA)" : "(\u672A\u95EA!)"}</span>` : ""}
      </div>
    </div>
    <div class="pd-sum-row" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="trade">
      <span class="pd-muted">\u4ECA\u65E5\u5F02\u8272\u4EA4\u6362\u6B21\u6570</span>
      <div class="pd-row-wrap">
        <span class="pd-badge pd-tier-0 pd-num">\u5E38\u89C1 ${wtUsed[0] || 0}/${wtCaps[0] || 5}</span>
        <span class="pd-badge pd-tier-2 pd-num">\u5C11\u89C1 ${wtUsed[1] || 0}/${wtCaps[1] || 2}</span>
        <span class="pd-badge pd-tier-4 pd-num">\u7A00\u6709 ${wtUsed[2] || 0}/${wtCaps[2] || 1}</span>
      </div>
    </div>
    <div class="pd-sum-grid-2">
      <div class="pd-sum-box">
        <span class="pd-sum-lbl">\u963F\u5C14\u5B99\u65AF</span>
        <b class="pd-sum-val ${arceus.done ? "pd-t-good" : "pd-t-warn"}">${escHtml(arceus.text)}</b>
      </div>
      <div class="pd-sum-box" data-pd-act="go-tab" data-pd-group="combat" data-pd-tab="tower">
        <span class="pd-sum-lbl">\u5BF9\u6218\u5854\u672C\u5468\u6700\u4F73</span>
        <b class="pd-sum-val pd-t-good pd-num">\u7B2C ${twBest} \u5C42</b>
      </div>
    </div>
    <div class="pd-sum-row is-highlight" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="mega_prep">
      <span class="pd-muted">${nextMega.openNow ? "\u672C\u671F\u4F20\u8BF4\u8D85\u7EA7\u56E2\u4F53\u6218\u5F00\u653E\u4E2D" : "\u4E0B\u671F\u4F20\u8BF4\u8D85\u7EA7\u56E2\u4F53\u6218\u9884\u544A"}</span>
      <b class="pd-t-accent pd-num">${escHtml(monName(T, nextMega.zoneId))} \xB7 ${escHtml(nextMegaDate)}</b>
    </div>
  </div>`;
    const entries = Object.entries(ledger.items || {}).filter(([, n]) => Number(n) > 0).sort((a, b) => Number(b[1]) - Number(a[1]));
    const itemRows = entries.slice(0, 18).map(([k, n]) => `<span class="pd-badge">${escHtml(itemName(T, k))} \xD7<b class="pd-num">${Number(n)}</b></span>`).join("");
    let sellableCount = 0;
    let sellableValue = 0;
    for (const [k, n] of entries) {
      if (PROTECTED_NO_SELL.has(k)) continue;
      let unit = 0;
      try {
        if (typeof G.sellPrice === "function") unit = Number(G.sellPrice(k)) || 0;
      } catch {
      }
      if (unit > 0) {
        sellableCount += Number(n);
        sellableValue += Number(n) * unit;
      }
    }
    const todayShinies = Array.isArray(ledger.shinies) ? ledger.shinies : [];
    const shinyBlock = `<div class="pd-sum-row" style="cursor:default">
    <span class="pd-muted">\u4ECA\u65E5\u83B7\u5F97\u5F02\u8272 <b class="pd-t-warn pd-num">(${todayShinies.length})</b></span>
    <div class="pd-row-wrap">${todayShinies.length ? todayShinies.slice(0, 10).map((s) => `<span class="pd-badge pd-badge-warn">${escHtml(monName(T, s.id))}\u2726</span>`).join("") : '<span class="pd-muted">\u4ECA\u65E5\u6682\u672A\u65B0\u83B7\u5F02\u8272</span>'}</div>
  </div>`;
    const runningUgCnt = (G.S.under?.slots || []).filter((x) => x && !isUnderSlotDone(T, x)).length;
    const kpiHtml = `<div class="pd-card">
    <div class="pd-card-title">
      <span>\u4ECA\u65E5\u603B\u6536\u83B7</span>
      <span class="pd-muted pd-num">Mega\u77F3 ${mega.gotGems}/${mega.totalGems}</span>
    </div>
    <div class="pd-kpi-grid">
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u4ECA\u65E5\u91D1\u5E01\u51C0\u589E</span>
        <span class="pd-kpi-val pd-t-warn">${escHtml(fmtMoney(ledger.money))}</span>
      </div>
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u5F53\u524D\u7EC3\u7EA7\u65F6\u901F</span>
        <span class="pd-kpi-val pd-t-accent">${escHtml(fmtNum(train.blendedBase))}/h</span>
        <span class="pd-kpi-sub">${escHtml(train.sourceLabel)}</span>
      </div>
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u5730\u4E0B\u5728\u9014 / \u788E\u7247</span>
        <span class="pd-kpi-val">${runningUgCnt} \u961F\u8FDB\u884C\u4E2D</span>
        <span class="pd-kpi-sub">\u4ECA\u65E5\u788E\u7247 +${fmtNum(ledger.shards)}</span>
      </div>
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u73B0\u6709\u603B\u91D1\u5E01</span>
        <span class="pd-kpi-val">${escHtml(fmtMoney(G.S.money || 0))}</span>
      </div>
    </div>
    ${shinyBlock}
    ${itemRows ? `<div class="pd-row-wrap">${itemRows}</div>` : '<div class="pd-muted">\u4ECA\u65E5\u65B0\u589E\u9053\u5177\u5C06\u81EA\u52A8\u6309\u5B98\u65B9\u4E2D\u6587\u8BB0\u5F55\u4E8E\u6B64</div>'}
    ${sellableValue > 0 ? `<div class="pd-sum-row" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="sell">
      <span class="pd-muted">\u5176\u4E2D\u53EF\u51FA\u552E\u7269\u54C1\u4F30\u503C\uFF08\u5171 ${sellableCount} \u4EF6\uFF09</span>
      <b class="pd-t-good pd-num">+${escHtml(fmtMoney(sellableValue))} \u2197</b>
    </div>` : ""}
  </div>`;
    const activeTeam = getMainAdventureTeam(T);
    const teamSlots = Array.from({ length: 6 }, (_, i) => activeTeam[i] || null);
    const teamGridHtml = `<div class="pd-team-panel">
    <div class="pd-team-head">
      <span class="pd-team-head-title">\u5F53\u524D\u961F\u4F0D</span>
      <span class="pd-team-head-cnt pd-num">${activeTeam.length} / 6</span>
    </div>
    <div class="pd-team-grid">
      ${teamSlots.map((m, idx) => {
      if (!m) {
        return `<div class="pd-team-card is-empty"><span class="pd-team-empty-idx">#${idx + 1}</span><span class="pd-team-empty-lbl">\u7A7A\u4F4D</span></div>`;
      }
      const lv = Number(m.level) || 1;
      const rk = Number(m.rank) || 0;
      const nm = monName(T, m.id);
      return `<button class="pd-team-card ${m.shiny ? "is-shiny" : ""}" type="button" data-pd-act="open-mon-card" data-pd-uid="${escHtml(m.uid)}" title="\u70B9\u51FB\u67E5\u770B ${escHtml(nm)} \u7CBE\u7075\u8BE6\u60C5">
          <div class="pd-team-top">
            <span class="pd-team-idx pd-num">#${idx + 1}</span>
            ${m.shiny ? '<span class="pd-team-star" aria-label="\u5F02\u8272">\u2726</span>' : ""}
            ${rk > 0 ? `<span class="pd-team-rk pd-num">R${rk}</span>` : ""}
          </div>
          <div class="pd-team-sprite">${monSpriteImg(T, m.id, !!m.shiny, "pd-team-sp", nm)}</div>
          <div class="pd-team-name">${escHtml(nm)}</div>
          <div class="pd-team-lv pd-num">Lv.${lv}${lv >= 100 ? " <b>MAX</b>" : ""}</div>
        </button>`;
    }).join("")}
    </div>
  </div>`;
    return summaryHtml + alertHtml + kpiHtml + teamGridHtml;
  }
  function renderTrainView(T) {
    const data = computeTrainDashboard(T, settings.candyAt);
    const nursery = computeNurseryForecast(T, settings.candyAt);
    const headHtml = `<div class="pd-card" style="padding:10px 12px">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u7EC3\u7EA7\u5B9E\u65F6\u6548\u7387</div>
        <div class="pd-muted">${escHtml(data.sourceLabel)} \xB7 \u57FA\u51C6 <b class="pd-num pd-t-accent">${fmtNum(data.blendedBase)} XP/h</b></div>
      </div>
      <div class="pd-seg" data-pd-seg="candyAt">
        <button class="${settings.candyAt === 3 ? "is-active" : ""}" data-pd-act="set-candy-at" data-pd-val="3">\u6025\u51B2</button>
        <button class="${settings.candyAt === 5 ? "is-active" : ""}" data-pd-act="set-candy-at" data-pd-val="5">\u63A8\u8350</button>
        <button class="${settings.candyAt === 8 ? "is-active" : ""}" data-pd-act="set-candy-at" data-pd-val="8">\u7701\u7CD6</button>
      </div>
    </div>
  </div>`;
    const teamRows = data.rows.length ? `<div class="pd-card pd-train-card">
        <div class="pd-card-title">\u51FA\u6218\u961F\u4F0D\uFF08${data.rows.length} \u5BA0\uFF09</div>
        ${data.rows.map((r, idx) => {
      const name = escHtml(monName(T, r.id));
      const ic = monSpriteImg(T, r.id, !!r.shiny, "pd-mon-ic", name);
      if (r.maxed) {
        return `<div class="pd-muted-row pd-train-maxed">
              <span class="pd-inline-mon">${ic}<b>${idx + 1}. ${name}</b>${r.shiny ? "\u2726" : ""}${r.isBuddy ? ' <span class="pd-badge pd-badge-warn">\u4F19\u4F34</span>' : ""} <span class="pd-muted pd-num">Lv.100${r.rk ? "\xB7R" + r.rk : ""}</span></span>
              <span class="pd-t-good">\u2713 \u6EE1\u7EA7</span>
            </div>`;
      }
      const candyBrief = r.rareCount > 0 ? r.switchLv <= r.lv ? `Lv.${r.lv} \u5DF2\u8FBE\u5207\u7CD6\u7EBF \xB7 \u5403\u795E\u5947\u7CD6\xD7${r.rareCount}\uFF08\u7701 ${fmtEta(r.savedMs)}\uFF09` : `\u7EC3\u81F3 Lv.${r.switchLv} \u5403\u795E\u5947\u7CD6\xD7${r.rareCount}\uFF0C\u9884\u8BA1 ${fmtEta(r.grindToSwitchMs)}` : `\u81EA\u7136\u6302\u673A\u6EE1\u7EA7\uFF0C\u9884\u8BA1 ${fmtEta(r.eta100Ms)}`;
      return `<div class="pd-train-row">
            <div class="pd-row pd-train-top">
              <div class="pd-train-head-left">
                ${ic}<b class="pd-train-name">${idx + 1}. ${name}${r.shiny ? "\u2726" : ""}</b>
                <span class="pd-badge pd-num">Lv.${r.lv}${r.rk ? "\xB7R" + r.rk : ""}</span>
                ${r.isBuddy ? '<span class="pd-badge pd-badge-warn">\u4F19\u4F34</span>' : ""}
              </div>
              <div class="pd-train-head-right">
                <span class="pd-t-accent pd-num pd-train-eta">\u5269 ${escHtml(fmtEta(r.eta100Ms))}</span>
                <button class="pd-btn pd-btn-sm pd-btn-pri pd-train-btn" data-pd-act="open-candy" data-pd-uid="${escHtml(r.uid)}">\u5582\u7CD6</button>
              </div>
            </div>
            <div class="pd-bar pd-train-bar"><i style="width:${r.totalPct}%"></i></div>
            <div class="pd-train-meta pd-muted pd-num">
              <div class="pd-train-meta-line">\u603B\u8FDB\u5EA6 ${r.totalPct}% \xB7 ${r.lv >= 90 ? "90\u7EA7\u2713" : "90\u7EA7 " + fmtEta(r.eta90Ms)} \xB7 ${fmtNum(r.rate)}/h</div>
              <div class="pd-train-meta-line">${escHtml(candyBrief)}</div>
            </div>
          </div>`;
    }).join("")}
      </div>` : '<div class="pd-empty">\u5F53\u524D\u51FA\u6218\u961F\u4F0D\u4E3A\u7A7A</div>';
    const nurseryHtml = `<div class="pd-card pd-train-card">
    <div class="pd-row">
      <span class="pd-card-title">\u57F9\u80B2\u5C4B\u7ECF\u9A8C\u6EE1\u7EA7\u8FDB\u5EA6\uFF08${nursery.length} \u5BA0\uFF09</span>
      <button class="pd-btn-link" data-pd-act="go-tab" data-pd-group="monitor" data-pd-tab="nursery">\u770B\u95EA\u5149\u86CB\u9884\u6D4B \u2197</button>
    </div>
    ${nursery.length ? nursery.map((x, idx) => {
      const name = escHtml(monName(T, x.id));
      const ic = monSpriteImg(T, x.id, !!x.shiny, "pd-mon-ic", name);
      if (x.maxed) {
        return `<div class="pd-muted-row pd-train-maxed">
          <span class="pd-inline-mon">${ic}<b>${idx + 1}. ${name}</b>${x.shiny ? "\u2726" : ""} <span class="pd-muted pd-num">Lv.100${x.rk ? "\xB7R" + x.rk : ""}</span></span>
          <span class="pd-t-good">\u2713 \u5DF2\u6EE1\u7EA7\uFF08\u53EF\u9886\u51FA\uFF09</span>
        </div>`;
      }
      const candyBrief = x.rareCount > 0 ? x.switchLv <= x.lv ? `Lv.${x.lv} \u5DF2\u8FBE\u5207\u7CD6\u7EBF \xB7 \u5403\u795E\u5947\u7CD6\xD7${x.rareCount}\uFF08\u7701 ${fmtEta(x.savedMs)}\uFF09` : `\u7EC3\u81F3 Lv.${x.switchLv} \u5403\u795E\u5947\u7CD6\xD7${x.rareCount}\uFF0C\u9884\u8BA1 ${fmtEta(x.grindToSwitchMs ?? x.etaMs)}` : `\u5403\u57F9\u80B2\u5C4B\u7CD6\u81EA\u7136\u6EE1\u7EA7\uFF0C\u9884\u8BA1 ${fmtEta(x.etaMs)}`;
      return `<div class="pd-train-row">
        <div class="pd-row pd-train-top">
          <div class="pd-train-head-left">
            ${ic}<b class="pd-train-name">${idx + 1}. ${name}${x.shiny ? "\u2726" : ""}</b>
            <span class="pd-badge pd-num">Lv.${x.lv}${x.rk ? "\xB7R" + x.rk : ""}</span>
          </div>
          <div class="pd-train-head-right">
            <span class="pd-t-accent pd-num pd-train-eta">\u5269 ${escHtml(fmtEta(x.etaMs))}</span>
            <button class="pd-btn pd-btn-sm pd-btn-pri pd-train-btn" data-pd-act="open-candy" data-pd-uid="${escHtml(x.uid)}">\u5582\u7CD6</button>
          </div>
        </div>
        <div class="pd-bar pd-train-bar"><i style="width:${x.totalPct}%"></i></div>
        <div class="pd-train-meta pd-muted pd-num">
          <div class="pd-train-meta-line">\u603B\u8FDB\u5EA6 ${x.totalPct}% \xB7 ${x.lv >= 90 ? "90\u7EA7\u2713" : "90\u7EA7 " + fmtEta(x.eta90Ms)} \xB7 \u5355\u7CD6 +${fmtNum(x.xpPerCandy)}</div>
          <div class="pd-train-meta-line">${escHtml(candyBrief)}</div>
        </div>
      </div>`;
    }).join("") : '<div class="pd-muted">\u5F53\u524D\u57F9\u80B2\u5C4B\u672A\u5BC4\u517B\u5B9D\u53EF\u68A6</div>'}
  </div>`;
    return headHtml + teamRows + nurseryHtml;
  }
  function renderShinyView(T) {
    const G = T.Game, A = T.Adventure, ST = T.STORY;
    const ch = Number(G.S?.adv?.chapter) || 0;
    const chObj = ST?.CHAPTERS?.[ch];
    const chName = chapterName(T, ch);
    const enigmaCnt = Number(G.itemCount?.("enigma-berry")) || Number(G.S?.items?.["enigma-berry"]) || 0;
    const pred = predictWildShiny(T);
    const node = G.S?.adv?.nodes?.[G.S?.adv?.node || 0] || chObj?.steps?.[0];
    let pool = [];
    try {
      if (node && typeof A?.zonePool === "function") {
        pool = (A.zonePool(node, ch, false, null, false, false) || []).filter((e) => e && e.w > 0);
      }
    } catch {
    }
    const unshinyList = pool.filter((e) => !(G.shinyGot ? G.shinyGot(e.id) : G.S?.dex?.[e.id]?.shiny || G.S?.dex?.[e.id]?.s));
    const unshinyPct = pool.length ? Math.round(unshinyList.length / pool.length * 1e3) / 10 : 0;
    const heroId = unshinyList[0]?.id || pool[0]?.id || 384;
    let heroCard = "";
    let compareCard = "";
    let trackCard = "";
    if (pred) {
      const toneCls = pred.adviceTone === "good" ? "pd-alert-good" : pred.adviceTone === "warn" ? "pd-alert-warn" : "";
      const bestNext = pred.starfActive ? pred.nextOn : pred.nextOff;
      heroCard = `<div class="pd-card pd-card-accent pd-shiny-hero">
      <div class="pd-shiny-hero-top">
        <div class="pd-shiny-hero-copy">
          <div class="pd-row-wrap">
            <span class="pd-badge pd-badge-accent pd-num">\u7D2F\u8BA1\u9047\u654C #${pred.start}</span>
            <span class="pd-badge pd-badge-warn pd-num">\u661F\u6843\u679C ${pred.starfCnt}</span>
          </div>
          <div class="pd-shiny-big pd-num">${bestNext != null ? `\u518D\u9047 <b>${bestNext}</b> \u53EA\u5FC5\u51FA\u95EA\uFF01` : "\u8FD1\u671F\u9047\u95EA\u8F83\u8FDC"}</div>
          <div class="pd-alert ${toneCls}" style="padding:5px 8px"><b>${escHtml(pred.advice)}</b></div>
        </div>
        <div class="pd-shiny-hero-art">${monSpriteImg(T, heroId, true, "pd-shiny-art-img", monName(T, heroId))}</div>
      </div>
    </div>`;
      compareCard = `<div class="pd-card">
      <div class="pd-row">
        <span class="pd-card-title">\u91CE\u751F\u9047\u95EA\u7CBE\u51C6\u9884\u6D4B\uFF08\u5BF9\u7167\u5E8F\u5217\uFF09</span>
        ${pred.starfActive ? '<span class="pd-badge pd-badge-good">\u661F\u6843\u679C\u751F\u6548\u4E2D</span>' : '<span class="pd-badge">\u5E38\u89C4\u6982\u7387</span>'}
      </div>
      <div class="pd-kpi-grid">
        <div class="pd-kpi">
          <span class="pd-kpi-label">\u65E0\u661F\u6843\u679C \xB7 \u4E0B\u6B21\u5FC5\u95EA</span>
          <span class="pd-kpi-val pd-t-accent">${pred.nextOff != null ? `\u518D ${pred.nextOff} \u53EA` : "\u6781\u8FDC"}</span>
          <span class="pd-kpi-sub">\u540E\u7EED\uFF1A${pred.hitsOff.slice(1, 5).join(" / ") || "-"}</span>
        </div>
        <div class="pd-kpi">
          <span class="pd-kpi-label">\u5F00\u661F\u6843\u679C\xD72 \xB7 \u4E0B\u6B21\u5FC5\u95EA</span>
          <span class="pd-kpi-val pd-t-warn">${pred.nextOn != null ? `\u518D ${pred.nextOn} \u53EA` : "\u6781\u8FDC"}</span>
          <span class="pd-kpi-sub">\u540E\u7EED\uFF1A${pred.hitsOn.slice(1, 5).join(" / ") || "-"}</span>
        </div>
      </div>
    </div>`;
      const nodes = (pred.hitsOn || []).slice(0, 4);
      const offSet = new Set(pred.hitsOff || []);
      if (nodes.length) {
        trackCard = `<div class="pd-card">
        <div class="pd-row">
          <span class="pd-card-title">\u540E\u7EED 4 \u6B21\u9047\u95EA\u8282\u70B9\u8F68\u8FF9\uFF08\u5F00\u661F\u6843\xD72 \u5BF9\u7167\uFF09</span>
          <span class="pd-badge">1 \u5C4F\u76F4\u89C8</span>
        </div>
        <div class="pd-shiny-track">
          ${nodes.map((n, i) => {
          const isStarfOnly = !offSet.has(n);
          return `<div class="pd-shiny-node ${i === 0 ? "is-first" : ""} ${isStarfOnly ? "is-starf" : ""}">
              <span class="pd-muted">\u7B2C ${i + 1} \u95EA</span>
              <b class="pd-num">#${n}</b>
              <span class="pd-shiny-node-sub">${isStarfOnly ? "\u661F\u6843\u63D0\u524D" : "\u53CC\u5E8F\u5217\u91CD\u5408"}</span>
            </div>`;
        }).join("")}
        </div>
      </div>`;
      }
    }
    const berryCard = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u6838\u5FC3\u9047\u95EA\u6811\u679C\u51B3\u7B56\uFF08\u4EC5\u5B9E\u6218 2 \u679C\uFF09</span>
      <span class="pd-badge">${escHtml(chName)}</span>
    </div>
    <div class="pd-berry-2col">
      <div class="pd-berry-tile">
        ${itemSpriteImg(T, "starf-berry", "pd-item-ic-lg", "\u661F\u6843\u679C")}
        <div>
          <div class="pd-muted">\u661F\u6843\u679C \xB7 \u9047\u95EA\xD72</div>
          <b class="pd-num pd-t-warn">${pred?.starfCnt || 0} \u9897</b>
          <div class="pd-berry-sub">${pred?.starfActive ? "\u2713 \u5F53\u524D\u5DF2\u5F00\u542F" : "\u8FD1\u95EA\u70B9\u5F00\u542F\u6700\u4F18"}</div>
        </div>
      </div>
      <div class="pd-berry-tile">
        ${itemSpriteImg(T, "enigma-berry", "pd-item-ic-lg", "\u8C1C\u829D\u679C")}
        <div>
          <div class="pd-muted">\u8C1C\u829D\u679C \xB7 \u672A\u6355\u83B7\xD73</div>
          <b class="pd-num pd-t-accent">${enigmaCnt} \u9897</b>
          <div class="pd-berry-sub">${unshinyPct >= 40 ? "\u9002\u5408\u5F00\u8352\u8865\u56FE\u9274" : "\u6EE1\u56FE\u9274\u53EF\u4E00\u952E\u51FA\u552E"}</div>
        </div>
      </div>
    </div>
    <div class="pd-row pd-num">
      <span class="pd-muted">\u5F53\u524D\u7AE0\u8282\u672A\u5F00\u95EA\u6BD4\u4F8B</span>
      <b>${unshinyList.length} / ${pool.length} (${unshinyPct}%)</b>
    </div>
    <div class="pd-bar"><i style="width:${Math.min(100, unshinyPct)}%"></i></div>
  </div>`;
    return heroCard + compareCard + berryCard + trackCard;
  }
  function renderNurseryView(T) {
    const G = T.Game;
    const eggPred = predictNurseryEggs(T);
    if (!eggPred) return '<div class="pd-empty">\u57F9\u80B2\u5C4B\u6A21\u5757\u5C1A\u672A\u5C31\u7EEA</div>';
    const toneCls = eggPred.adviceTone === "good" ? "pd-alert-good" : eggPred.adviceTone === "warn" ? "pd-alert-warn" : "";
    const head = `<div class="pd-card pd-card-accent">
    <div class="pd-row">
      <span class="pd-card-title">\u95EA\u5149\u86CB\u7CBE\u51C6\u5E8F\u5217\u9884\u6D4B</span>
      <button class="pd-btn-link" data-pd-act="go-tab" data-pd-group="monitor" data-pd-tab="train">\u67E5\u770B\u6EE1\u7EA7\u8FDB\u5EA6 \u2197</button>
    </div>
    <div class="pd-alert ${toneCls}"><b>${escHtml(eggPred.advice)}</b></div>
    <div class="pd-kpi-grid">
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u65E0\u975B\u8393\u679C \xB7 \u4E0B\u9897\u95EA\u5149\u86CB</span>
        <span class="pd-kpi-val pd-t-accent">${eggPred.hitsOff[0] != null ? `\u7B2C ${eggPred.hitsOff[0]} \u9897` : eggPred.serverEgg ? "\u4E91\u7AEF\u5224\u5B9A" : "\u8F83\u8FDC"}</span>
        <span class="pd-kpi-sub">\u540E\u7EED\uFF1A${eggPred.hitsOff.slice(1, 4).map((x) => "#" + x).join(" / ") || "-"}</span>
      </div>
      <div class="pd-kpi">
        <span class="pd-kpi-label">\u5F00\u975B\u8393\u679C\xD72 \xB7 \u4E0B\u9897\u95EA\u5149\u86CB</span>
        <span class="pd-kpi-val pd-t-warn">${eggPred.hitsOn[0] != null ? `\u7B2C ${eggPred.hitsOn[0]} \u9897` : eggPred.serverEgg ? "\u4E91\u7AEF\u5224\u5B9A" : "\u8F83\u8FDC"}</span>
        <span class="pd-kpi-sub">\u5E93\u5B58 ${eggPred.belueCnt} \u9897 \xB7 ${eggPred.hasShinyParent ? "\u542B\u95EA\u4EB2\u672C(1/16)" : "\u5E38\u89C4\u4EB2\u672C(1/512)"}</span>
      </div>
    </div>
    ${eggPred.spikyStatus ? `<div class="pd-muted">\u26A1 ${escHtml(eggPred.spikyStatus)}</div>` : ""}
  </div>`;
    const cntOf = (k) => Number(G.itemCount?.(k)) || Number(G.S?.items?.[k]) || 0;
    const nurseryBerries = [
      { key: "belue-berry", label: "\u975B\u8393\xB7\u5B75\u95EA", cnt: eggPred.belueCnt ?? cntOf("belue-berry") },
      { key: "berry-oran", label: "\u6A59\u6A59\xB75\u5206", cnt: cntOf("berry-oran") },
      { key: "berry-pecha", label: "\u6843\u6843\xB715\u5206", cnt: cntOf("berry-pecha") },
      { key: "berry-sitrus", label: "\u6587\u67DA\xB730\u5206", cnt: cntOf("berry-sitrus") }
    ];
    const berryStrip = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u57F9\u80B2\u5C4B\u6838\u5FC3\u6811\u679C\u5E93\u5B58</span>
      <span class="pd-badge pd-badge-good">\u5B9E\u65F6\u8054\u52A8</span>
    </div>
    <div class="pd-berry-4col">
      ${nurseryBerries.map((b) => `<div class="pd-berry-mini">
        <span class="pd-berry-mini-lbl">${escHtml(b.label)}</span>
        ${itemSpriteImg(T, b.key, "pd-item-ic", b.label)}
        <b class="pd-num">\xD7${b.cnt}</b>
      </div>`).join("")}
    </div>
  </div>`;
    const rawEggs = Array.isArray(eggPred.incubating) ? eggPred.incubating : [];
    const maxEggs = Math.max(4, rawEggs.length);
    const shinySlotIdx = rawEggs.find((e) => e.isShiny)?.idx;
    const slots4 = Array.from({ length: maxEggs }, (_, i) => rawEggs[i] || null);
    const incHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u5B75\u5316\u69FD\u5B9E\u65F6\u72B6\u6001\uFF08${rawEggs.length}/4 \u86CB\uFF09</span>
      ${shinySlotIdx ? `<span class="pd-badge pd-badge-warn">\u2605 \u69FD${shinySlotIdx} \u9501\u5B9A\u95EA\u5149\u86CB</span>` : '<span class="pd-badge">\u771F\u5B9E 4 \u86CB\u4E0A\u9650</span>'}
    </div>
    <div class="pd-egg-grid">
      ${slots4.map((e, i) => {
      if (!e) {
        return `<div class="pd-egg-card is-empty">
            <span class="pd-egg-slot pd-num">\u69FD\u4F4D #${i + 1}</span>
            <span class="pd-muted">\u7A7A\u5B75\u5316\u69FD</span>
          </div>`;
      }
      return `<div class="pd-egg-card ${e.isShiny ? "is-shiny" : ""}">
          <div class="pd-egg-top">
            <span class="pd-egg-slot pd-num">\u69FD\u4F4D #${e.idx}</span>
            ${e.isShiny ? '<span class="pd-badge pd-badge-warn">\u2726 \u95EA\u5149\u86CB</span>' : '<span class="pd-badge">\u666E\u901A\u86CB</span>'}
          </div>
          <div class="pd-egg-sprite">${e.id ? monSpriteImg(T, e.id, !!e.isShiny, "pd-egg-sp", e.name) : ""}</div>
          <div class="pd-egg-name"><b>#${e.idx} ${escHtml(e.name)}</b></div>
          <div class="pd-egg-eta pd-num ${e.ready ? "pd-t-good" : ""}">${e.ready ? "\u2713 \u53EF\u7ACB\u5373\u5B75\u5316" : "\u5269 " + fmtEta(e.remMs)}</div>
        </div>`;
    }).join("")}
    </div>
  </div>`;
    return head + berryStrip + incHtml;
  }

  // src/features/explore/views.js
  function renderGeodeBadges(geodes, isExpected = false) {
    const out = [];
    for (let t = 4; t >= 0; t--) {
      const c = Number(geodes?.[t]) || 0;
      if (c >= 0.1) {
        const txt = isExpected && !Number.isInteger(c) ? c.toFixed(1) : String(Math.round(c));
        out.push(`<span class="pd-badge pd-tier-${t} pd-num">${GEODE_ZH[t]}\xD7${txt}</span>`);
      }
    }
    return out.length ? out.join("") : '<span class="pd-muted">\u65E0\u6676\u6D1E</span>';
  }
  function renderMineralMapHtml(mm, reachedFloors, maxFloors = 500) {
    if (!mm) return "";
    const fl = Number(reachedFloors) || 0;
    const mf = Math.max(400, Number(maxFloors) || 500);
    const fmtFloorChips = (arr, label, badgeCls) => {
      if (!arr || !arr.length) return "";
      const got = arr.filter((f) => f <= fl);
      const miss = arr.filter((f) => f > fl);
      const parts = [];
      if (got.length) {
        parts.push(`<span class="pd-badge ${badgeCls} pd-num">${label}\u53EF\u5403: ${got.map((f) => `${f}F`).join("\xB7")}</span>`);
      }
      if (miss.length) {
        parts.push(`<span class="pd-muted pd-num" style="overflow-wrap:anywhere">${label}\u9AD8\u5C42: ${miss.slice(0, 8).map((f) => `${f}F`).join("\xB7")}${miss.length > 8 ? "\u2026" : ""}</span>`);
      }
      return parts.join(" ");
    };
    const supLine = fmtFloorChips(mm.sup, "\u81F3\u5C0A", "pd-tier-4");
    const legLine = fmtFloorChips(mm.leg, "\u4F20\u8BF4", "pd-tier-3");
    const lines = [supLine, legLine].filter(Boolean);
    return `<div class="pd-muted" style="font-size:11px;line-height:1.5;padding:5px 7px;border-radius:6px;background:var(--pd-surface-2);border:1px solid var(--pd-border-soft);display:flex;flex-direction:column;gap:3px;overflow-wrap:anywhere">
    <div style="font-weight:700;color:var(--pd-text-sub)">1~${mf}F \u81F3\u5C0A / \u4F20\u8BF4\u6676\u6D1E\u5206\u5E03\uFF08\u2713 \u672C\u961F\u63A8\u81F3 ${fl}F \u53EF\u5403\u5230\uFF09</div>
    ${lines.length ? lines.map((l) => `<div class="pd-row-wrap">${l}</div>`).join("") : `<div class="pd-muted">\u672C\u77FF 1~${mf}F \u65E0\u81F3\u5C0A / \u4F20\u8BF4\u6676\u6D1E</div>`}
  </div>`;
  }
  function renderOverviewGeodeBrief(x) {
    const parts = [];
    const g = x?.geodes;
    if (Array.isArray(g)) {
      if (g[4] > 0) parts.push(`\u81F3\xD7${g[4]}`);
      if (g[3] > 0) parts.push(`\u4F20\xD7${g[3]}`);
    }
    const mm = x?.mineralMap;
    if (mm) {
      if (mm.sup?.length) parts.push(`\u81F3@${mm.sup.slice(0, 4).join("/")}F`);
      if (mm.leg?.length) parts.push(`\u4F20@${mm.leg.slice(0, 5).join("/")}F`);
    }
    return parts.length ? `<div class="pd-muted pd-num" style="font-size:10.5px;overflow-wrap:anywhere">${escHtml(parts.join(" \xB7 "))}</div>` : "";
  }
  function tierBadgeClass(tier) {
    if (!tier) return "";
    if (tier.tone === "danger") return "pd-badge-danger";
    if (tier.tone) return `pd-${tier.tone}`;
    return "";
  }
  function cardToneClass(tier) {
    if (!tier) return "pd-card-accent";
    if (tier.key === "SSS") return "pd-card-sss";
    if (tier.key === "SS" || tier.key === "S") return "pd-card-warn";
    if (tier.key === "D") return "pd-card-danger";
    if (tier.key === "A") return "pd-card-accent";
    return "";
  }
  function renderUndergroundView(T, state) {
    const G = T.Game, U = T.Underground;
    const occ = getUndergroundOccupancy(T);
    const under = occ.under;
    const slotsMax = occ.slotsMax;
    const leftToday = typeof U?.left === "function" ? Math.max(0, Number(U.left()) || 0) : 0;
    const maxDay = getUndergroundMaxDay(T);
    const allSlots = occ.allSlots;
    const running = occ.runningSlots;
    const claimable = occ.claimableSlots;
    const freeCount = occ.freeBayCount;
    const now = getClockNow(T);
    const sortedSlots = allSlots.slice().sort((a, b) => (Number(a?.bay) || 0) - (Number(b?.bay) || 0));
    const activeHtml = sortedSlots.length ? `<div class="pd-ug-live-list">${sortedSlots.map((sl) => {
      const done = isUnderSlotDone(T, sl);
      let prog = {};
      try {
        prog = typeof U?.progress === "function" ? U.progress(sl) || {} : {};
      } catch {
      }
      const topFl = ugTopFloor(T, sl) || Number(prog.floor) || 0;
      const sum = sl.res ? U.lootSum(sl, topFl) : { geodes: [0, 0, 0, 0, 0], money: 0, shards: 0 };
      const fbMult = 1 + (Number(sl.fb) || 0);
      const effMoney = Math.round((sum.money || 0) * fbMult);
      const effShards = Math.round((sum.shards || 0) * fbMult);
      const endAt = Number(sl.end) || 0;
      const remMs = done ? 0 : Math.max(0, endAt - now);
      const startFl = Number(sl.from) || 1;
      const thIcon = THEME_ICON[sl.theme] || "";
      const th = themeName(sl.theme);
      const nextThKey = under.next?.[sl.bay] || "";
      const nextTh = nextThKey ? `${THEME_ICON[nextThKey] || ""}${themeName(nextThKey)}` : "";
      return `<div class="pd-ug-live-item ${done ? "is-done" : ""}">
      <div class="pd-row">
        <span class="pd-ug-live-title"><b>\u69FD${(Number(sl.bay) || 0) + 1} \xB7 ${thIcon}${escHtml(th)}</b> <span class="pd-t-accent pd-num">${startFl}F \u2192 ${topFl}F</span></span>
        <span class="${done ? "pd-t-good" : "pd-t-warn"} pd-num pd-ug-live-eta">${done ? "\u2713 \u53EF\u9886\u53D6" : "\u5269 " + fmtEta(remMs)}</span>
      </div>
      <div class="pd-row pd-muted pd-num pd-ug-live-sub">
        <span>\u91D1\u5E01 ${fmtMoney(effMoney)} \xB7 \u788E\u7247 ${effShards}${fbMult > 1 ? ` (+${Math.round((fbMult - 1) * 100)}%)` : ""}</span>
        ${nextTh ? `<span>\u4E0B\u8F6E\uFF1A${escHtml(nextTh)}</span>` : ""}
      </div>
      <div class="pd-row-wrap pd-ug-live-geodes">${renderGeodeBadges(sum.geodes)}</div>
    </div>`;
    }).join("")}</div>` : '<div class="pd-muted">\u5F53\u524D\u65E0\u5728\u9014\u6316\u77FF\u961F\u4F0D</div>';
    const busy = !!state.ugRunning;
    const btnText = busy ? state.ugProgress || "\u6B63\u5728\u5168\u6D1E\u6478\u5E95\u4E0E\u5168\u5C40\u5BFB\u4F18\u2026" : leftToday <= 0 ? "\u8BA1\u7B97\u660E\u65E5\u9884\u6F14\u65B9\u6848\uFF08\u5168 4 \u5751\uFF09" : freeCount === 0 && running.length >= slotsMax ? "\u9884\u6F14\u4E0B\u8F6E\u56DE\u57CE\u6700\u4F18\u65B9\u6848" : "\u8BA1\u7B97\u5168\u5C40\u6700\u4F18\u65B9\u6848";
    const progPct = Math.max(4, Math.min(100, Math.round((Number(state.ugPct) || 0) * 100)));
    const allLends = getFriendLends(T, { mode: "underground", region: "sinnoh" });
    const highLends = allLends.filter((m) => (Number(m.level) || 1) >= 80 && (Number(m.rank) || 0) >= 3).length;
    const claimBanner = claimable.length ? `<div class="pd-alert pd-alert-warn"><b>\u{1F4E6} \u6709 ${claimable.length} \u4E2A\u77FF\u69FD\u5DF2\u5B8C\u6210\u5F85\u9886\u53D6</b><span>\u8BF7\u5148\u5728\u6E38\u620F\u5185\u70B9\u51FB\u300C\u9886\u53D6\u300D\u8BA9\u7CBE\u7075\u8FD4\u76D2\u817E\u51FA\u69FD\u4F4D\uFF0C\u518D\u70B9\u4E0B\u65B9\u8BA1\u7B97\u5373\u53EF\u6392\u6EE1\u6700\u4F18\u9635\u5BB9\u3002</span></div>` : "";
    const ctrlHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u5728\u9014\u6316\u77FF\u76D1\u63A7 (${running.length}/${slotsMax}${claimable.length ? ` \xB7 ${claimable.length}\u53EF\u9886` : ""})</span>
      <span class="pd-badge pd-num">\u4ECA\u65E5\u5269\u4F59 ${leftToday}/${maxDay}</span>
    </div>
    ${activeHtml}
    ${claimBanner}
    <div class="pd-row pd-muted pd-num" style="padding-top:4px;border-top:1px solid var(--pd-border-soft)">
      <span>v0.6.35 12\u4E3B\u9898 \xB7 \u597D\u53CB\u53EF\u501F <b class="pd-t-accent">${allLends.length}</b> \u53EA${highLends ? ` (\u9AD8\u6218 ${highLends})` : ""}</span>
      <span>\u7A7A\u95F2 ${freeCount}/${slotsMax}</span>
    </div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri pd-btn-block" data-pd-act="ug-run" ${busy ? "disabled" : ""}>${escHtml(btnText)}</button>
      ${busy ? '<button class="pd-btn pd-btn-danger" data-pd-act="ug-stop">\u505C\u6B62</button>' : ""}
    </div>
    ${busy ? `<div class="pd-bar"><i data-pd-role="ug-prog-bar" style="width:${progPct}%"></i></div><div class="pd-muted pd-num" data-pd-role="ug-prog-txt">${escHtml(state.ugProgress || "")}</div>` : ""}
    ${state.ugToast ? `<div class="pd-alert pd-alert-good">${escHtml(state.ugToast)}</div>` : ""}
  </div>`;
    let planHtml = "";
    const plan = state.ugPlan ? deriveLiveUgPlan(T, state.ugPlan) : null;
    if (plan && plan.error) {
      planHtml = `<div class="pd-alert pd-alert-danger">${escHtml(plan.error)}</div>`;
    } else if (plan) {
      const t = plan.totals || {};
      const isOnline = plan.mode === "online";
      const staleHtml = plan.staleReason ? `<div class="pd-alert ${plan.seedMismatch ? "pd-alert-danger" : "pd-alert-warn"}"><div class="pd-row"><span>\u26A0 ${escHtml(plan.staleReason)}</span><button class="pd-btn pd-btn-sm pd-btn-pri" data-pd-act="ug-run">\u5237\u65B0\u65B9\u6848</button></div></div>` : "";
      const waitHtml = plan.waitBetterTip ? `<div class="pd-alert pd-alert-warn"><b>\u23F1 \u7B49\u5F85\u66F4\u80A5\u63D0\u9192</b><span>\u5728\u9014\u69FD${plan.waitBetterTip.bay + 1} \u4E0B\u8F6E\u660E\u724C\u4E3A ${THEME_ICON[plan.waitBetterTip.theme] || ""}${escHtml(themeName(plan.waitBetterTip.theme))}\uFF08${escHtml(plan.waitBetterTip.tier.badge)} \xB7 \u4F30 ${plan.waitBetterTip.estWorth}\uFF09\uFF0C\u4E0D\u7740\u6025\u53EF\u7B49\u56DE\u57CE\u518D\u6D3E\u3002</span></div>` : "";
      const skippedHtml = Array.isArray(plan.skippedBays) && plan.skippedBays.length ? `<div class="pd-card">
          <div class="pd-row">
            <span class="pd-card-title">\u672C\u6B21\u62E9\u4F18\u8F6E\u7A7A\u69FD\u4F4D\uFF08\u81EA\u52A8\u8DF3\u8FC7\u6700\u5F31\u5751\uFF09</span>
            <span class="pd-badge pd-num">\u8DF3\u8FC7 ${plan.skippedBays.length} \u5751</span>
          </div>
          ${plan.skippedBays.map((sk) => `<div class="pd-muted-row">
            <span><b>\u69FD${sk.bay + 1} \xB7 ${THEME_ICON[sk.theme] || ""}${escHtml(themeName(sk.theme))}</b>${sk.estFloors ? ` <span class="pd-num pd-muted">\u7EA6 ${sk.estFloors}F</span>` : ""}</span>
            <span class="pd-row-wrap"><span class="pd-badge ${tierBadgeClass(sk.tier)}">${escHtml(sk.tier.badge)}</span><span class="pd-num pd-muted">${sk.estWorth}</span></span>
          </div>`).join("")}
        </div>` : "";
      const ov = Array.isArray(plan.dayOverview) ? plan.dayOverview : [];
      const hiddenSum = plan.hiddenSummary;
      const totalOvCount = ov.length + (hiddenSum ? hiddenSum.count : 0);
      const ovTitle = plan.isTomorrowPreview ? `\u660E\u65E5\u77FF\u5751\u80A5\u5EA6\u5168\u89C8\uFF08\u660E\u724C ${ov.length} \u5751${hiddenSum ? ` + \u672A\u77E5 ${hiddenSum.count} \u8D9F` : ""}\uFF09` : `\u4ECA\u65E5\u5269\u4F59\u77FF\u5751\u80A5\u5EA6\u5168\u89C8\uFF08\u5171 ${totalOvCount} \u8D9F\uFF09`;
      const overviewHtml = ov.length || hiddenSum ? `<details class="pd-details" ${plan.isTomorrowPreview ? "open" : ""}>
          <summary>
            <span>${escHtml(ovTitle)}</span>
            <span class="pd-badge pd-num">\u660E\u724C\u80A5\u77FF ${ov.filter((x) => x.tier.rank >= 4).length} \u5904</span>
          </summary>
          <div class="pd-details-body" style="gap:4px">
            ${ov.map((x) => `<div class="pd-muted-row" style="flex-direction:column;align-items:stretch;gap:2px">
              <div class="pd-row">
                <span><b>${x.status === "next" ? `\u5728\u9014\u4E0B\u8F6E` : `\u7B2C${x.orderIdx}\u8D9F`}</b>${x.seed != null ? ` <span class="pd-muted pd-num">#${x.seed}</span>` : ""}${x.known ? ` \xB7 \u69FD${x.bay + 1} ${THEME_ICON[x.theme] || ""}${escHtml(themeName(x.theme))}` : " \xB7 \u540E\u6392\u9884\u6D4B"}${x.start ? ` <span class="pd-muted pd-num">${x.start}F\u2192${isOnline ? "\u5747" : ""}${x.floors || "?"}F</span>` : x.floors ? ` <span class="pd-muted pd-num">${isOnline ? "\u5747" : ""}${x.floors}F</span>` : ""}</span>
                <span class="pd-row-wrap">
                  <span class="pd-badge ${tierBadgeClass(x.tier)}">${escHtml(x.tier.badge)}</span>
                  <span class="pd-num pd-muted">${x.worth}</span>
                </span>
              </div>
              ${!isOnline ? renderOverviewGeodeBrief(x) : ""}
            </div>`).join("")}
            ${hiddenSum ? `<div class="pd-muted-row" style="border-top:1px dashed var(--pd-border-soft);padding-top:4px">
              <span><b>\u540E\u6392\u5269\u4F59 ${hiddenSum.count} \u8D9F</b> \xB7 12 \u4E3B\u9898\u65E0\u653E\u56DE\u52A8\u6001\u62BD\u7B7E\uFF08\u5019\u9009 ${hiddenSum.poolSize} \u4E3B\u9898\uFF09</span>
              <span class="pd-row-wrap">
                <span class="pd-badge ${tierBadgeClass(hiddenSum.tier)}">\u5747\u4F30 ${escHtml(hiddenSum.tier.key)}</span>
                <span class="pd-num pd-muted">\u2248${hiddenSum.avgWorth}</span>
              </span>
            </div>` : ""}
          </div>
        </details>` : "";
      const isPreview = !!(plan.isTomorrowPreview || plan.isNextWavePreview);
      const nextWaveBanner = plan.isNextWavePreview ? `<div class="pd-alert pd-alert-warn"><b>\u23F3 4/4 \u5168\u5728\u9014 \xB7 \u4E0B\u8F6E\u56DE\u57CE\u9884\u6F14</b><span>\u5F53\u524D 4 \u69FD\u5747\u5728\u63A2\u9669\u4E2D${plan.earliestReturnAt > now ? `\uFF0C\u6700\u65E9\u7EA6 ${fmtEta(plan.earliestReturnAt - now)} \u540E\u56DE\u57CE` : ""}\u3002\u4EE5\u4E0B\u5DF2\u6309\u5404\u69FD\u4E0B\u8F6E\u4E3B\u9898\u9884\u6F14\u6700\u4F18\u9635\u5BB9\uFF0C\u56DE\u57CE\u817E\u51FA\u7A7A\u69FD\u540E\u518D\u70B9\u5237\u65B0\u586B\u5165\u3002</span></div>` : "";
      const stepCards = (plan.steps || []).map((st, idx) => {
        const tier = st.actualTier;
        const teamStrip = `<div class="pd-mini-roster">${st.team.map((m) => {
          const nm = monName(T, m.id);
          return `<div class="pd-mini-mon ${m.lent ? "is-lend" : ""}" title="${escHtml(nm)}${m.shiny ? "\u2726" : ""} R${m.rank}${m.lent ? " \xB7 \u501F\u81EA" + escHtml(m.friendName || "\u597D\u53CB") : ""}">
          ${monSpriteImg(T, m.id, !!m.shiny, "pd-mini-sp", nm)}
          <span class="pd-mini-nm">${escHtml(nm)}</span>
          <span class="pd-mini-rk pd-num">${m.lent ? `\u501F${m.lootBonusPct ? "+" + m.lootBonusPct + "%" : "R" + m.rank}` : `R${m.rank}`}</span>
        </div>`;
        }).join("")}</div>`;
        const durMin = Math.max(1, Math.round((st.durationMs || 0) / 6e4));
        const floorStr = `${st.start}F \u2192 ${st.floors}F`;
        const fillBtnLabel = st.isFilled ? "\u2713 \u5DF2\u586B\u5165 \xB7 \u53BB\u51FA\u53D1" : st.startMismatch ? `\u26A0 \u8D77\u5C42\u672A\u540C\u6B65 \xB7 \u8BBE\u56DE ${st.start}F` : "\u586B\u5165\u786E\u8BA4 \u2197";
        const fillBtnCls = st.isFilled ? "pd-btn pd-btn-sm" : "pd-btn pd-btn-sm pd-btn-pri";
        return `<div class="pd-card ${cardToneClass(tier)}">
        <div class="pd-row">
          <div class="pd-row-wrap">
            <b>${isOnline ? "" : `\u987A\u53D1 #${idx + 1} \xB7 `}\u69FD${st.bay + 1} ${THEME_ICON[st.theme] || ""}${escHtml(themeName(st.theme))}</b>
            <span class="pd-badge ${tierBadgeClass(tier)}">${escHtml(tier.badge)}</span>
            ${st.willReroll ? '<span class="pd-badge pd-badge-danger">\u26A0 \u649E\u4E3B\u9898\u91CD\u62BD</span>' : ""}
          </div>
          <span class="pd-t-accent pd-num"><b>${floorStr}</b></span>
        </div>
        <div class="pd-row pd-muted pd-num">
          <span>${escHtml(tier.sub)}</span>
          <span>\u7EA6 ${durMin} \u5206</span>
        </div>
        <div class="pd-row pd-muted pd-num">
          <span>${isOnline ? `\u8054\u673A ${st.samples || 16} \u6837\u672C\u4E2D\u4F4D\u6570` : `\u79CD\u5B50 #${st.seed} \xB7 \u5168\u5929\u6392 #${st.dayRank}/${st.dayTotal}`}${st.yieldedToFuture ? " \xB7 \u5DF2\u4E3A\u540E\u6392\u7559\u738B\u724C" : ""}</span>
          <span>${isOnline ? "\u671F\u671B\u4F30" : "\u5B9E\u6218\u4F30"} ${st.worth}</span>
        </div>
        ${st.dropWarn ? `<div class="pd-alert pd-alert-danger" style="padding:5px 8px"><span>${escHtml(st.dropWarn)}</span></div>` : ""}
        ${st.friendNote ? `<div class="pd-muted">\u{1F91D} <b class="pd-t-accent">${escHtml(st.friendNote)}</b></div>` : ""}
        ${teamStrip}
        ${!isOnline && st.mineralMap ? renderMineralMapHtml(st.mineralMap, st.floors, plan.maxFloors || 500) : ""}
        <div class="pd-row">
          <div class="pd-row-wrap">${renderGeodeBadges(st.geodes, isOnline)}</div>
          <div class="pd-row-wrap">
            ${!isPreview ? `<button class="${fillBtnCls}" data-pd-act="ug-send" data-pd-bay="${st.bay}" title="\u586B\u5165\u6E38\u620F\u539F\u751F\u5361\u7247\uFF0C\u6838\u5BF9\u540E\u624B\u52A8\u70B9\u51FA\u53D1">${fillBtnLabel}</button>` : ""}
          </div>
        </div>
      </div>`;
      }).join("");
      const fillAllBtn = !isPreview && (plan.steps || []).length >= 2 ? `<button class="pd-btn pd-btn-pri pd-btn-block" data-pd-act="ug-fill-all" title="\u4E00\u6B21\u6027\u628A\u5168\u90E8\u5F85\u6D3E\u5751\u4F4D\u7684\u961F\u4F0D\u4E0E\u8D77\u5C42\u586B\u5165\u6E38\u620F\u5361\u7247\uFF0C\u6309\u69FD1\u2192\u69FD4\u987A\u5E8F\u51FA\u53D1\u5373\u53EF">\u4E00\u952E\u5168\u90E8\u586B\u5165 \u2197</button>` : "";
      const summaryCard = (plan.steps || []).length ? `<div class="pd-card pd-card-good">
          <div class="pd-row">
            <b>${plan.isTomorrowPreview ? "\u660E\u65E5\u9884\u6F14\u6700\u4F18\u65B9\u6848" : plan.isNextWavePreview ? "\u4E0B\u8F6E\u56DE\u57CE\u9884\u6F14\u65B9\u6848" : isOnline ? "\u8054\u673A\u7A33\u5065\u6700\u4F18\u65B9\u6848" : "\u5168\u5C40\u6700\u4F18\u65B9\u6848"}\uFF08${isPreview ? "\u9884\u6F14" : "\u5F85\u6D3E"} ${plan.steps.length} \u5751${plan.dispatchedCount ? ` \xB7 \u5DF2\u53D1 ${plan.dispatchedCount} \u5751` : ""}\uFF09</b>
            <span class="pd-num">${plan.ms}ms</span>
          </div>
          <div class="pd-row-wrap">${renderGeodeBadges(t.geodes, isOnline)}</div>
          <div class="pd-muted pd-num">${isOnline ? "\u4E2D\u4F4D\u603B\u63A8" : "\u603B\u63A8\u8FDB"} ${t.floors}F \xB7 \u9884\u8BA1 ${fmtMoney(t.money)} \xB7 \u788E\u7247 ${t.shards} \xB7 \u603B\u4F30\u503C ${t.geodeWorth}</div>
          ${fillAllBtn}
        </div>` : plan.dispatchedCount ? `<div class="pd-card pd-card-good"><b>\u2713 \u672C\u8F6E\u89C4\u5212\u7684 ${plan.dispatchedCount} \u4E2A\u5751\u4F4D\u5DF2\u5168\u90E8\u6838\u9500\u51FA\u53D1\uFF01</b><div class="pd-muted">\u7B49\u5F85\u69FD\u4F4D\u56DE\u57CE\u6216\u6709\u65B0\u7A7A\u95F2\u69FD\u540E\u518D\u70B9\u8BA1\u7B97\u5373\u53EF\u3002</div></div>` : plan.claimableCount ? `<div class="pd-alert pd-alert-warn"><b>\u{1F4E6} \u8BF7\u5148\u9886\u53D6 ${plan.claimableCount} \u4E2A\u5DF2\u5B8C\u6210\u77FF\u69FD</b><span>\u9886\u53D6\u817E\u51FA\u7A7A\u69FD\u540E\u518D\u70B9\u8BA1\u7B97\u5168\u5C40\u6700\u4F18\u65B9\u6848\u3002</span></div>` : `<div class="pd-card"><b>\u5F53\u524D 4 \u69FD\u5747\u5728\u63A2\u9669\u4E2D</b><div class="pd-muted">\u4ECA\u65E5\u5269\u4F59 ${leftToday}/${maxDay} \u8D9F\uFF0C\u56DE\u57CE\u540E\u5373\u53EF\u6D3E\u53D1\u4E0B\u4E00\u8F6E\u3002</div></div>`;
      planHtml = staleHtml + nextWaveBanner + waitHtml + summaryCard + overviewHtml + skippedHtml + stepCards;
    }
    return ctrlHtml + planHtml;
  }
  function renderMegaStonesView(T) {
    const data = analyzeMegaStones(T);
    const now = getClockNow(T);
    const onlyMissing = settings.megaOnlyMissing !== false;
    const pct = data.totalGems ? Math.round(data.gotGems / data.totalGems * 100) : 0;
    const topCard = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">Mega \u77F3\u6536\u96C6\u8FDB\u5EA6</span>
      <span class="pd-num"><b>\u8FDB\u5316\u77F3 ${data.gotGems}/${data.totalGems}</b> \xB7 <span class="pd-t-accent">\u5F02\u8272 ${data.gotShiny}/${data.totalGems}</span></span>
    </div>
    <div class="pd-bar"><i style="width:${pct}%"></i></div>
    <div class="pd-row pd-muted">
      <label><input type="checkbox" data-pd-act="mega-only-missing" ${onlyMissing ? "checked" : ""}> \u4EC5\u663E\u793A\u672A\u53CC\u5168\uFF08\u7D27\u51D1\u6D4F\u89C8\uFF09</label>
      <span>\u5DF2\u8FBE\u6210 <b class="pd-t-warn pd-num">${data.readyNow.length}</b> \u9879</span>
    </div>
  </div>`;
    let readyCard = "";
    if (data.readyNow.length || settings.megaForecast2h && data.upcoming2h.length) {
      const cardsHtml = data.readyNow.map((m) => {
        const rem = m.endsAt && m.endsAt > now ? `\u81F3 ${fmtClockHM2(m.endsAt)}` : "";
        const need = m.missingN ? "\u7F3A\u77F3" : "\u7F3A\u95EA";
        const p0 = m.places[0];
        const targetCh = p0?.ch ?? m.ch;
        const spId = m.megaId || m.monId || 0;
        const monArt = spId ? monSpriteImg(T, spId, !m.missingN, "pd-mega-hot-sp", m.monName) : "";
        const gemArt = m.gemKey ? itemSpriteImg(T, m.gemKey, spId ? "pd-mega-gem-badge" : "pd-item-ic-lg", m.gemName) : "";
        let topLeftBadge = `<span class="pd-badge pd-badge-warn">${escHtml(rem || m.condLabel)}</span>`;
        if (m.catType === "spot") {
          if (m.spotWaiting) topLeftBadge = '<span class="pd-badge pd-badge-good">\u2728 \u5F85\u62FE\u53D6</span>';
          else if (Number(m.spotCooldown) > 0) topLeftBadge = `<span class="pd-badge pd-badge-warn pd-num">\u51B7\u5374\u5269${m.spotCooldown}\u573A</span>`;
          else topLeftBadge = '<span class="pd-badge pd-badge-good pd-num">\u51B7\u5374\u5C31\u7EEA</span>';
        }
        const teamTxt = m.catType === "spot" && Array.isArray(m.spotTeamNames) && m.spotTeamNames.length ? ` \xB7 \u643A${m.spotTeamNames.join("+")}` : "";
        const subTxt = [m.condLabel, m.forecastTxt].filter(Boolean).join(" \xB7 ") + teamTxt;
        return `<div class="pd-mega-hot-card">
        <div class="pd-mega-hot-head">
          ${topLeftBadge}
          <span class="pd-badge pd-badge-accent pd-num">${escHtml(need)}</span>
        </div>
        <div class="pd-mega-hot-art">${monArt}${gemArt}</div>
        <div class="pd-mega-hot-name"><b>${escHtml(m.monName)}</b></div>
        <div class="pd-mega-hot-sub">${escHtml(subTxt)}</div>
        ${targetCh != null ? `<button class="pd-btn pd-btn-sm ${m.catType === "spot" && Number(m.spotCooldown) > 0 && !m.spotWaiting ? "" : "pd-btn-pri"} pd-btn-block" data-pd-act="go-chapter" data-pd-ch="${targetCh}">${m.catType === "spot" && Number(m.spotCooldown) > 0 && !m.spotWaiting ? `\u51B7\u5374\u5269${m.spotCooldown}\u573A \u2197` : "\u524D\u5F80 \u2197"}</button>` : ""}
      </div>`;
      }).join("");
      const up2h = settings.megaForecast2h && data.upcoming2h.length ? `<div class="pd-muted" style="font-size:11px">2h \u9884\u544A\uFF1A${data.upcoming2h.slice(0, 4).map((u) => `<b>${escHtml(u.name)}</b>(${escHtml(u.weatherLabel)} ${fmtClockHM2(u.at)})`).join(" \xB7 ")}</div>` : "";
      readyCard = `<div class="pd-card pd-card-warn">
      <div class="pd-card-title">
        <span>\u6B64\u523B\u6761\u4EF6\u5DF2\u8FBE\u6210 \xB7 \u7ACB\u5373\u53BB\u5237 (${data.readyNow.length})</span>
        <span class="pd-muted">\u7A00\u6709\u5929\u6C14/\u8D85Boss \u4F18\u5148</span>
      </div>
      ${cardsHtml ? `<div class="pd-mega-hot-grid">${cardsHtml}</div>` : '<div class="pd-muted">\u6B64\u523B\u6682\u65E0\u9650\u65F6\u6761\u4EF6\u8FBE\u6210\u9879</div>'}
      ${up2h}
    </div>`;
    }
    const catsHtml = data.categories.map((cat) => {
      const cPct = cat.total ? Math.round(cat.fullCount / cat.total * 100) : 0;
      const filtered = onlyMissing ? cat.rows.filter((r) => !r.fullyDone) : cat.rows;
      const itemsHtml = filtered.length ? filtered.map((r) => {
        const statusTxt = r.fullyDone ? "\u2713\u53CC\u5168" : r.missingN ? "\u7F3A\u77F3" : "\u7F3A\u95EA";
        const statusCls = r.fullyDone ? "pd-t-good" : r.missingN ? "pd-t-warn" : "pd-t-accent";
        const p0 = r.places[0];
        const targetCh = p0?.ch ?? r.ch;
        const placeTxt = r.places.length ? r.places.map((p) => p.label).join(" / ") : "";
        const actionBtn = !r.fullyDone && r.specialJump ? `<button class="pd-btn pd-btn-sm" data-pd-act="go-screen" data-pd-screen="${escHtml(r.specialJump.screen)}">${escHtml(r.specialJump.label)}</button>` : targetCh != null && !r.fullyDone ? `<button class="pd-btn pd-btn-sm" data-pd-act="go-chapter" data-pd-ch="${targetCh}">\u524D\u5F80 \u2197</button>` : "";
        const spIc = r.megaId || r.monId ? monSpriteImg(T, r.megaId || r.monId, !r.missingN, "pd-mon-ic", r.monName) : "";
        if (r.catType === "special") {
          return `<div class="pd-mega-compact pd-mega-special">
              <div class="pd-mega-top">
                <div class="pd-mega-top-left">
                  ${spIc}<b>${escHtml(r.monName)}</b>
                  ${r.shortTag ? `<span class="pd-badge pd-badge-accent pd-num">${escHtml(r.shortTag)}</span>` : ""}
                </div>
                <div class="pd-mega-top-right">
                  <span class="${statusCls} pd-num pd-mega-status">${escHtml(statusTxt)}</span>
                  ${actionBtn}
                </div>
              </div>
              ${r.condLabel ? `<div class="pd-mega-desc">${escHtml(r.condLabel)}</div>` : ""}
              ${r.forecastTxt ? `<div class="pd-mega-prog pd-num">${escHtml(r.forecastTxt)}</div>` : ""}
            </div>`;
        }
        let spotBadgeHtml = "";
        if (r.catType === "spot" && !r.fullyDone) {
          if (r.spotWaiting) {
            spotBadgeHtml = '<span class="pd-badge pd-badge-good">\u2728 \u5DF2\u51FA\u73B0\xB7\u5F85\u62FE\u53D6</span>';
          } else if (Number(r.spotCooldown) > 0) {
            spotBadgeHtml = `<span class="pd-badge pd-badge-warn pd-num">\u51B7\u5374\u5269${r.spotCooldown}\u573A</span>`;
          } else {
            spotBadgeHtml = '<span class="pd-badge pd-badge-good pd-num">\u51B7\u5374\u5C31\u7EEA</span>';
          }
        }
        const teamReqTxt = r.catType === "spot" && Array.isArray(r.spotTeamNames) && r.spotTeamNames.length ? `\u643A ${r.spotTeamNames.join("+")}` : "";
        const metaLine = [placeTxt, teamReqTxt].filter(Boolean).join(" \xB7 ");
        return `<div class="pd-mega-compact ${!r.fullyDone && (r.conditionMet && r.when || r.spotWaiting) ? "is-hot" : ""}">
            <div class="pd-mega-top">
              <div class="pd-mega-top-left">
                ${spIc}<b>${escHtml(r.monName)}</b>
                ${r.condLabel ? `<span class="pd-badge ${r.isRareWeather || r.catType === "boss" ? "pd-badge-warn" : ""}">${escHtml(r.condLabel)}</span>` : ""}
                ${spotBadgeHtml}
                ${r.forecastTxt ? `<span class="pd-badge pd-badge-accent pd-num">${escHtml(r.forecastTxt)}</span>` : ""}
              </div>
              <div class="pd-mega-top-right">
                <span class="${statusCls} pd-num pd-mega-status">${escHtml(statusTxt)}</span>
                ${actionBtn}
              </div>
            </div>
            ${metaLine ? `<div class="pd-mega-desc">${escHtml(metaLine)}</div>` : ""}
          </div>`;
      }).join("") : '<div class="pd-muted" style="padding:4px 0">\u672C\u5206\u7C7B\u5DF2\u5168\u90E8\u53CC\u5168\uFF01</div>';
      return `<details class="pd-details" ${cat.id === "boss" || cat.id === "spot" && cat.fullCount < cat.total || cat.id === "drop" && data.readyNow.length ? "open" : ""}>
      <summary>
        <span>${escHtml(cat.title)} <span class="pd-muted pd-num">(\u77F3 ${cat.gemCount} \xB7 \u95EA ${cat.shinyCount})</span></span>
        <span class="pd-badge pd-num">\u5168\u6EE1 ${cat.fullCount}/${cat.total}</span>
      </summary>
      <div class="pd-details-body" style="gap:4px">
        <div class="pd-bar"><i style="width:${cPct}%"></i></div>
        ${itemsHtml}
      </div>
    </details>`;
    }).join("");
    return topCard + readyCard + catsHtml;
  }

  // src/features/combat/views.js
  var RAID_FILTERS = [
    { key: "all", label: "\u5168\u90E8" },
    { key: "core_shiny", label: "\u2605 \u6838\u5FC3\u5F02\u8272" },
    { key: "shiny_pass", label: "\u2726 \u5176\u4ED6\u5F02\u8272" },
    { key: "direct", label: "\u2713 \u76F4\u63A5\u53EF\u6253" },
    { key: "trainable", label: "\u2191 \u57F9\u517B\u53EF\u8FC7" },
    { key: "hard", label: "\u6682\u96BE" }
  ];
  var LEAGUE_FILTERS = [
    { key: "all", label: "\u5168\u90E8" },
    { key: "direct", label: "\u2713 \u5DF2\u53EF\u6253\u8FC7" },
    { key: "trainable", label: "\u2191 \u5DEE\u4E00\u70B9" },
    { key: "hard", label: "\u6682\u96BE" }
  ];
  function matchesStrictBucket(row, filterKey) {
    if (filterKey === "all") return true;
    return row.filterBucket === filterKey;
  }
  function toastAlertCls(msg) {
    return /^(?:⚠|有 \d+ 只|未|已切至.*未|.*失败|.*异常)/.test(String(msg || "")) ? "pd-alert-danger" : "pd-alert-good";
  }
  function tierLabel(t) {
    if (t === 6) return "\u2726 \u5F02\u8272";
    if (t === 7) return "\u6355\u83B7\u6218";
    return `\u7CBE\u82F1 ${t}`;
  }
  function mineTagHtml() {
    return "";
  }
  function renderDailyRaidDrawCard(T) {
    const prev = predictDailyRaidReroll(T);
    if (!prev || !prev.lane?.length) return "";
    const hasAnyBoss = prev.lane.some((x) => x.formId > 0);
    if (!hasAnyBoss) return "";
    const subParts = [`\u5171 ${prev.lane.length} \u533A\u5019\u9009`];
    if (prev.rerolled) subParts.push("\u4ECA\u65E5\u5DF2\u91CD\u62BD");
    else if (prev.nextItem?.formId) subParts.push(`\u91CD\u62BD\u5FC5\u51FA\uFF1A${prev.nextItem.name}\u2726\uFF08${prev.nextItem.shinyOwned ? "\u5DF2\u95EA" : "\u672A\u5F00\u95EA\uFF01"}\uFF09`);
    else if (prev.canReroll) subParts.push("\u4ECA\u65E5\u5269\u4F59 1 \u6B21\u91CD\u62BD");
    return `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u4ECA\u65E5\u56E2\u4F53\u6218\u62BD\u7B7E \xB7 \u91CD\u62BD\u7ED3\u679C\u9884\u89C8</div>
        <div class="pd-muted">${escHtml(subParts.join(" \xB7 "))}</div>
      </div>
      ${prev.nextItem?.formId ? `<span class="pd-badge ${prev.nextItem.shinyOwned ? "" : "pd-badge-good"}">\u91CD\u62BD\u2192${escHtml(prev.nextItem.name)}</span>` : ""}
    </div>
    <div class="pd-raid-draw-lane">
      ${prev.lane.map((x) => `<div class="pd-raid-draw-tile ${x.isDrawn ? "is-drawn" : x.isNext ? "is-next" : ""}">
        ${x.formId ? monSpriteImg(T, x.formId, true, "pd-draw-sp", x.name) : ""}
        <div class="pd-raid-draw-name">${escHtml(x.name)}</div>
        <div class="pd-raid-draw-sub">${escHtml(x.regZh)}${x.isDrawn ? " \xB7 <b>\u62BD\u4E2D</b>" : x.isNext ? " \xB7 <b>\u91CD\u62BD\u5FC5\u51FA</b>" : ""}</div>
        <span class="pd-badge ${x.shinyOwned ? "" : x.familyShinyOwned ? "pd-badge-accent" : "pd-badge-warn"}" style="font-size:10px;padding:1px 5px">${x.shinyOwned ? "\u5DF2\u95EA" : x.familyShinyOwned ? "\u5BB6\u65CF\u5DF2\u95EA" : "\u672A\u95EA"}</span>
      </div>`).join("")}
    </div>
  </div>`;
  }
  function renderCombatHubView(T, state) {
    const G = T.Game, CR = T.CandyRun, BB = T.BlocBoss, TW = T.Tower;
    const dec = evaluateDailyShinyRaidDecision(T);
    const candyLeft = Math.max(0, (Number(CR?.perDay?.()) || 1) - (Number(CR?.runsToday?.()) || 0));
    const blocLeft = Math.max(0, (Number(BB?.perDay?.()) || 2) - (Number(BB?.runsToday?.()) || 0));
    const rawTwBest = typeof TW?.best === "function" ? TW.best() : G.S?.tower?.best;
    const twBest = Number(rawTwBest && typeof rawTwBest === "object" ? rawTwBest.floor : rawTwBest) || 0;
    const nextMega = resolveDefaultMegaPrepTarget(T);
    const platesCnt = Object.keys(G.S?.plates || G.S?.under?.plates || {}).length;
    const directRaidCnt = (state.raidScan?.rows || []).filter((r) => r.filterBucket === "direct" || r.filterBucket === "core_shiny").length;
    const directLeagueCnt = (state.leagueScan?.rows || []).filter((r) => r.filterBucket === "direct").length;
    const tiles = [
      { group: "combat", tab: "raid", mode: "elite", title: "\u7CBE\u82F1 & \u8D85\u56E2\u626B\u63CF", sub: "\u5168\u5173\u5361\u7D27\u51D1\u5B9E\u6218\u5217\u8868", badge: state.raidScan ? `\u76F4\u6253 ${directRaidCnt} \u5173` : "\u70B9\u51FB\u626B\u63CF", tone: "good", id: 384 },
      { group: "combat", tab: "raid", mode: "league", title: "\u5730\u533A\u8054\u76DF\u6218", sub: "6 \u5927\u5730\u533A\u56DB\u5929\u738B\u8FDE\u6218", badge: state.leagueScan ? `\u53EF\u63A8 ${directLeagueCnt} \u533A` : "6 \u5730\u533A", tone: "warn", id: 149 },
      { group: "combat", tab: "candy", title: "\u7CD6\u679C\u5DE5\u5382", sub: "\u4ECA\u65E5\u5C5E\u6027 \xB7 6\u5BA0\u51B2\u5C42", badge: candyLeft > 0 ? `\u4F59 ${candyLeft}/1` : "\u5DF2\u5B8C\u6210", tone: candyLeft > 0 ? "warn" : "good", id: 445 },
      { group: "combat", tab: "bloc", title: "\u5B9D\u53EF\u65B9\u5757\u9996\u9886", sub: "10 \u5BA0\u5355\u5217\u9632\u622A\u65AD\u6392\u9635", badge: blocLeft > 0 ? `\u4F59 ${blocLeft}/2` : "\u5DF2\u5B8C\u6210", tone: blocLeft > 0 ? "warn" : "good", id: 493 },
      { group: "combat", tab: "tower", title: "\u5BF9\u6218\u5854\u9884\u6D4B", sub: "\u5206\u7247 3 \u5C40\u8BD5\u8DD1 \xB7 0 \u5361\u987F", badge: `${twBest}F`, tone: "accent", id: 487 },
      { group: "growth", tab: "mega_prep", title: "\u8D85\u7EA7\u5F02\u8272\u5907\u6218", sub: `${monName(T, nextMega.zoneId)} \xB7 \u56DB\u6863\u6D4B\u7B97`, badge: nextMega.openNow ? "\u5F00\u653E\u4E2D" : "\u5907\u6218\u4E2D", tone: "danger", id: nextMega.zoneId || 71501 }
    ];
    return `<div class="pd-card pd-card-accent">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u6BCF\u65E5\u4F5C\u6218\u4E2D\u67A2</div>
        <div class="pd-muted">\u7CBE\u82F1\u8D85\u56E2 \xB7 \u5730\u533A\u8054\u76DF \xB7 \u5854\u5C42 \xB7 \u7CD6\u679C \xB7 \u65B9\u5757\u4E00\u952E\u76F4\u8FBE</div>
      </div>
      ${dec ? `<span class="pd-badge pd-badge-warn">${escHtml(dec.action)}</span>` : ""}
    </div>
    <div class="pd-hub-grid">
      ${tiles.map((x) => `<button class="pd-hub-tile" type="button" data-pd-act="go-tab" data-pd-group="${x.group}" data-pd-tab="${x.tab}"${x.mode ? ` data-pd-raid-mode="${x.mode}"` : ""}>
        <div class="pd-hub-top">
          ${monSpriteImg(T, x.id, false, "pd-hub-sp", x.title)}
          <span class="pd-badge pd-badge-${x.tone} pd-num">${escHtml(x.badge)}</span>
        </div>
        <div class="pd-hub-title">${escHtml(x.title)}</div>
        <div class="pd-hub-sub">${escHtml(x.sub)}</div>
      </button>`).join("")}
    </div>
    <div class="pd-muted-row" style="margin-top:4px">
      <span>\u963F\u5C14\u5B99\u65AF \xB7 \u4E16\u754C\u9996\u9886\u8FDB\u5EA6</span>
      <span class="pd-badge pd-badge-warn pd-num">\u77F3\u677F ${platesCnt}/17</span>
    </div>
  </div>`;
  }
  function renderRaidView(T, state) {
    const mode = settings.raidMode === "league" ? "league" : "elite";
    const mineMap = null;
    const modeBar = `<div class="pd-card" style="padding:8px 10px">
    <div class="pd-row">
      <div class="pd-seg" style="width:100%">
        <button class="${mode === "elite" ? "is-active" : ""}" style="flex:1" data-pd-act="raid-mode" data-pd-val="elite">\u7CBE\u82F1 &amp; \u8D85\u56E2</button>
        <button class="${mode === "league" ? "is-active" : ""}" style="flex:1" data-pd-act="raid-mode" data-pd-val="league">\u5730\u533A\u8054\u76DF\u6218</button>
      </div>
    </div>
  </div>`;
    return mode === "league" ? modeBar + renderLeagueSubView(T, state, mineMap) : modeBar + renderEliteSubView(T, state, mineMap);
  }
  function renderEliteSubView(T, state, mineMap) {
    const scan = state.raidScan;
    const busy = !!state.raidRunning;
    const activeFilter = settings.raidFilter || "all";
    let decHtml = renderDailyRaidDrawCard(T);
    const dec = scan?.decision || evaluateDailyShinyRaidDecision(T);
    if (dec) {
      const cls = dec.tone === "good" ? "pd-alert-good" : dec.tone === "warn" ? "pd-alert-warn" : "";
      decHtml += `<div class="pd-alert ${cls}">
      <div class="pd-row">
        <b>\u6BCF\u65E5\u95EA\u5149\u56E2\u6218\uFF1A${escHtml(dec.action)}</b>
        ${dec.name ? `<span class="pd-badge">${escHtml(dec.name)}\u2726</span>` : ""}
      </div>
      <span>${escHtml(dec.reason)}</span>
    </div>`;
    }
    const ctrlHtml = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u672A\u901A\u5173\u7CBE\u82F1 &amp; \u8D85\u56E2\u4E00\u952E\u626B\u63CF</div>
        <div class="pd-muted">${scan ? `\u5DF2\u626B\u63CF ${scan.rows.length} \u5173 \xB7 \u8017\u65F6 ${scan.ms}ms` : "\u81EA\u52A8\u7EB3\u5165\u5408\u6CD5\u597D\u53CB\u501F\u5BA0 \xB7 \u96F6\u8BEF\u5DEE\u5BF9\u62CD\u5185\u6838"}</div>
      </div>
    </div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri" style="flex:1" data-pd-act="raid-scan" ${busy ? "disabled" : ""}>
        <span data-pd-role="raid-prog-txt">${escHtml(busy ? state.raidProgress || "\u6B63\u5728\u9AD8\u901F\u626B\u63CF\u5168\u5173\u5361\u2026" : "\u5F00\u59CB\u4E00\u952E\u6279\u91CF\u626B\u63CF")}</span>
      </button>
      ${busy ? '<button class="pd-btn pd-btn-danger" data-pd-act="raid-stop">\u505C\u6B62</button>' : ""}
    </div>
    ${busy ? `<div class="pd-bar"><i data-pd-role="raid-prog-bar" style="width:${Math.round((state.raidPct || 0) * 100)}%"></i></div>` : ""}
    ${state.raidToast ? `<div class="pd-alert ${toastAlertCls(state.raidToast)}">${escHtml(state.raidToast)}</div>` : ""}
  </div>`;
    if (!scan || !scan.rows.length) {
      return decHtml + ctrlHtml + '<div class="pd-empty">\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\uFF0C\u81EA\u52A8\u4E3A\u5168\u90E8\u672A\u901A\u5173\u7CBE\u82F1\u4E0E\u8D85\u56E2\u5339\u914D\u6700\u4F73 6 \u5BA0\u9635\u5BB9\uFF08\u542B\u597D\u53CB\u501F\u7528\uFF09</div>';
    }
    const pillsHtml = `<div class="pd-scroll-row" role="tablist" data-pd-role="raid-pills">
    ${RAID_FILTERS.map((f) => {
      const cnt = scan.rows.filter((r) => matchesStrictBucket(r, f.key)).length;
      const isOn = activeFilter === f.key;
      const muted = cnt === 0 && !isOn ? "is-muted" : "";
      return `<button class="pd-chip ${isOn ? "is-active" : ""} ${muted}" data-pd-act="raid-filter" data-pd-val="${f.key}">${escHtml(f.label)} <span class="pd-num">(${cnt})</span></button>`;
    }).join("")}
  </div>`;
    return decHtml + ctrlHtml + pillsHtml + `<div data-pd-role="raid-list">${renderEliteRowsHtml(scan.rows, activeFilter, state, mineMap, T)}</div>`;
  }
  function renderEliteRowsHtml(rows, activeFilter, state, mineMap, T = null) {
    const visible = rows.filter((r) => matchesStrictBucket(r, activeFilter));
    if (!visible.length) return '<div class="pd-empty">\u5F53\u524D\u5206\u5C42\u7B5B\u9009\u4E0B\u6682\u65E0\u5339\u914D\u5173\u5361</div>';
    return visible.map((r) => {
      const rateCls = r.winRate >= 0.85 ? "pd-t-good" : r.winRate >= 0.55 ? "pd-t-warn" : "pd-t-danger";
      const priCls = r.pri >= 6 ? "pd-badge-warn" : r.pri >= 4 ? "pd-badge-accent" : r.pri >= 3 ? "pd-badge-good" : "";
      const chainHtml = r.chain && r.chain.length ? `<div class="pd-row-wrap pd-muted">
          <span>\u8FDE\u63A8\u5B9E\u6D4B\uFF1A</span>
          ${r.chain.map((c, idx) => `<span class="pd-num"><span class="pd-badge ${c.winRate >= 0.8 ? "pd-badge-good" : ""}">${c.tier === 6 ? "\u2726\u5F02\u8272" : "\u7CBE" + c.tier} ${fmtPct(c.winRate)}</span>${idx < r.chain.length - 1 ? " \u2192" : ""}</span>`).join("")}
        </div>` : "";
      const bossIc = monSpriteImg(T, r.foeId || r.zoneId, r.tier === 6, "pd-boss-sp", r.name);
      const teamStrip = `<div class="pd-mini-roster is-6">${r.team.map((m) => `<div class="pd-mini-mon ${m.lent ? "is-lend" : ""}" title="${escHtml(m.name)}${m.shiny ? "\u2726" : ""} R${m.rank}${m.lent ? "\xB7\u501F(" + escHtml(m.friendName || "\u597D\u53CB") + ")" : ""}${mineTagHtml(mineMap, m.uid)}">
      ${monSpriteImg(T, m.id, !!m.shiny, "pd-mini-sp", m.name)}
      <span class="pd-mini-rk pd-num">R${m.rank}${m.lent ? "\u501F" : ""}</span>
    </div>`).join("")}</div>`;
      const launched = state.raidLastLaunched === `${r.zoneId}:${r.tier}`;
      return `<div class="pd-card pd-raid-card">
      <div class="pd-row">
        <div class="pd-raid-boss">
          ${bossIc}
          <div>
            <div class="pd-row-wrap">
              <b>${escHtml(r.name)}</b>
              <span class="pd-badge ${priCls}">${escHtml(tierLabel(r.tier))}</span>
              <span class="pd-badge">${escHtml(r.priTag)}</span>
            </div>
            <div class="pd-muted pd-num">${r.wins}/${r.attempts} \u80DC \xB7 \u5747 ${r.avgSteps} \u6B65</div>
          </div>
        </div>
        <div class="pd-row" style="flex-shrink:0">
          <span class="${rateCls} pd-num pd-raid-rate">${fmtPct(r.winRate)}</span>
          <button class="pd-btn pd-btn-sm pd-btn-pri" data-pd-act="raid-go" data-pd-zone="${r.zoneId}" data-pd-tier="${r.tier}">\u5207\u53BB\u6253 \u2197</button>
        </div>
      </div>
      ${teamStrip}
      ${chainHtml}
      ${launched ? `<div class="pd-alert pd-alert-good">\u2713 ${escHtml(tierLabel(r.tier))} \u5DF2\u81EA\u52A8\u4E0A\u9635\u5F00\u6253\uFF0C\u5E76\u9759\u9ED8\u5237\u65B0\u597D\u53CB\u6C60\uFF01</div>` : ""}
    </div>`;
    }).join("");
  }
  function renderLeagueSubView(T, state, mineMap) {
    const scan = state.leagueScan;
    const busy = !!state.leagueRunning;
    const activeFilter = settings.leagueFilter || "all";
    const ctrlHtml = `<div class="pd-card">
    <div class="pd-card-title">\u5730\u533A\u8054\u76DF\u6218\u72EC\u7ACB\u626B\u63CF\uFF086 \u5927\u5730\u533A 5 \u573A\u8FDE\u6218\uFF09</div>
    <div class="pd-muted">${scan ? `\u5DF2\u626B\u63CF ${scan.rows.length} \u4E2A\u672A\u6EE1\u901A\u5730\u533A \xB7 \u8017\u65F6 ${scan.ms}ms` : "\u81EA\u52A8\u6309\u672C\u5730\u533A\u56FE\u9274\u9650\u5236 + \u5408\u6CD5\u597D\u53CB\u501F\u5BA0\u63A8\u6F14\u56DB\u5929\u738B\u4E0E\u51A0\u519B\u8FDE\u6218"}</div>
    <button class="pd-btn pd-btn-pri pd-btn-block" data-pd-act="league-scan" ${busy ? "disabled" : ""}>
      <span data-pd-role="league-prog-txt">${escHtml(busy ? state.leagueProgress || "\u6B63\u5728\u626B\u63CF\u5404\u5730\u533A\u8054\u76DF\u6218\u2026" : "\u626B\u63CF\u53EF\u6253\u901A\u7684\u5730\u533A\u8054\u76DF\u6218")}</span>
    </button>
    ${state.leagueToast ? `<div class="pd-alert ${toastAlertCls(state.leagueToast)}">${escHtml(state.leagueToast)}</div>` : ""}
  </div>`;
    if (!scan) {
      return ctrlHtml + '<div class="pd-empty">\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\uFF0C\u81EA\u52A8\u68C0\u6D4B\u5F53\u524D\u5DF2\u80FD\u6253\u901A\u7684\u5730\u533A\u8054\u76DF\u9636\u4F4D\u5E76\u652F\u6301\u4E00\u952E\u5207\u53BB\u6253</div>';
    }
    if (!scan.rows.length) {
      return ctrlHtml + '<div class="pd-empty">\u5168\u90E8\u5DF2\u89E3\u9501\u5730\u533A\u8054\u76DF\u5747\u5DF2\u6EE1\u901A\uFF0C\u6216\u6682\u65E0\u5F00\u653E\u7684\u7CBE\u82F1\u8054\u76DF\u9636\u4F4D</div>';
    }
    const pillsHtml = `<div class="pd-scroll-row" role="tablist">
    ${LEAGUE_FILTERS.map((f) => {
      const cnt = scan.rows.filter((r) => matchesStrictBucket(r, f.key)).length;
      const isOn = activeFilter === f.key;
      return `<button class="pd-chip ${isOn ? "is-active" : ""} ${cnt === 0 && !isOn ? "is-muted" : ""}" data-pd-act="league-filter" data-pd-val="${f.key}">${escHtml(f.label)} <span class="pd-num">(${cnt})</span></button>`;
    }).join("")}
  </div>`;
    const visible = scan.rows.filter((r) => matchesStrictBucket(r, activeFilter));
    const cardsHtml = visible.length ? visible.map((r) => {
      const rateCls = r.winRate >= 0.85 ? "pd-t-good" : r.winRate >= 0.55 ? "pd-t-warn" : "pd-t-danger";
      const priCls = r.winRate >= 0.85 ? "pd-badge-good" : r.winRate >= 0.55 ? "pd-badge-warn" : "";
      const aces = Array.isArray(r.aceIds) ? r.aceIds : [];
      const acesHtml = aces.length ? `<div class="pd-lg-aces">
          ${aces.map((a, idx) => {
        const nm = monName(T, a.id);
        const isChamp = a.champion || idx === aces.length - 1;
        return `<div class="pd-lg-ace ${isChamp ? "is-champ" : ""}" title="${isChamp ? "\u51A0\u519B\u738B\u724C" : "\u56DB\u5929\u738B\u738B\u724C"} \xB7 ${escHtml(nm)}">
              ${monSpriteImg(T, a.id, false, "pd-lg-ace-sp", nm)}
              <span class="pd-lg-ace-tag">${isChamp ? "\u2605\u51A0\u519B" : escHtml(nm)}</span>
            </div>`;
      }).join("")}
        </div>` : "";
      const teamMini = `<div class="pd-mini-roster is-6">${r.team.map((m) => `<div class="pd-mini-mon ${m.lent ? "is-lend" : ""}" title="${escHtml(m.name)}${m.shiny ? "\u2726" : ""} R${m.rank}${m.lent ? "\xB7\u501F(" + escHtml(m.friendName || "\u597D\u53CB") + ")" : ""}${mineTagHtml(mineMap, m.uid)}">
      ${monSpriteImg(T, m.id, !!m.shiny, "pd-mini-sp", m.name)}
      <span class="pd-mini-rk pd-num">R${m.rank}${m.lent ? "\u501F" : ""}</span>
    </div>`).join("")}</div>`;
      const chainHtml = r.chain && r.chain.length ? `<div class="pd-row-wrap pd-muted"><span>\u540E\u7EED\u8FDE\u63A8\uFF1A</span>${r.chain.map((c, idx) => `<span class="pd-num"><span class="pd-badge ${c.winRate >= 0.8 ? "pd-badge-good" : ""}">\u7CBE${c.tier} ${fmtPct(c.winRate)}</span>${idx < r.chain.length - 1 ? " \u2192" : ""}</span>`).join("")}</div>` : "";
      const launched = state.leagueLastLaunched === `${r.reg}:${r.tier}`;
      return `<div class="pd-card pd-lg-card pd-lg-${escHtml(r.reg)} ${r.winRate >= 0.5 ? "pd-card-good" : ""}">
      <div class="pd-row">
        <div class="pd-row-wrap">
          <span class="pd-badge ${priCls}">${escHtml(r.priTag)}</span>
          <b>${escHtml(r.name)} \xB7 <span class="pd-t-accent">\u7CBE\u82F1 ${r.tier}</span></b>
        </div>
        <div class="pd-row" style="flex-shrink:0">
          <span class="${rateCls} pd-num pd-raid-rate">${fmtPct(r.winRate)}</span>
          <button class="pd-btn pd-btn-sm pd-btn-pri" data-pd-act="league-go" data-pd-reg="${escHtml(r.reg)}" data-pd-tier="${r.tier}">\u5207\u53BB\u6253 \u2197</button>
        </div>
      </div>
      <div class="pd-row pd-muted pd-num">
        <span>\u56DB\u5929\u738B\u4E0E\u51A0\u519B\u7CBE\u82F1\u4EE3\u8868</span>
        <span>\u5DF2\u901A ${r.best}/5 \xB7 ${r.wins}/${r.attempts} \u80DC</span>
      </div>
      ${acesHtml}
      ${chainHtml}
      <details class="pd-details">
        <summary><span class="pd-muted">\u67E5\u770B\u672C\u573A\u51FA\u6218 6 \u5BA0\u9635\u5BB9</span><span class="pd-muted">\u5C55\u5F00 \u25BE</span></summary>
        <div class="pd-details-body">${teamMini}</div>
      </details>
      ${launched ? `<div class="pd-alert pd-alert-good">\u2713 \u5DF2\u81EA\u52A8\u914D\u961F\u5207\u53BB\u6253 ${escHtml(r.name)} \u7CBE\u82F1 ${r.tier}\uFF01</div>` : ""}
    </div>`;
    }).join("") : '<div class="pd-empty">\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u5339\u914D\u5730\u533A\u8054\u76DF</div>';
    return ctrlHtml + pillsHtml + cardsHtml;
  }
  function renderTowerView(T, state) {
    const TW = T.Tower;
    const rawBest = typeof TW?.best === "function" ? TW.best() : T.Game?.S?.tower?.best;
    const best = Number(rawBest && typeof rawBest === "object" ? rawBest.floor : rawBest) || 0;
    const runs = settings.towerRuns || 1;
    const busy = !!state.towerRunning;
    const res = state.towerRes;
    const pct = Math.round((state.towerPct || 0) * 100);
    const ctrlHtml = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u5BF9\u6218\u5854\u7CBE\u786E\u8BD5\u8DD1</div>
        <div class="pd-muted">\u672C\u5468/\u5386\u53F2\u6700\u9AD8 <b class="pd-num pd-t-accent">${best} \u5C42</b> \xB7 \u5206\u7247\u6D41\u7545\u6A21\u62DF\u4E0D\u5361\u754C\u9762</div>
      </div>
      <div class="pd-seg">
        <button class="${runs === 1 ? "is-active" : ""}" data-pd-act="tower-runs" data-pd-val="1">1 \u5C40</button>
        <button class="${runs === 3 ? "is-active" : ""}" data-pd-act="tower-runs" data-pd-val="3">3 \u5C40</button>
      </div>
    </div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri" style="flex:1" data-pd-act="tower-run" ${busy ? "disabled" : ""}>
        <span data-pd-role="tower-prog-txt">${escHtml(busy ? state.towerProgress || "\u6B63\u5728\u7CBE\u786E\u8BD5\u8DD1\u2026" : `\u5F00\u59CB\u7CBE\u786E\u8BD5\u8DD1\uFF08${runs} \u5C40\uFF09`)}</span>
      </button>
      ${busy ? '<button class="pd-btn pd-btn-danger" data-pd-act="tower-stop">\u505C\u6B62</button>' : ""}
    </div>
    ${busy ? `<div class="pd-bar"><i data-pd-role="tower-prog-bar" style="width:${pct}%"></i></div>` : ""}
  </div>`;
    if (!res) return ctrlHtml;
    if (res.error) return ctrlHtml + `<div class="pd-alert pd-alert-danger">${escHtml(res.error)}</div>`;
    const samplesHtml = (res.samples || []).map((s) => `<div class="pd-muted-row">
    <span>\u7B2C ${s.run} \u5C40 \xB7 <b class="pd-t-accent pd-num">${s.floors} \u5C42</b> <span class="pd-muted pd-num">(${s.steps} \u6B65)</span></span>
    <span class="pd-muted">${s.lostTo ? `\u6B62\u6B65\u4E8E ${escHtml(s.lostTo.name)} Lv.${s.lostTo.lv}` : "\u987A\u5229\u5B8C\u6210"}</span>
  </div>`).join("");
    return ctrlHtml + `<div class="pd-card pd-card-accent">
    <div class="pd-kpi-grid">
      <div class="pd-kpi"><span class="pd-kpi-label">\u8BD5\u8DD1\u5747\u5C42</span><span class="pd-kpi-val pd-t-accent">${res.avgFloor} \u5C42</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u6700\u9AD8\u51B2\u5C42</span><span class="pd-kpi-val pd-t-good">${res.bestFloor} \u5C42</span></div>
    </div>
    ${samplesHtml}
    <div class="pd-muted pd-num">\u8BD5\u8DD1\u8017\u65F6 ${res.ms}ms</div>
  </div>`;
  }
  function renderCandyView(T, state) {
    const CR = T.CandyRun;
    const best = typeof CR?.best === "function" ? Number(CR.best()) || 0 : 0;
    const perDay = typeof CR?.perDay === "function" ? Number(CR.perDay()) : 1;
    const runsToday = typeof CR?.runsToday === "function" ? Number(CR.runsToday()) : 0;
    const leftRuns = Math.max(0, perDay - runsToday);
    const todayObj = resolveCandyToday(T);
    const todayType = todayObj?.type || null;
    const busy = !!state.candyRunning;
    const res = state.candyRes;
    const ctrl = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u7CD6\u679C\u5DE5\u5382\u6700\u4F18\u914D\u961F\u4E0E\u51B2\u5C42\u9884\u6D4B</div>
        <div class="pd-muted">\u4ECA\u65E5\u5C5E\u6027\uFF1A${todayType ? `<b class="pd-t-accent">${escHtml(typeName(todayType))}</b>` : '<b class="pd-t-warn">\u6B63\u5728\u540C\u6B65\u4ECA\u65E5\u5C5E\u6027\u2026</b>'} \xB7 \u5386\u53F2\u6700\u9AD8 <b class="pd-num">${best}F</b>\uFF086 \u5BA0\u4E0D\u9650\u4F20\u8BF4 \xB7 \u7981\u501F\u5BA0\uFF09</div>
      </div>
      <span class="pd-badge ${leftRuns > 0 ? "pd-badge-warn" : "pd-badge-good"} pd-num">${leftRuns > 0 ? `\u4ECA\u65E5\u4F59 ${leftRuns}/${perDay}` : "\u4ECA\u65E5\u5DF2\u5B8C\u6210"}</span>
    </div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri" style="flex:1" data-pd-act="candy-run" ${busy ? "disabled" : ""}>
        <span data-pd-role="candy-prog-txt">${escHtml(busy ? state.candyProgress || "\u6B63\u5728\u6A21\u62DF\u6BCF\u65E5\u51B2\u5C42\u2026" : "\u8BA1\u7B97\u6700\u4F18 6 \u5BA0\u914D\u961F\u4E0E\u5C42\u6570\u9884\u6D4B")}</span>
      </button>
      <button class="pd-btn" data-pd-act="go-tab" data-pd-group="growth" data-pd-tab="ban">\u7981\u62DB \u2197</button>
    </div>
    ${res && !res.error && res.team?.length ? '<button class="pd-btn pd-btn-accent pd-btn-block" data-pd-act="candy-apply" title="\u5199\u5165\u63A8\u8350 6 \u5BA0\u5E76\u5207\u81F3\u7CD6\u679C\u5DE5\u5382\uFF0C\u4E0D\u81EA\u52A8\u5F00\u6253">\u4E00\u952E\u4E0A\u9635 \u2197</button>' : ""}
    ${state.candyToast ? `<div class="pd-alert ${toastAlertCls(state.candyToast)}">${escHtml(state.candyToast)}</div>` : ""}
  </div>`;
    if (!res) return ctrl + '<div class="pd-empty">\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\uFF0C\u6309\u4ECA\u65E5\u5C5E\u6027\u65E5\u96F6\u8BEF\u5DEE\u6A21\u62DF\u6700\u4F18 6 \u5BA0\u914D\u961F\u4E0E\u9884\u8BA1\u53EF\u8FBE\u5C42\u6570</div>';
    if (res.error) return ctrl + `<div class="pd-alert pd-alert-danger">${escHtml(res.error)}</div>`;
    const rows = `<div class="pd-team-grid">${(res.team || []).map((m) => `<div class="pd-team-card ${m.shiny ? "is-shiny" : ""}">
    <div class="pd-team-top">
      <span class="pd-team-idx pd-num">#${m.slot}</span>
      ${m.shiny ? '<span class="pd-team-star">\u2726</span>' : ""}
      <span class="pd-team-rk pd-num">R${m.rank}</span>
    </div>
    <div class="pd-team-sprite">${monSpriteImg(T, m.id, !!m.shiny, "pd-team-sp", m.name)}</div>
    <div class="pd-team-name">${escHtml(m.name)}</div>
    <div class="pd-team-lv pd-num">Lv.${m.level}${m.level >= 100 ? " <b>MAX</b>" : ""}</div>
  </div>`).join("")}</div>`;
    return ctrl + `<div class="pd-card pd-card-accent">
    ${res.typeUnknown ? '<div class="pd-alert pd-alert-warn">\u26A0 \u5C1A\u672A\u83B7\u53D6\u5230\u4ECA\u65E5\u4E91\u7AEF\u7CD6\u679C\u5C5E\u6027\uFF0C\u5F53\u524D\u6682\u6309\u4E00\u822C\u7CFB\u63A8\u6F14\uFF1B\u8BF7\u70B9\u8FDB\u6E38\u620F\u5185\u300C\u6D3B\u52A8 \u2192 \u7CD6\u679C\u5DE5\u5382\u300D\u540C\u6B65\u540E\u518D\u91CD\u7B97</div>' : ""}
    <div class="pd-kpi-grid pd-kpi-grid-3">
      <div class="pd-kpi"><span class="pd-kpi-label">\u9884\u6D4B\u51B2\u5C42</span><span class="pd-kpi-val pd-t-accent">${res.predFloor}F</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u9886\u7CD6\u7AD9\u6B21</span><span class="pd-kpi-val pd-t-good">${res.candyStops} \u6B21</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u795E\u5947\u7CD6\u679C</span><span class="pd-kpi-val pd-t-warn">\xD7${res.rareCandies}</span></div>
    </div>
    ${rows}
    <div class="pd-row">
      <span class="pd-muted pd-num">\u8017\u65F6 ${res.ms}ms\uFF08\u6BCF 5 \u5C42\u8425\u5730\u56DE\u8840\uFF09</span>
    </div>
  </div>`;
  }
  function renderBlocView(T, state = {}) {
    const BB = T.BlocBoss;
    const perDay = typeof BB?.perDay === "function" ? Number(BB.perDay()) : 2;
    const runsToday = typeof BB?.runsToday === "function" ? Number(BB.runsToday()) : 0;
    const leftRuns = Math.max(0, perDay - runsToday);
    const blocToday = resolveBlocToday(T);
    const blocTodayName = blocToday?.boss ? monName(T, blocToday.boss) : "";
    const busy = !!state.blocRunning;
    const res = state.blocRes;
    const ctrl = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u65B9\u5757\u9996\u9886 10 \u5BA0\u6700\u4F18\u6392\u9635\u4E0E\u9636\u4F4D\u9884\u6D4B</div>
        <div class="pd-muted">${blocTodayName ? `\u4ECA\u65E5\u9996\u9886\uFF1A<b class="pd-t-accent">${escHtml(blocTodayName)}</b> \xB7 ` : ""}\u76F4\u8C03\u5B98\u670D\u96F6\u8BEF\u5DEE\u6A21\u62DF\u5F15\u64CE \xB7 \u4E0D\u9650\u4F20\u8BF4 \xB7 \u7981\u501F\u5BA0 \xB7 10 \u69FD\u5148\u624B\u9012\u8FDB\u6392\u9635</div>
      </div>
      <span class="pd-badge ${leftRuns > 0 ? "pd-badge-warn" : "pd-badge-good"} pd-num">${leftRuns > 0 ? `\u4ECA\u65E5\u4F59 ${leftRuns}/${perDay}` : `\u4ECA\u65E5\u5DF2\u5B8C\u6210 (${runsToday}/${perDay})`}</span>
    </div>
    <button class="pd-btn pd-btn-pri pd-btn-block" data-pd-act="bloc-run" ${busy ? "disabled" : ""}>
      <span data-pd-role="bloc-prog-txt">${escHtml(busy ? state.blocProgress || "\u6B63\u5728 10 \u5BA0\u5BFB\u4F18\u6392\u9635\u2026" : "\u8BA1\u7B97\u6700\u4F18 10 \u5BA0\u6392\u9635\u4E0E\u5B9E\u6218\u9884\u6D4B")}</span>
    </button>
    ${res && !res.error && res.team?.length ? '<button class="pd-btn pd-btn-accent pd-btn-block" data-pd-act="bloc-apply" title="\u5199\u5165\u63A8\u8350 10 \u5BA0\u5E76\u5207\u81F3\u65B9\u5757\u9996\u9886\uFF0C\u4E0D\u81EA\u52A8\u5F00\u6253">\u4E00\u952E\u4E0A\u9635 \u2197</button>' : ""}
    ${state.blocToast ? `<div class="pd-alert ${toastAlertCls(state.blocToast)}">${escHtml(state.blocToast)}</div>` : ""}
  </div>`;
    if (!res) return ctrl + '<div class="pd-empty">\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\uFF0C\u81EA\u52A8\u4E3A\u4ECA\u65E5\u65B9\u5757\u9996\u9886\u5BFB\u4F18 10 \u5BA0\u987A\u4F4D\u5E76\u9884\u6D4B\u901A\u5173\u9636\u4F4D\u4E0E\u65B9\u5757\u7CD6\u6536\u76CA</div>';
    if (res.error) return ctrl + `<div class="pd-alert pd-alert-danger">${escHtml(res.error)}</div>`;
    const rows = `<div class="pd-bloc-queue">${(res.team || []).map((m) => `<div class="pd-bloc-row ${m.slot <= 3 ? "is-burst" : ""}">
    <span class="pd-bloc-idx pd-num">#${m.slot}</span>
    ${monSpriteImg(T, m.id, !!m.shiny, "pd-mon-ic", m.name)}
    <span class="pd-bloc-name"><b>${escHtml(m.name)}</b>${m.shiny ? "\u2726" : ""} <span class="pd-muted pd-num">Lv.${m.level}\xB7R${m.rank}</span></span>
    <span class="pd-badge ${m.slot <= 3 ? "pd-badge-danger" : "pd-badge-accent"} pd-num pd-bloc-sec">\u9996\u62DB ${m.spSec}s</span>
  </div>`).join("")}</div>`;
    return ctrl + `<div class="pd-card pd-card-accent">
    <div class="pd-row">
      <b>\u76EE\u6807\uFF1A${escHtml(res.bossName)}${res.isMulti ? "\uFF08\u5F69\u8679\u591A\u53E3\u5473\uFF09" : ""}</b>
      <span class="pd-muted pd-num">${res.ms}ms</span>
    </div>
    <div class="pd-kpi-grid pd-kpi-grid-3">
      <div class="pd-kpi"><span class="pd-kpi-label">\u9884\u6D4B\u901A\u5173\u9636\u4F4D</span><span class="pd-kpi-val pd-t-accent">${escHtml(res.stepLabel)}</span><span class="pd-kpi-sub">\u6B8B\u8840 ${res.remainPct}%</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u9884\u4F30\u603B\u4F24\u5BB3</span><span class="pd-kpi-val pd-t-good">${escHtml(fmtNum(res.dmg))}</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u9884\u8BA1\u65B9\u5757\u7CD6</span><span class="pd-kpi-val pd-t-warn">${res.got}${res.rb ? ` + \u5F69${res.rb}` : ""}</span></div>
    </div>
    ${rows}
    <div class="pd-row">
      <span class="pd-muted pd-num">\u5DF2\u5BF9\u6BD4 ${res.tested} \u5957 10 \u5BA0\u6392\u9635</span>
    </div>
  </div>`;
  }

  // src/features/growth/views.js
  function renderCultView(T, state) {
    const busy = !!state.cultRunning;
    const plan = state.cultPlan;
    const allowFuse = state.cultAllowFuse !== false;
    const includeLow = state.cultIncludeLow !== false;
    const inv = plan?.inventory || { byTier: [0, 0, 0, 0, 0], fusePairs: 0, shards: 0 };
    const tierBar = [4, 3, 2, 1, 0].map((ti) => `<span class="pd-badge pd-tier-${ti} pd-num">${GEODE_ZH[ti]}:${inv.byTier[ti] || 0}</span>`).join("");
    const topHtml = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <div class="pd-card-title">\u6676\u77F3\u57F9\u517B \xB7 \u4E09\u8F68\u9053\u6838\u5FC3\u96C6\u4E2D\u51B2 R5</div>
        <div class="pd-muted">${plan?.targetBossName ? `\u8054\u52A8\u5907\u6218\uFF1A${escHtml(plan.targetBossName)}\uFF08${escHtml(plan.targetBossStatus || "")}\uFF09` : "T0/T0.5 \u786C\u6838\u4E3B\u529B\u4F18\u5148 \xB7 \u8FB9\u7F18 T1 \u9760\u540E\u4E0D\u9501\u77F3 \xB7 \u5254\u9664\u51D1\u6570\u5BA0"}</div>
      </div>
      <span class="pd-muted pd-num">\u788E\u7247 ${inv.shards || 0}</span>
    </div>
    <div class="pd-row-wrap">${tierBar}</div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri" data-pd-act="cult-fuse" ${isIsolatedMode() || !inv.fusePairs ? "disabled" : ""}>3 \u5408 1 \u5408\u6210 (${inv.fusePairs || 0})</button>
      <button class="pd-btn" data-pd-act="cult-run" ${busy ? "disabled" : ""}>${busy ? "\u590D\u6838\u6D4B\u7B97\u4E2D\u2026" : "\u4E09\u8F68\u9053\u5B9E\u6218\u590D\u6838"}</button>
    </div>
    <div class="pd-row-wrap pd-muted">
      <label><input type="checkbox" data-pd-act="cult-opt-fuse" ${allowFuse ? "checked" : ""}> \u8BA1\u5165\u666E\u901A/\u5C11\u89C1 3 \u5408 1</label>
      <label><input type="checkbox" data-pd-act="cult-opt-low" ${includeLow ? "checked" : ""}> \u5305\u542B\u672A\u6EE1 100 \u7EA7\u6838\u5FC3\u80DA\u5B50</label>
    </div>
  </div>`;
    if (!plan) {
      return topHtml + '<div class="pd-empty">\u70B9\u51FB\u300C\u4E09\u8F68\u9053\u5B9E\u6218\u590D\u6838\u300D\uFF0C\u81EA\u52A8\u6309 T0/T0.5 \u786C\u6838\u4E3B\u529B + \u96C6\u4E2D\u51B2 R5 + \u771F\u5B9E\u8D85\u56E2/\u77FF\u533A\u6536\u76CA\u7B97\u51FA\u6700\u4F18\u5347\u9636\u8DEF\u7EBF</div>';
    }
    if (plan.error) return topHtml + `<div class="pd-alert pd-alert-danger">${escHtml(plan.error)}</div>`;
    let reserveHtml = "";
    if (plan.reserves && plan.reserves.length) {
      const rRows = plan.reserves.map((r) => `<div class="pd-row">
      <div>
        <b>${escHtml(r.name)}${r.shiny ? " \u2726" : ""}</b>
        <span class="pd-badge pd-badge-warn">${escHtml(r.tierRank)}</span>
        <span class="pd-badge pd-num">R${r.cost.rk}\u2192R${r.cost.nextRk}</span>
        <div class="pd-muted">\u73B0\u6709 ${r.avail.total}/${r.cost.need} \xB7 <b class="pd-t-warn">\u8FD8\u5DEE ${escHtml(r.needLabel)}</b></div>
      </div>
      <span class="pd-badge pd-badge-warn">\u6838\u5FC3\u9501\u7559</span>
    </div>`).join("");
      reserveHtml = `<div class="pd-card pd-card-warn">
      <div class="pd-card-title">\u9AD8\u4F18\u6838\u5FC3\u7559\u77F3\u9501\uFF08\u4EC5 T0/T0.5 \u89E6\u53D1\uFF0C\u9632\u82B1\u9519\u7ED9\u8FB9\u7F18\u5BA0\uFF09</div>
      ${rRows}
    </div>`;
    }
    const top2Picks = (plan.picks || []).slice(0, 2);
    const restPicks = (plan.picks || []).slice(2);
    const picksHtml = top2Picks.length ? `<div class="pd-card">
        <div class="pd-row">
          <span class="pd-card-title">\u63A8\u8350\u7ACB\u5373\u5347\u9636 \xB7 Top ${top2Picks.length} \u7CBE\u9009</span>
          <span class="pd-badge pd-badge-accent">CRN \u5B9E\u6D4B</span>
        </div>
        <div class="pd-top2-grid">
          ${top2Picks.map((p) => {
      const tierCls = p.tierRank === "T0" ? "pd-tier-4" : p.tierRank === "T0.5" ? "pd-badge-accent" : "";
      return `<div class="pd-pick-card ${p.tierRank === "T0" ? "is-t0" : ""}">
              <div class="pd-row">
                <span class="pd-badge ${tierCls}">${escHtml(p.tierRank)}</span>
                <span class="pd-t-good pd-num"><b>R${p.cost.rk}\u2192R${p.cost.nextRk}</b></span>
              </div>
              <div class="pd-pick-art">${monSpriteImg(T, p.id, !!p.shiny, "pd-pick-sp", p.name)}</div>
              <div class="pd-pick-name"><b>${escHtml(p.name)}${p.shiny ? "\u2726" : ""}</b></div>
              <div class="pd-pick-sub">${escHtml(p.costLabel)}</div>
              <div class="pd-pick-reason">${escHtml(p.reasons.slice(0, 2).join(" \xB7 "))}</div>
              <button class="pd-btn pd-btn-sm pd-btn-pri pd-btn-block" data-pd-act="open-mon-card" data-pd-uid="${escHtml(p.uid)}">\u53BB\u5347\u9636 \u2197</button>
            </div>`;
    }).join("")}
        </div>
      </div>` + (restPicks.length ? `<div class="pd-card">
        <div class="pd-card-title">\u5176\u4F59\u5347\u9636\u5907\u9009</div>
        ${restPicks.map((p) => `<div class="pd-muted-row">
          <div class="pd-inline-mon">
            ${monSpriteImg(T, p.id, !!p.shiny, "pd-mon-ic", p.name)}
            <div>
              <b>${escHtml(p.name)}${p.shiny ? "\u2726" : ""}</b> <span class="pd-t-accent pd-num">R${p.cost.rk}\u2192R${p.cost.nextRk}</span>
              <div class="pd-muted" style="font-size:11px">${escHtml(p.costLabel)} \xB7 ${escHtml(p.reasons[0] || "")}</div>
            </div>
          </div>
          <button class="pd-btn pd-btn-sm" data-pd-act="open-mon-card" data-pd-uid="${escHtml(p.uid)}">\u5347\u9636 \u2197</button>
        </div>`).join("")}
      </div>` : "") : '<div class="pd-empty">\u5F53\u524D\u5B58\u91CF\u6676\u77F3\u6682\u4E0D\u8DB3\u4EE5\u6267\u884C\u6838\u5FC3\u5347\u9636\uFF0C\u8BF7\u5148\u6512\u77F3\u6216 3 \u5408 1 \u5408\u6210</div>';
    return topHtml + reserveHtml + picksHtml;
  }
  function renderMegaPrepView(T, state) {
    const LZ = T.LegendZones;
    const megaZones = LZ?.MEGA_ZONES || [];
    const autoTarget = resolveDefaultMegaPrepTarget(T);
    const selectedId = Number(state.megaPrepZoneId) || autoTarget.zoneId;
    const selectedTier = Number(state.megaPrepTier) || 6;
    const includeLend = settings.mpIncludeLend !== false;
    const busy = !!state.megaPrepRunning;
    const res = state.megaPrepRes;
    const optsHtml = megaZones.map((z) => {
      const isAuto = Number(z.id) === autoTarget.zoneId;
      return `<option value="${z.id}" ${Number(z.id) === selectedId ? "selected" : ""}>${escHtml(monName(T, z.id))}${isAuto ? `\uFF08${autoTarget.statusLabel}\uFF09` : ""}</option>`;
    }).join("");
    const ctrlHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u8D85\u56E2\u5907\u6218\u63A8\u6F14\uFF08\u81EA\u52A8\u9501\u5B9A\u5F53\u671F/\u4E0B\u5468\uFF09</span>
      <span class="pd-badge pd-badge-accent">${escHtml(autoTarget.statusLabel)}</span>
    </div>
    <div class="pd-row">
      <select class="pd-select" data-pd-act="mp-zone">${optsHtml}</select>
      <div class="pd-seg">
        <button class="${selectedTier === 6 ? "is-active" : ""}" data-pd-act="mp-tier" data-pd-val="6">\u2726 \u5F02\u8272</button>
        <button class="${selectedTier === 5 ? "is-active" : ""}" data-pd-act="mp-tier" data-pd-val="5">\u7CBE\u82F1 5</button>
        <button class="${selectedTier === 7 ? "is-active" : ""}" data-pd-act="mp-tier" data-pd-val="7">\u6355\u83B7\u6218</button>
      </div>
    </div>
    <div class="pd-row pd-muted">
      <label><input type="checkbox" data-pd-act="mp-opt-lend" ${includeLend ? "checked" : ""}> \u8BA1\u5165 1 \u53EA\u597D\u53CB\u52A9\u6218\uFF080 \u57F9\u517B\u6210\u672C\uFF09</label>
      <span>\u542B\u7CD6\u679C / \u4E3B\u653B\u65B9\u5757\u7CD6 / \u6676\u77F3\u63A8\u6F14</span>
    </div>
    <button class="pd-btn pd-btn-pri pd-btn-block" data-pd-act="mp-run" ${busy ? "disabled" : ""}>
      ${escHtml(busy ? state.megaPrepProgress || "\u6B63\u5728\u5B9E\u666F\u63A8\u6F14 100 \u573A\u2026" : "\u5F00\u59CB\u8D85\u56E2\u5907\u6218\u63A8\u6F14\uFF08100 \u573A\u7EC8\u6D4B\uFF09")}
    </button>
  </div>`;
    if (!res) return ctrlHtml;
    if (res.error) return ctrlHtml + `<div class="pd-alert pd-alert-danger">${escHtml(res.error)}</div>`;
    const wxHtml = res.weatherZh ? `<div class="pd-muted">\u573A\u5730\u5929\u6C14\u500D\u7387\uFF1A<b>${escHtml(res.weatherZh)}</b></div>` : "";
    let summaryHtml = "";
    if (res.alreadySafe) {
      summaryHtml = `<div class="pd-card pd-card-good">
      <div class="pd-row">
        <b>\u2713 ${escHtml(res.name)} \xB7 \u73B0\u72B6\u5DF2\u7A33\u8FC7 ${fmtPct(res.current.winRate)}\uFF08\u7EA6 ${Math.round(res.current.avgSteps)} \u6B65\uFF09</b>
        <span class="pd-num">${res.ms}ms</span>
      </div>
      <div>\u65E0\u9700\u989D\u5916\u7838\u7CD6\u6216\u6676\u77F3\uFF0C\u76F4\u63A5\u4E0A\u9635\u5373\u53EF\u7A33\u5B9A\u62FF\u4E0B\u3002</div>
      ${wxHtml}
    </div>`;
    } else {
      const clsOf = (r) => r >= 0.85 ? "pd-t-good" : r >= 0.5 ? "pd-t-warn" : "pd-t-danger";
      const tasteTip = res.tastePlan && res.tastePlan.length ? `<div class="pd-muted">\u4E3B C \u65B9\u5757\u7CD6\u65B9\u6848\uFF1A${res.tastePlan.map((t) => `<b>${escHtml(t.name)}</b> \u5582 ${escHtml(t.flavor)}\xD7${t.need}`).join("\uFF1B")}\uFF08\u8F85\u52A9\u9ED8\u8BA4\u7701\u7CD6\uFF09</div>` : '<div class="pd-muted">\u4E3B C \u65B9\u5757\u7CD6\u5DF2\u6EE1\u6216\u6682\u65E0\u9700\u989D\u5916\u5582\u65B9\u5757\u7CD6</div>';
      summaryHtml = `<div class="pd-card">
      <div class="pd-row">
        <b>${escHtml(res.name)} \u56DB\u6863\u5907\u6218\u9884\u671F\uFF08100 \u573A\uFF09</b>
        <span class="pd-muted pd-num">${res.ms}ms</span>
      </div>
      <div class="pd-kpi-grid" style="grid-template-columns:repeat(4,1fr)">
        <div class="pd-kpi"><span class="pd-kpi-label">\u73B0\u72B6\u76F4\u6253</span><span class="pd-kpi-val ${clsOf(res.current.winRate)}">${fmtPct(res.current.winRate)}</span></div>
        <div class="pd-kpi"><span class="pd-kpi-label">\u5403\u7CD6 Lv.100</span><span class="pd-kpi-val ${clsOf(res.lv100.winRate)}">${fmtPct(res.lv100.winRate)}</span></div>
        <div class="pd-kpi"><span class="pd-kpi-label">\u4E3BC\u5582\u65B9\u5757\u7CD6</span><span class="pd-kpi-val ${clsOf(res.fed.winRate)}">${fmtPct(res.fed.winRate)}</span></div>
        <div class="pd-kpi"><span class="pd-kpi-label">\u6676\u77F3+1\u9636</span><span class="pd-kpi-val ${clsOf(res.upgraded.winRate)}">${fmtPct(res.upgraded.winRate)}</span></div>
      </div>
      ${tasteTip}
      ${wxHtml}
    </div>`;
    }
    const memHtml = (res.members || []).map((m, idx) => {
      const pctStr = `${(m.dmgShare * 100).toFixed(1)}%`;
      const ic = monSpriteImg(T, m.id, !!m.shiny, "pd-mon-ic", m.name);
      if (m.maxed && !m.lent) {
        return `<div class="pd-muted-row">
        <span class="pd-inline-mon">${ic}<b>${idx + 1}. ${escHtml(m.name)}</b>${m.shiny ? "\u2726" : ""} <span class="pd-muted pd-num">Lv.${m.lv}\xB7R${m.rk} \xB7 \u8F93\u51FA ${pctStr}</span></span>
        <span class="pd-t-good">\u2713 \u5DF2\u6EE1\u914D</span>
      </div>`;
      }
      return `<div class="pd-card ${m.lent ? "" : "pd-card-accent"}">
      <div class="pd-row">
        <span class="pd-inline-mon">${ic}<b>${idx + 1}. ${escHtml(m.name)}</b>${m.shiny ? " \u2726" : ""}${m.lent ? ` <span class="pd-badge pd-badge-accent">\u501F\u81EA ${escHtml(m.friendName || "\u597D\u53CB")}</span>` : ""}</span>
        <span class="pd-badge pd-badge-accent pd-num">${m.isCarry ? "\u4E3BC " : ""}\u8F93\u51FA ${pctStr}</span>
      </div>
      <div class="pd-row pd-muted pd-num">
        <span>Lv.${m.lv} \xB7 R${m.rk} \xB7 \u65B9\u5757\u7CD6 ${m.tasteCount}/25</span>
        <b class="${m.lent ? "pd-t-good" : "pd-t-warn"}">${escHtml(m.advice)}</b>
      </div>
    </div>`;
    }).join("");
    let adviceHtml = "";
    const adv = res.upgradeAdvice;
    if (adv && (adv.boxPicks?.length || adv.acquirePicks?.length || adv.combo)) {
      const basePct = fmtPct(adv.baseWinRate);
      const renderPickRow = (p, kind) => {
        const wrCls = p.newWinRate >= 0.9 ? "pd-t-good" : p.newWinRate >= 0.7 ? "pd-t-warn" : "pd-t-accent";
        const gainStr = `+${Math.round(p.gain * 100)}%`;
        const tag = kind === "box" ? `\u76D2\u5185\u57F9\u517B (\u73B0 Lv.${p.curLv}\xB7R${p.curRk})` : p.isMega ? "\u5EFA\u8BAE\u83B7\u53D6/\u501F Mega" : p.isLegend ? "\u5EFA\u8BAE\u83B7\u53D6/\u501F\u4F20\u8BF4" : "\u5EFA\u8BAE\u83B7\u53D6/\u4EA4\u6613\u57F9\u517B";
        const tagCls = kind === "box" ? "pd-badge-accent" : "pd-badge-warn";
        return `<div class="pd-mp-adv-row">
        ${monSpriteImg(T, p.id, !!p.shiny, "pd-mp-adv-sp", p.name)}
        <div class="pd-mp-adv-info">
          <div class="pd-row-wrap">
            <b>${escHtml(p.name)}${p.shiny ? "\u2726" : ""}</b>
            <span class="pd-badge ${tagCls}">${escHtml(tag)}</span>
          </div>
          <div class="pd-muted">${p.replaceName === p.name ? "\u81EA\u8EAB\u5347\u6EE1 Lv.100\xB7R5\xB7\u6EE1\u4E3B\u653B\u65B9\u5757\u7CD6" : `\u6EE1\u914D(Lv.100\xB7R5\xB7\u6EE1\u7CD6) \u66FF\u4E0B <b>${escHtml(p.replaceName)}</b>`}</div>
        </div>
        <div class="pd-mp-adv-delta pd-num">
          <b class="${wrCls}" style="font-size:14px">${fmtPct(p.newWinRate)}</b>
          <span class="pd-badge pd-badge-good">${escHtml(gainStr)}</span>
        </div>
      </div>`;
      };
      const comboBanner = adv.combo ? `<div class="pd-alert ${adv.combo.winRate >= 0.9 ? "pd-alert-good" : "pd-alert-warn"}">
          <b>\u2605 ${adv.combo.names.length} \u5BA0\u7EC4\u5408\u76F4\u51B2 ${fmtPct(adv.combo.winRate)}\uFF08+${Math.round(adv.combo.gain * 100)}%\uFF09</b>
          <span>\u4F9D\u6B21\u8865\u9F50 <b>${adv.combo.names.map((n) => escHtml(n)).join(" + ")}</b>\uFF08\u6EE1\u914D Lv.100\xB7R5\uFF09\u53EF\u5C06\u80DC\u7387\u4ECE ${basePct} \u63A8\u5347\u81F3 <b>${fmtPct(adv.combo.winRate)}</b>\uFF01</span>
        </div>` : "";
      adviceHtml = `<div class="pd-card pd-card-warn pd-mp-adv-card">
      <div class="pd-row">
        <span class="pd-card-title">\u{1F3AF} \u51B2 90%+ \u80DC\u7387 \xB7 \u57F9\u517B\u4E0E\u83B7\u53D6\u6307\u5357</span>
        <span class="pd-badge pd-badge-warn pd-num">\u5F53\u524D\u6700\u9AD8 ${basePct}</span>
      </div>
      ${comboBanner}
      ${adv.boxPicks?.length ? `<div class="pd-muted"><b>\u4F18\u5148\u57F9\u517B\u76D2\u5185\u5DF2\u6709\u6F5C\u529B\u5BA0\uFF08\u5347\u6EE1 Lv.100\xB7R5\xB7\u6EE1\u4E3B\u653B\u65B9\u5757\u7CD6\uFF09</b></div><div class="pd-mp-adv-list">${adv.boxPicks.map((p) => renderPickRow(p, "box")).join("")}</div>` : ""}
      ${adv.acquirePicks?.length ? `<div class="pd-muted"><b>\u63A8\u8350\u83B7\u53D6 / \u5F02\u8272\u4EA4\u6613 / \u597D\u53CB\u501F\u7528\u738B\u724C\uFF08\u6EE1\u914D\u5B9E\u6D4B\u80DC\u7387\uFF09</b></div><div class="pd-mp-adv-list">${adv.acquirePicks.map((p) => renderPickRow(p, "acq")).join("")}</div>` : ""}
    </div>`;
    }
    return ctrlHtml + summaryHtml + adviceHtml + memHtml;
  }
  function renderTradeView(T) {
    const data = analyzeShinyTrade(T);
    const activeTrades = getActiveTradeSummaries(T);
    const [remC, remU, remR] = data.rem || [0, 0, 0];
    const quotaHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u4ECA\u65E5\u4EA4\u6613\u884C\u60C5\u4E0E\u5269\u4F59\u989D\u5EA6</span>
      <span class="pd-badge ${data.mood?.hot ? "pd-badge-warn" : ""}">${escHtml(data.mood?.label || "\u5E73\u7A33")}</span>
    </div>
    <div class="pd-kpi-grid pd-kpi-grid-3">
      <div class="pd-kpi"><span class="pd-kpi-label">\u5E38\u89C1\u5269\u4F59</span><span class="pd-kpi-val ${remC > 0 ? "pd-t-good" : "pd-muted"}">${remC}/${data.caps[0] || 5}</span><span class="pd-kpi-sub">\u5DF2\u7528 ${data.used[0] || 0}</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u5C11\u89C1\u5269\u4F59</span><span class="pd-kpi-val ${remU > 0 ? "pd-t-accent" : "pd-muted"}">${remU}/${data.caps[1] || 2}</span><span class="pd-kpi-sub">\u5DF2\u7528 ${data.used[1] || 0}</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u7A00\u6709\u5269\u4F59</span><span class="pd-kpi-val ${remR > 0 ? "pd-t-warn" : "pd-muted"}">${remR}/${data.caps[2] || 1}</span><span class="pd-kpi-sub">\u5DF2\u7528 ${data.used[2] || 0}</span></div>
    </div>
  </div>`;
    const activeHtml = activeTrades.length ? `<div class="pd-card pd-card-accent">
        <div class="pd-row">
          <span class="pd-card-title">\u6B63\u5728\u4EA4\u6613\u4E2D\uFF08\u7CBE\u786E\u6210\u4EA4\u5012\u8BA1\u65F6\uFF09</span>
          <span class="pd-badge pd-badge-accent pd-num">${activeTrades.length} \u7B14</span>
        </div>
        ${activeTrades.map((tr) => {
      let stLine = "";
      if (tr.etaKind === "match" && tr.capOut) {
        stLine = `<span class="pd-t-warn"><b>\u26A0 \u9884\u8BA1 ${escHtml(tr.clockHM || tr.cdTxt)} \u5339\u914D\uFF0C\u4F46\u5F53\u65E5\u8BE5\u7A00\u6709\u5EA6\u989D\u5EA6\u5DF2\u6EE1\uFF0C\u9884\u8BA1\u9000\u56DE</b></span>`;
      } else if (tr.etaKind === "match") {
        stLine = `<span class="pd-t-good"><b>\u2713 \u9884\u8BA1 ${escHtml(tr.cdTxt)} \u540E\u6210\u4EA4${tr.clockHM ? `\uFF08\u7EA6 ${escHtml(tr.clockHM)}\uFF09` : ""}</b>${tr.myst ? " \xB7 \u795E\u79D8\u968F\u5F02\u8272\u53D8\u5316" : ""}</span>`;
      } else if (tr.etaKind === "expire") {
        stLine = `<span class="pd-t-danger"><b>\u2715 \u9884\u8BA1\u5230\u671F\u6D41\u62CD\uFF08\u5269 ${escHtml(tr.cdTxt)} \u8FC7\u671F \xB7 \u81EA\u7136\u5230\u671F\u9000\u8D39${tr.paid > 0 ? `\uFF0C\u64A4\u5355\u4E8F ${tr.paid.toLocaleString("en-US")}\u20BD` : ""}\uFF09</b></span>`;
      } else {
        stLine = `<span class="pd-muted">\u8054\u673A\u6302\u5355 \xB7 \u5269 ${escHtml(tr.cdTxt)} \u8FC7\u671F</span>`;
      }
      return `<div class="pd-train-row">
            <div class="pd-row">
              <b>${escHtml(tr.giveName)} \u2192 ${escHtml(tr.wantName)}</b>
              <span class="pd-muted pd-num">Lv.${tr.lv}</span>
            </div>
            <div style="font-size:12px">${stLine}</div>
          </div>`;
    }).join("")}
      </div>` : "";
    const todayList = Array.isArray(data.todayShinies) ? data.todayShinies : [];
    const waitEggs = Array.isArray(data.waitingShinyEggs) ? data.waitingShinyEggs : [];
    const toneClsMap = { good: "pd-badge-good", warn: "pd-badge-warn", muted: "" };
    const todayShinyHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u4ECA\u65E5\u5DF2\u83B7\u5F97\u5F02\u8272\uFF08${escHtml(data.todayDateLabel || "")}\uFF09</span>
      <span class="pd-badge pd-badge-accent pd-num">${todayList.length} \u53EA</span>
    </div>
    ${waitEggs.length ? `<div class="pd-alert pd-alert-warn"><span>\u2726 \u57F9\u80B2\u5C4B\u53E6\u6709 <b>${waitEggs.length}</b> \u9897\u5DF2\u51FA\u95EA\u7684\u86CB\u5F85\u5B75\u5316\uFF1A${waitEggs.map((e) => escHtml(e.name)).join("\u3001")}</span></div>` : ""}
    ${todayList.length ? todayList.map((it) => `<div class="pd-muted-row">
          <div class="pd-row-wrap">
            <b>${escHtml(it.name)}\u2726</b>
            ${it.isHatched ? '<span class="pd-badge pd-badge-accent">\u5B75\u5316</span>' : ""}
            ${it.locLabel ? `<span class="pd-badge">${escHtml(it.locLabel)}</span>` : ""}
            <span class="pd-muted pd-num">Lv.${it.lv} \xB7 ${escHtml(it.tierCn)}</span>
          </div>
          <div class="pd-row-wrap" style="flex-shrink:0">
            <span class="pd-badge ${toneClsMap[it.statusTone] || ""}">${escHtml(it.statusTag)}</span>
            ${it.uid ? `<button class="pd-btn pd-btn-sm" data-pd-act="open-mon-card" data-pd-uid="${escHtml(it.uid)}">\u67E5\u770B \u2197</button>` : ""}
          </div>
        </div>`).join("") : '<div class="pd-muted">\u4ECA\u65E5\u6682\u672A\u6355\u83B7\u6216\u5B75\u5316\u65B0\u5F02\u8272</div>'}
  </div>`;
    const dexByTier = data.dexWantByTier || { rare: [], uncommon: [], common: [] };
    const tierDefs = [
      { key: "rare", title: "\u7A00\u6709\u6838\u5FC3\u6C42\u6362", dexTitle: "\u7A00\u6709\u56FE\u9274\u8865\u95EA", rem: remR, tierCls: "pd-tier-4", list: data.wantByTier.rare || [], dexList: dexByTier.rare || [] },
      { key: "uncommon", title: "\u5C11\u89C1\u6838\u5FC3\u6C42\u6362", dexTitle: "\u5C11\u89C1\u56FE\u9274\u8865\u95EA", rem: remU, tierCls: "pd-tier-2", list: data.wantByTier.uncommon || [], dexList: dexByTier.uncommon || [] },
      { key: "common", title: "\u5E38\u89C1\u6838\u5FC3\u6C42\u6362", dexTitle: "\u5E38\u89C1\u56FE\u9274\u8865\u95EA", rem: remC, tierCls: "pd-tier-0", list: data.wantByTier.common || [], dexList: dexByTier.common || [] }
    ];
    const activeTiers = tierDefs.filter((t) => t.rem > 0 && (t.list.length > 0 || t.dexList.length > 0));
    const doneTiers = tierDefs.filter((t) => t.rem <= 0 && (t.list.length > 0 || t.dexList.length > 0));
    const allCoreDone = tierDefs.every((t) => t.list.length === 0);
    const renderWantBlock = (t, isExhausted) => {
      const useDex = t.list.length === 0;
      const src = useDex ? t.dexList : t.list;
      const blockTitle = useDex ? `${t.dexTitle}\uFF08\u6838\u5FC3\u5DF2\u6BD5\u4E1A\uFF09` : t.title;
      const showTop = isExhausted ? src.slice(0, 6) : src.slice(0, Math.max(t.rem, 3));
      const more = isExhausted ? src.slice(6) : src.slice(showTop.length);
      const chipHtml = (x, hi) => {
        const lbl = x.isPreEvo ? `${x.askName}\u2726 \u2192${x.finalName}` : `${x.askName}\u2726`;
        return `<span class="pd-badge ${hi ? t.tierCls : ""}" title="${escHtml(x.tag)}">${escHtml(lbl)}</span>`;
      };
      if (isExhausted) {
        return `<details class="pd-details"><summary><span class="pd-muted">${escHtml(blockTitle)}\uFF08\u4ECA\u65E5\u6B21\u6570\u5DF2\u7528\u5B8C \xB7 \u5171 ${src.length} \u53EA\u4F9B\u660E\u65E5\u53C2\u8003\uFF09</span><span class="pd-badge">0 \u6B21</span></summary>
        <div class="pd-details-body pd-row-wrap">${src.map((x) => chipHtml(x, false)).join("")}</div></details>`;
      }
      return `<div style="display:flex;flex-direction:column;gap:5px">
      <div class="pd-row">
        <b>${escHtml(blockTitle)}</b>
        <span class="pd-badge pd-badge-good pd-num">\u4ECA\u65E5\u53EF\u6362 ${t.rem} \u6B21 \xB7 \u5171 ${src.length} \u53EA</span>
      </div>
      <div class="pd-row-wrap">${showTop.map((x) => chipHtml(x, true)).join("")}</div>
      ${more.length ? `<details class="pd-details"><summary>\u5C55\u5F00\u5176\u4F59\u5168\u90E8\u5907\u9009 (${more.length} \u53EA)</summary><div class="pd-details-body pd-row-wrap">${more.map((x) => chipHtml(x, false)).join("")}</div></details>` : ""}
    </div>`;
    };
    const top3Want = [];
    for (const t of activeTiers) {
      const src = t.list.length ? t.list : t.dexList;
      if (src[0]) top3Want.push({ item: src[0], tier: t });
    }
    const top3CardsHtml = top3Want.length ? `<div class="pd-top3-grid">${top3Want.slice(0, 3).map(({ item, tier }) => `<div class="pd-trade-mini">
        <span class="pd-badge ${tier.tierCls}">${escHtml(tier.key === "rare" ? "\u7A00\u6709" : tier.key === "uncommon" ? "\u5C11\u89C1" : "\u5E38\u89C1")}</span>
        <div class="pd-trade-mini-art">${item.askId ? monSpriteImg(T, item.askId, true, "pd-pick-sp", item.askName) : ""}</div>
        <div class="pd-trade-mini-nm"><b>${escHtml(item.askName)}\u2726</b></div>
        <div class="pd-muted pd-num" style="font-size:10.5px">\u4F59 ${tier.rem} \u6B21</div>
      </div>`).join("")}</div>` : "";
    const wantHtml = `<div class="pd-card pd-card-accent">
    <div class="pd-card-title">${allCoreDone ? "\u4ECA\u65E5\u56FE\u9274\u8865\u95EA\u63A8\u8350\uFF08\u6838\u5FC3\u6C60\u5F02\u8272\u5DF2\u5168\u6BD5\u4E1A\uFF09" : "\u4ECA\u65E5\u6700\u4F18\u5148\u6C42\u6362 \xB7 Top 3 \u6838\u5FC3\u672A\u95EA"}</div>
    ${allCoreDone ? '<div class="pd-alert pd-alert-good"><span>\u2713 \u6838\u5FC3\u57F9\u517B\u6C60\u7EC8\u6001\u5F02\u8272\u5DF2\u5168\u90E8\u62E5\u6709\uFF01\u4EE5\u4E0B\u81EA\u52A8\u8854\u63A5\u672A\u5F00\u95EA\u56FE\u9274\uFF08\u4F18\u5148 1 \u6362\u591A\u5F00\u6574\u6761\u8FDB\u5316\u94FE\uFF09\u3002</span></div>' : ""}
    ${top3CardsHtml}
    ${activeTiers.length ? activeTiers.map((t) => renderWantBlock(t, false)).join("") : '<div class="pd-muted">\u4ECA\u65E5\u6709\u4F59\u989D\u7A00\u6709\u5EA6\u7684\u672A\u5F00\u95EA\u76EE\u6807\u5DF2\u5168\u9F50\uFF08\u6216\u4ECA\u65E5\u4EA4\u6613\u6B21\u6570\u5DF2\u7528\u5C3D\uFF09</div>'}
    ${doneTiers.map((t) => renderWantBlock(t, true)).join("")}
  </div>`;
    const ob = data.offerableByTier || { rare: [], uncommon: [], common: [] };
    const offerGroups = [
      { title: "\u7A00\u6709\u91CD\u590D\u95EA", cls: "pd-tier-4", list: ob.rare || [] },
      { title: "\u5C11\u89C1\u91CD\u590D\u95EA", cls: "pd-tier-2", list: ob.uncommon || [] },
      { title: "\u5E38\u89C1\u91CD\u590D\u95EA", cls: "pd-tier-0", list: ob.common || [] }
    ].filter((g) => g.list.length > 0);
    const valBadgeCls = { good: "pd-badge-good", accent: "pd-badge-accent", warn: "pd-badge-warn", muted: "" };
    const renderOfferCard = (o, groupCls) => {
      const scoreTxt = Number.isFinite(Number(o.shinyScore)) ? Number(o.shinyScore).toFixed(2) : "1.00";
      const valCls = valBadgeCls[o.valueTone] || "";
      const sugList = Array.isArray(o.suggestions) ? o.suggestions : [];
      const sugHtml = sugList.length ? `<div class="pd-offer-sugs">
          <span class="pd-muted">\u5EFA\u8BAE\u6362\uFF1A</span>
          ${sugList.map((s) => {
        const oddsTag = s.sure ? `\u5FC5\u6210${s.p50 ? `\xB7\u7EA6${s.p50}m` : ""}` : `\u6210\u7387${s.probPct}%${s.p50 ? `\xB7${s.p50}m` : ""}`;
        const nm = s.isPreEvo ? `${s.askName}\u2726\u2192${s.finalName}` : `${s.askName}\u2726`;
        const bCls = s.sure || s.dem >= 3 ? "pd-badge-good" : s.dem >= 2 ? "pd-badge-accent" : "";
        return `<span class="pd-badge ${bCls} pd-num">${escHtml(nm)} (${escHtml(oddsTag)})</span>`;
      }).join("")}
        </div>` : `<div class="pd-offer-low pd-t-warn">\u26A0 \u5F53\u524D\u4EA4\u6613\u4EF7\u503C\u504F\u4F4E\uFF08${scoreTxt}\uFF09\uFF0C\u540C\u6863\u5B9A\u5411\u6C42\u6362\u96BE\u6210\u4EA4\uFF0C\u5EFA\u8BAE\u6539\u8D70\u795E\u79D8\u4EA4\u6362\u6216\u7559\u4F5C\u5347\u9636</div>`;
      return `<div class="pd-offer-row">
      <div class="pd-row">
        <div class="pd-row-wrap">
          <span class="pd-badge ${groupCls}"><b>${escHtml(o.name)}\u2726</b> Lv.${o.lv}</span>
          <span class="pd-badge ${valCls} pd-num">\u4EF7\u503C ${scoreTxt}\xB7${escHtml(o.valueLabel || "\u4E2D\u7B49")}</span>
        </div>
        <span class="${sugList.length ? "pd-t-good" : "pd-t-warn"} pd-num" style="font-size:11px;font-weight:700;flex-shrink:0">${sugList.length ? o.bestDem >= 3 ? "\u9AD8\u6982\u7387\u53EF\u6362" : o.bestDem >= 2 ? "\u8F83\u6613\u6362\u51FA" : "\u53EF\u5C1D\u8BD5\u6362" : "\u96BE\u76F4\u6362"}</span>
      </div>
      ${sugHtml}
    </div>`;
    };
    const totalOfferable = offerGroups.reduce((s, g) => s + g.list.length, 0);
    const offerHtml = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u5B89\u5168\u53EF\u51FA\u91CD\u590D\u95EA\uFF08\u542B\u5B98\u670D\u4EF7\u503C\u5206 \xB7 \u9AD8\u6210\u7387\u6C42\u6362\u5EFA\u8BAE\uFF09</span>
      <span class="pd-badge pd-badge-accent pd-num">\u5171 ${totalOfferable} \u53EA</span>
    </div>
    ${offerGroups.length ? offerGroups.map((g) => {
      const head = g.list.slice(0, 12);
      const rest = g.list.slice(12);
      return `<div style="display:flex;flex-direction:column;gap:5px">
            <div class="pd-muted"><b>${escHtml(g.title)}</b>\uFF08${g.list.length} \u53EA\uFF09</div>
            ${head.map((o) => renderOfferCard(o, g.cls)).join("")}
            ${rest.length ? `<details class="pd-details"><summary>\u5C55\u5F00\u5176\u4F59 ${rest.length} \u53EA${escHtml(g.title)}</summary><div class="pd-details-body" style="gap:5px">${rest.map((o) => renderOfferCard(o, g.cls)).join("")}</div></details>` : ""}
          </div>`;
    }).join("") : '<div class="pd-muted">\u6682\u65E0\u591A\u4F59\u53EF\u5B89\u5168\u51FA\u624B\u7684\u91CD\u590D\u95EA\u5149\uFF08\u5F85\u5411\u4E0B\u8FDB\u5316\u5F00\u95EA\u56FE\u9274\u6216\u5DF2\u5347\u9636/\u6536\u85CF\u6838\u5FC3\u5DF2\u81EA\u52A8\u4FDD\u62A4\uFF09</div>'}
  </div>`;
    return quotaHtml + activeHtml + todayShinyHtml + wantHtml + offerHtml;
  }
  function renderSellView(T, state) {
    const mode = state.sellMode || "evo";
    const keepEach = Number(state.sellKeepEach ?? (mode === "berry" ? 20 : 1));
    const plan = buildOneClickSellPlan(T, mode, keepEach);
    const previewTiles = [
      ...plan.sell.slice(0, 8).map((x) => `<div class="pd-sell-tile is-sell">
      <span class="pd-sell-tile-nm">${escHtml(x.name)}</span>
      ${itemSpriteImg(T, x.key, "pd-item-ic", x.name)}
      <span class="pd-sell-tile-sub pd-num">\u5356${x.sellCount}\xB7\u7559${x.keepCount}</span>
    </div>`),
      ...(mode === "berry" ? [{ k: "starf-berry", n: "\u661F\u6843\u679C" }, { k: "belue-berry", n: "\u975B\u8393\u679C" }, { k: "berry-oran", n: "\u6A59\u6A59\u679C" }, { k: "berry-sitrus", n: "\u6587\u67DA\u679C" }] : [{ k: "starf-berry", n: "\u661F\u6843\u679C" }, { k: "belue-berry", n: "\u975B\u8393\u679C" }, { k: "berry-oran", n: "\u6A59\u6A59\u679C" }, { k: "rare-candy", n: "\u795E\u5947\u7CD6" }]).map((p) => `<div class="pd-sell-tile is-shield">
      <span class="pd-sell-tile-nm">${escHtml(p.n)} <b class="pd-t-good">\u4FDD</b></span>
      ${itemSpriteImg(T, p.k, "pd-item-ic", p.n)}
      <span class="pd-sell-tile-sub">\u6C38\u4E0D\u5356</span>
    </div>`)
    ].join("");
    return `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u4E00\u952E\u5B89\u5168\u51FA\u552E</span>
      <div class="pd-seg">
        <button class="${mode === "evo" ? "is-active" : ""}" data-pd-act="sell-mode" data-pd-val="evo">\u8FDB\u5316\u9053\u5177</button>
        <button class="${mode === "berry" ? "is-active" : ""}" data-pd-act="sell-mode" data-pd-val="berry">\u591A\u4F59\u6811\u679C</button>
      </div>
    </div>
    <div class="pd-row">
      <span class="pd-muted">\u6BCF\u79CD\u5B89\u5168\u4FDD\u7559\u6570\u91CF</span>
      <div class="pd-seg">
        ${(mode === "berry" ? [10, 20, 50] : [1, 2, 3]).map((k) => `<button class="${keepEach === k ? "is-active" : ""}" data-pd-act="sell-keep" data-pd-val="${k}">\u7559 ${k} \u4E2A</button>`).join("")}
      </div>
    </div>
    <div class="pd-sell-matrix">${previewTiles}</div>
    <div class="pd-alert">
      <b>\u9632\u8BEF\u5356\u4FDD\u62A4\u89C4\u5219</b>
      <span>${mode === "berry" ? "\u81EA\u52A8\u6C38\u4E45\u4FDD\u62A4\u57F9\u80B2\u5C4B\u6811\u679C\uFF08\u6A59\u6A59/\u6843\u6843/\u6587\u67DA/\u82F9\u91CE\u679C\uFF09\u3001\u661F\u6843\u679C\uFF08\u9047\u95EA\xD72\uFF09\u4E0E\u975B\u8393\u679C\uFF08\u5B75\u95EA\xD72\uFF09\uFF0C\u7EDD\u4E0D\u8BEF\u5356\uFF1B\u8C1C\u829D\u679C\uFF08\u672A\u6355\u83B7\xD73\uFF09\u7B49\u5E38\u89C4\u679C\u53EF\u6309\u4FDD\u7559\u7EBF\u4E00\u952E\u51FA\u552E\u3002" : "\u4EC5\u51FA\u552E\u8D85\u51FA\u5B89\u5168\u4FDD\u7559\u6570\u7684\u591A\u4F59\u8FDB\u5316\u77F3/\u8FDB\u5316\u9053\u5177\uFF1B\u6BCF\u79CD\u81F3\u5C11\u4FDD\u7559\u6307\u5B9A\u6570\u91CF\u3002"}</span>
    </div>
    <div class="pd-kpi-grid">
      <div class="pd-kpi"><span class="pd-kpi-label">\u672C\u6B21\u53EF\u51FA\u552E</span><span class="pd-kpi-val pd-t-warn">${plan.sell.length} \u79CD \xB7 ${plan.totalItems} \u4EF6</span></div>
      <div class="pd-kpi"><span class="pd-kpi-label">\u9884\u8BA1\u83B7\u5F97</span><span class="pd-kpi-val pd-t-good">${escHtml(fmtMoney(plan.totalMoney))}</span></div>
    </div>
    <button class="pd-btn pd-btn-danger pd-btn-block" data-pd-act="sell-open-modal" ${!plan.sell.length ? "disabled" : ""}>
      ${plan.sell.length ? `\u9884\u89C8\u5E76\u786E\u8BA4\u51FA\u552E\uFF08+${fmtMoney(plan.totalMoney)}\uFF09` : "\u6682\u65E0\u8D85\u51FA\u4FDD\u7559\u7EBF\u7684\u53EF\u552E\u7269\u54C1"}
    </button>
    ${state.sellMsg ? `<div class="pd-alert pd-alert-good">${escHtml(state.sellMsg)}</div>` : ""}
  </div>`;
  }
  function renderSellConfirmModal(plan) {
    const sellCards = plan.sell.map((x) => `<div class="pd-sell-item">
    <b>${escHtml(x.name)}</b>
    <span class="pd-t-danger pd-num">\u5356 ${x.sellCount} \xB7 \u7559 ${x.keepCount}</span>
  </div>`).join("");
    const keepCards = plan.keep.map((x) => `<div class="pd-sell-item">
    <span>${escHtml(x.name)}</span>
    <span class="pd-muted pd-num">\u4E0D\u5356 \xB7 \u7559 ${x.keepCount}</span>
  </div>`).join("");
    return `<div class="pd-modal-mask" data-pd-mask="1">
    <div class="pd-modal">
      <div class="pd-row">
        <b style="font-size:15px">\u786E\u8BA4\u4E00\u952E\u51FA\u552E\u4EE5\u4E0B${plan.mode === "berry" ? "\u6811\u679C" : "\u8FDB\u5316\u9053\u5177"}\uFF1F</b>
        <span class="pd-badge pd-badge-danger pd-num">\u5171 ${plan.sell.length} \u79CD \xB7 ${plan.totalItems} \u4EF6</span>
      </div>
      <div class="pd-modal-list">${sellCards}</div>
      ${plan.keep.length ? `<details class="pd-details">
        <summary>\u67E5\u770B\u672C\u6B21\u4FDD\u7559\u4E0D\u52A8\u7684 ${plan.keep.length} \u79CD\u7269\u54C1 <span class="pd-muted">\u5C55\u5F00 \u25BE</span></summary>
        <div class="pd-details-body"><div class="pd-modal-list">${keepCards}</div></div>
      </details>` : ""}
      <div class="pd-alert pd-alert-warn">
        <div class="pd-row">
          <span>\u51FA\u552E <b>${plan.sell.length} \u79CD \xB7 ${plan.totalItems} \u4EF6</b>\uFF08\u6BCF\u79CD\u7559 ${plan.keepEach} \u4E2A\uFF09</span>
          <b class="pd-num" style="font-size:14px">+${escHtml(fmtMoney(plan.totalMoney))}</b>
        </div>
      </div>
      <div class="pd-alert pd-alert-danger">
        <b>\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3001\u6CA1\u6709\u56DE\u8D2D\uFF01</b>
        <span>\u8BF7\u6838\u5BF9\u4E0A\u65B9\u6E05\u5355\uFF0C\u786E\u8BA4\u786E\u5B9E\u8981\u51FA\u552E\u8FD9\u4E9B\u7269\u54C1\u3002</span>
      </div>
      <div class="pd-row" style="justify-content:flex-end;gap:10px">
        <button class="pd-btn" data-pd-act="sell-close-modal">\u53D6\u6D88</button>
        <button class="pd-btn pd-btn-danger" data-pd-act="sell-confirm">\u786E\u8BA4\u51FA\u552E</button>
      </div>
    </div>
  </div>`;
  }
  function renderBanView(T, state) {
    const G = T.Game, MV = T.MOVES;
    const team = typeof G?.teamMons === "function" ? G.teamMons() : [];
    const head = `<div class="pd-card">
    <div class="pd-card-title">\u7981\u62DB\u603B\u7BA1\uFF08\u8054\u52A8\u56E2\u6218 / \u7CD6\u679C\u5DE5\u5382\uFF09</div>
    <div class="pd-muted">\u4E00\u952E\u7981\u7528\u5F53\u524D\u51FA\u6218\u961F\u4F0D\u7684\u65E0\u4F24\u5BB3\u53D8\u5316\u6280\uFF08\u5982\u53EB\u58F0/\u6447\u5C3E\u5DF4/\u53D8\u5706\u7B49\uFF09\uFF0C\u907F\u514D\u6D6A\u8D39\u56DE\u5408\u62C9\u4F4E\u80DC\u7387\u4E0E\u5237\u5C42\u6548\u7387\u3002</div>
    <div class="pd-row">
      <button class="pd-btn pd-btn-pri" data-pd-act="ban-auto" ${isIsolatedMode() ? "disabled" : ""}>\u4E00\u952E\u7981\u65E0\u4F24\u53D8\u5316\u6280</button>
      <button class="pd-btn" data-pd-act="ban-clear" ${isIsolatedMode() ? "disabled" : ""}>\u4E00\u952E\u6062\u590D\u5168\u90E8</button>
    </div>
    ${state.banMsg ? `<div class="pd-alert pd-alert-good">${escHtml(state.banMsg)}</div>` : ""}
  </div>`;
    const cards = team.map((m) => {
      const banned = new Set(Array.isArray(m.ban) ? m.ban : []);
      const learn = (G.learnOf ? G.learnOf(Object.assign({}, m, { ban: [] })) : []) || [];
      const seen = /* @__PURE__ */ new Set();
      const moves = [];
      for (const [atLv, key] of learn) {
        if (atLv > (m.level || 1) || seen.has(key) || !MV?.[key]) continue;
        seen.add(key);
        const rawPow = Number(G.movePower?.(key, m)) || 0;
        const cleanPow = rawPow > 0 ? Math.round(rawPow * 10) / 10 : 0;
        moves.push({ key, name: moveName(T, key), pow: cleanPow, banned: banned.has(key) });
      }
      return `<div class="pd-card">
      <div class="pd-row"><span class="pd-inline-mon">${monSpriteImg(T, m.id, !!m.shiny, "pd-mon-ic", monName(T, m.id))}<b>${escHtml(monName(T, m.id))}${m.shiny ? "\u2726" : ""}</b></span><span class="pd-badge pd-badge-danger pd-num">\u5DF2\u7981 ${banned.size} \u62DB</span></div>
      <div class="pd-row-wrap">
        ${moves.slice(0, 14).map((mv) => `<button class="pd-chip ${mv.banned ? "is-active" : ""}" data-pd-act="ban-toggle" data-pd-uid="${escHtml(m.uid)}" data-pd-move="${escHtml(mv.key)}" ${isIsolatedMode() ? "disabled" : ""}>${mv.banned ? "\u2715 " : ""}${escHtml(mv.name)}${mv.pow > 0 ? " " + mv.pow : "\xB7\u53D8\u5316"}</button>`).join("")}
      </div>
    </div>`;
    }).join("");
    return head + (cards || '<div class="pd-empty">\u5F53\u524D\u961F\u4F0D\u4E3A\u7A7A</div>');
  }

  // src/ui/settings.js
  function renderSettingsView(state) {
    const cap = getNetCapability();
    const canNet = cap.canBypassCsp;
    const lastSyncStr = settings.lastSyncAt ? `\u4E0A\u6B21\u540C\u6B65\uFF1A${fmtClockHM2(settings.lastSyncAt)}` : "\u5C1A\u672A\u540C\u6B65";
    const appearCard = `<div class="pd-card">
    <div class="pd-card-title">\u754C\u9762\u4E0E\u63D0\u9192</div>
    <div class="pd-row">
      <div>
        <b>\u80CC\u666F\u4E3B\u9898</b>
        <div class="pd-muted">\u81EA\u52A8\u6A21\u5F0F\u4F18\u5148\u8DDF\u968F\u6E38\u620F\u672C\u4F53\u6216\u7CFB\u7EDF\u6DF1\u6D45\u8272</div>
      </div>
      <div class="pd-seg">
        <button class="${settings.theme === "dark" ? "is-active" : ""}" data-pd-act="set-theme" data-pd-val="dark">\u6DF1\u8272</button>
        <button class="${settings.theme === "light" ? "is-active" : ""}" data-pd-act="set-theme" data-pd-val="light">\u6D45\u8272</button>
        <button class="${settings.theme === "auto" ? "is-active" : ""}" data-pd-act="set-theme" data-pd-val="auto">\u81EA\u52A8</button>
      </div>
    </div>
    <div class="pd-row">
      <div>
        <b>Mega \u77F3\u672A\u6765 2 \u5C0F\u65F6\u7A00\u6709\u5929\u6C14\u9884\u544A</b>
        <div class="pd-muted">\u5728\u6BCF\u65E5\u603B\u89C8\u4E0E Mega \u77F3\u9876\u90E8\u9644\u5E26\u4E00\u884C\u8F7B\u9884\u544A</div>
      </div>
      <input type="checkbox" data-pd-act="set-mega-2h" ${settings.megaForecast2h ? "checked" : ""}>
    </div>
    <div class="pd-row">
      <div>
        <b>\u9996\u6B21\u6253\u5F00\u663E\u793A\u5927\u6C34\u7BAD\u9F9F\u6F2B\u753B\u4E3B\u5C4F</b>
        <div class="pd-muted">\u8FDB\u5165\u529F\u80FD\u9875\u540E\u5173\u95ED\u518D\u6253\u5F00\u5C06\u81EA\u52A8\u505C\u7559\u5728\u4E0A\u6B21\u754C\u9762\uFF0C\u70B9\u9876\u680F \u2302 \u53EF\u968F\u65F6\u56DE\u4E3B\u5C4F</div>
      </div>
      <input type="checkbox" data-pd-act="set-home-cover" ${settings.showHomeCover !== false ? "checked" : ""}>
    </div>
    <div class="pd-muted" style="font-size:11.5px">\u60AC\u6D6E\u7403\u7EA2\u70B9\u4EC5\u5728\u68C0\u6D4B\u5230\u63D2\u4EF6\u65B0\u7248\u672C\u65F6\u4EAE\u8D77\uFF0C\u65E5\u5E38\u4E0D\u5E72\u6270\u6E38\u620F\u89C6\u91CE\u3002</div>
  </div>`;
    const gistFields = `<div style="display:flex;flex-direction:column;gap:8px">
    <input class="pd-input" type="password" placeholder="GitHub Personal Access Token\uFF08\u9700 gist \u6743\u9650\uFF09" value="${escHtml(settings.gistToken || "")}" data-pd-act="input-gist-token">
    <input class="pd-input" type="text" placeholder="Gist ID\uFF08\u7559\u7A7A\u9996\u6B21\u4E0A\u4F20\u5C06\u81EA\u52A8\u65B0\u5EFA\uFF09" value="${escHtml(settings.gistId || "")}" data-pd-act="input-gist-id">
    <div class="pd-kpi-grid">
      <button class="pd-btn pd-btn-pri" data-pd-act="sync-push" ${!canNet || state.syncBusy ? "disabled" : ""}>${state.syncBusy ? "\u540C\u6B65\u4E2D\u2026" : "\u4E0A\u4F20\u81F3\u4E91\u7AEF"}</button>
      <button class="pd-btn" data-pd-act="sync-pull" ${!canNet || state.syncBusy ? "disabled" : ""}>\u4ECE\u4E91\u7AEF\u62C9\u53D6</button>
    </div>
  </div>`;
    const offlineBlock = `<div style="display:flex;flex-direction:column;gap:8px">
    <div class="pd-kpi-grid">
      <button class="pd-btn ${canNet ? "" : "pd-btn-pri"}" data-pd-act="sync-export-code">\u5BFC\u51FA\u79BB\u7EBF\u540C\u6B65\u7801</button>
      <button class="pd-btn" data-pd-act="sync-import-code">\u5BFC\u5165\u79BB\u7EBF\u540C\u6B65\u7801</button>
    </div>
    ${state.offlineCodeBox ? `<textarea class="pd-input" rows="3" readonly data-pd-role="offline-out">${escHtml(state.offlineCodeBox)}</textarea>` : ""}
  </div>`;
    const syncCard = `<div class="pd-card">
    <div class="pd-row">
      <span class="pd-card-title">\u8DE8\u8BBE\u5907\u540C\u6B65</span>
      <span class="pd-badge ${canNet ? "pd-badge-good" : "pd-badge-warn"}">${canNet ? "\u4E91\u7AEF\u76F4\u8FDE\u53EF\u7528" : "\u79BB\u7EBF\u540C\u6B65\u7801\u6A21\u5F0F"}</span>
    </div>
    ${canNet ? `${gistFields}<div class="pd-muted" style="padding-top:4px;border-top:1px solid var(--pd-border-soft)">\u5907\u7528\uFF1A\u79BB\u7EBF\u540C\u6B65\u7801\uFF08\u65E0\u9700 Token \u5373\u53EF\u8DE8\u7AEF\u8FC1\u79FB\uFF09</div>${offlineBlock}` : `<div class="pd-alert pd-alert-warn">\u5F53\u524D\u6CB9\u7334\u7BA1\u7406\u5668\u672A\u63D0\u4F9B\u8DE8\u57DF\u6743\u9650\uFF0C\u5DF2\u81EA\u52A8\u5207\u6362\u4E3A\u79BB\u7EBF\u540C\u6B65\u7801\u4E3B\u6A21\u5F0F\uFF08\u590D\u5236\u4E00\u4E32\u6587\u672C\u5373\u53EF\u5728 PC / \u624B\u673A\u95F4\u4E92\u901A\uFF09\u3002</div>${offlineBlock}
         <details class="pd-details"><summary>\u9AD8\u7EA7\uFF1AGitHub Gist \u76F4\u8FDE\uFF08\u5F53\u524D\u73AF\u5883\u53D7\u9650\uFF09</summary><div class="pd-details-body">${gistFields}</div></details>`}
    <div class="pd-muted">${escHtml(settings.syncMsg || lastSyncStr)}</div>
    ${state.syncErr ? `<div class="pd-alert pd-alert-danger">${escHtml(state.syncErr)}</div>` : ""}
  </div>`;
    const updCard = `<div class="pd-card">
    <div class="pd-row">
      <div>
        <b>\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F V${PLUGIN_VERSION}</b>
        <div class="pd-muted">\u901A\u9053\uFF1A${escHtml(cap.label)}</div>
      </div>
      <button class="pd-btn pd-btn-sm" data-pd-act="check-update" ${state.updateBusy ? "disabled" : ""}>${state.updateBusy ? "\u68C0\u67E5\u4E2D\u2026" : "\u68C0\u67E5\u66F4\u65B0"}</button>
    </div>
    ${state.updateInfo ? `<div class="pd-alert ${state.updateInfo.hasUpdate ? "pd-alert-warn" : "pd-alert-good"}">
      <span>${escHtml(state.updateInfo.msg)}</span>
      ${state.updateInfo.hasUpdate && state.updateInfo.downloadUrl ? `<a class="pd-btn pd-btn-pri pd-btn-sm" href="${escHtml(state.updateInfo.downloadUrl)}" target="_blank" rel="noopener">\u524D\u5F80\u66F4\u65B0 V${escHtml(state.updateInfo.latest)} \u2197</a>` : ""}
    </div>` : ""}
  </div>`;
    return appearCard + syncCard + updCard;
  }

  // src/engine/taste-predict.js
  var TASTE_KEYS = ["atk", "def", "spa", "spd", "spe"];
  var TASTE_STAT_CN = { atk: "\u7269\u653B", def: "\u7269\u9632", spa: "\u7279\u653B", spd: "\u7279\u9632", spe: "\u901F\u5EA6" };
  var TASTE_FLAVOR_CN = { atk: "\u8FA3\u5473", def: "\u9178\u5473", spa: "\u6DA9\u5473", spd: "\u82E6\u5473", spe: "\u751C\u5473" };
  var TASTE_SHORT_CN = { atk: "\u8FA3(\u7269\u653B)", def: "\u9178(\u7269\u9632)", spa: "\u6DA9(\u7279\u653B)", spd: "\u82E6(\u7279\u9632)", spe: "\u751C(\u901F\u5EA6)" };
  var TASTE_ROLE_CN = { P: "\u7269\u653B\u624B", S: "\u7279\u653B\u624B", p: "\u504F\u7269\u653B\u53CC\u5200", s: "\u504F\u7279\u653B\u53CC\u5200", m: "\u5747\u8861\u53CC\u5200" };
  var TASTE_REC_STR = "P1:10,11,13,14,16,17,19,27,28,29,30,31,32,33,34,46,47,62,66,67,74,75,76,79,84,88,90,95,98,99,104,105,108,109,110,111,112,118,127,140,141,158,159,160,167,168,185,190,194,195,204,205,206,207,208,209,210,211,212,213,216,217,220,221,227,231,232,236,246,247,248,258,259,260,261,262,263,265,266,268,274,276,286,287,290,292,293,294,296,297,300,302,303,304,305,306,307,308,316,317,318,327,328,329,336,338,341,342,347,348,353,354,355,356,359,369,371,372,374,376,377,389,396,397,399,400,401,402,403,404,405,408,409,410,412,418,430,431,434,435,438,442,443,444,447,449,450,451,454,455,463,464,473,477,498,499,500,504,505,506,507,508,509,519,520,522,524,525,526,531,532,533,534,538,539,543,544,551,552,554,557,558,559,560,564,565,566,568,569,572,585,588,589,594,597,598,599,600,602,610,611,614,619,621,622,623,624,625,626,627,628,629,630,633,634,636,650,651,652,659,660,661,662,664,674,675,679,680,686,687,688,689,696,697,710,711,712,713,41201,41202,58501,58502,58503,71001,71002,71003,71102,71103,72081,72121,72141,72481,72601,73021,73031,73061 P3:15,21,23,24,39,41,48,56,68,83,89,106,107,119,130,133,136,143,147,148,149,161,197,214,234,235,237,313,349,352,427,446,475,529,530,708,709,71301,73541 P4:18,20,22,42,50,51,52,53,57,61,77,78,85,115,123,128,142,162,169,215,241,244,250,264,277,288,289,291,301,330,335,373,383,398,419,424,428,432,445,452,461,466,470,472,486,494,510,521,523,542,545,550,553,555,567,573,586,601,612,620,632,638,639,644,663,676,701,717,718,52101,55001,58601,58602,58603,64501,64601,64801,67601,67602,67603,67604,67605,67606,67607,67608,67609,70151,71101,71151,71271,71421,71501,72571,73081,73591,73731,74281,74451,74751 S1:80,81,82,102,103,114,116,117,120,129,138,139,175,177,183,184,191,201,202,203,218,219,222,223,224,245,267,278,279,285,299,309,320,321,324,331,332,360,361,362,363,364,365,366,368,415,416,433,436,437,462,465,471,481,485,489,495,496,501,502,503,511,513,515,527,535,536,546,548,556,562,563,570,595,604,605,607,608,609,613,631,666,667,684,703,719,721,20101,20102,20103,20104,20105,20106,20107,20108,20109,20110,20111,20112,20113,20114,20115,20116,20117,20118,20119,20120,20121,20122,20123,20124,20125,20126,20127,35101,35102,35103,41302,47901,47902,47903,47904,47905,55501,66601,66602,66603,66604,66605,66606,66607,66608,66609,66610,66611,66612,66613,66614,66615,66616,66617,66618,66619,70031,70091,70801,75311 S3:1,2,3,4,5,12,35,36,37,43,44,45,54,55,72,86,92,96,97,113,131,134,137,155,156,163,164,165,166,170,171,173,174,176,179,180,181,182,186,187,188,192,199,200,226,228,238,242,252,255,270,271,272,280,281,282,283,284,314,315,322,323,325,326,337,344,345,346,350,357,358,378,393,394,395,406,413,420,421,422,423,439,440,456,458,467,468,476,488,517,518,574,575,576,577,578,579,582,583,584,590,591,592,593,606,618,653,654,656,669,670,671,672,673,677,682,683,691,692,693,694,698,699,700,704,705,706,714,720,42101,42201,42301,59201,59301,66901,66902,66903,66904,67001,67002,67003,67004,67101,67102,67103,67104,71811,72001,73231 S4:6,25,26,38,49,63,64,65,93,94,100,101,121,122,124,125,135,145,146,150,151,157,178,189,193,196,229,239,243,253,254,310,311,312,370,380,381,382,385,386,407,417,429,441,457,469,474,479,480,482,483,484,490,491,492,493,497,512,514,516,528,547,549,561,571,587,596,615,617,635,637,641,642,643,647,648,655,657,658,668,678,695,702,715,38601,38602,38603,49201,49301,49302,49303,49304,49305,49306,49307,49308,49309,49310,49311,49312,49313,49314,49315,49316,64101,64201,64602,66801,67801,70062,70181,70651,70941,71502,72291,72541,72821,73101,73621,73801,73811,73821,77191,90025,90225 m1:132,379,453 m4:640 p1:7,8,69,257,275,298,351,375,387,388,537,580,685,690,707 p3:9,40,87,144,240,333,334,343 p4:59,198,319,478,581,645,73191,73761,73831,74481 s1:70,91,152,153,154,225,230,256,273,339,340,367,390,391,411,414,540,541,603,616,665,681,41301,68101,73341,74601 s3:58,71,172,233,269,295,425,426,459,460,17201 s4:60,73,126,249,251,384,392,448,487,646,649,716,48701,64901,64902,64903,64904,70061,73841";
  var _tasteRecMap = null;
  function getTasteRecMap() {
    if (_tasteRecMap) return _tasteRecMap;
    _tasteRecMap = /* @__PURE__ */ Object.create(null);
    for (const group of TASTE_REC_STR.split(" ")) {
      const parts = group.split(":");
      if (parts.length < 2) continue;
      const code = parts[0];
      for (const idStr of parts[1].split(",")) {
        const id = Number(idStr);
        if (id > 0) _tasteRecMap[id] = code;
      }
    }
    return _tasteRecMap;
  }
  var FURFROU_TRIMS = {
    spe: { atk: 67601, spd: 67601, def: 67604, spa: 67604 },
    atk: { spe: 67608, spd: 67608, def: 67606, spa: 67606 },
    spa: { spe: 67607, atk: 67607, def: 67603, spa: 67603 },
    def: { spe: 67609, atk: 67609, spa: 67605, spa2: 67605 },
    spd: { spe: 67602, atk: 67602, def: 67602, spa: 67602 }
  };
  function recommendTasteForMon(T, monOrId) {
    const G = T && T.Game;
    const mon = typeof monOrId === "object" ? monOrId : null;
    const id = Number(mon ? mon.id : monOrId) || 0;
    if (!id) return { like: "atk", dislike: "spa", sub: null, role: "\u7269\u653B\u624B", note: "\u6309\u9ED8\u8BA4\u7269\u653B\u63A8\u8350" };
    const map = getTasteRecMap();
    let baseId = null;
    try {
      baseId = T?.FORMS?.baseOf ? Number(T.FORMS.baseOf(id)) : null;
    } catch {
    }
    const code = map[id] || (baseId ? map[baseId] : null);
    if (code) {
      const like2 = "Ppm".includes(code[0]) ? "atk" : "spa";
      const dislike2 = like2 === "atk" ? "spa" : "atk";
      const subIdx = code.length > 1 ? Number(code[1]) : -1;
      const sub = subIdx >= 0 && subIdx < TASTE_KEYS.length ? TASTE_KEYS[subIdx] : null;
      const role2 = TASTE_ROLE_CN[code[0]] || "\u8F93\u51FA\u624B";
      return {
        like: like2,
        dislike: dislike2,
        sub,
        role: role2,
        note: sub ? `\u63A8\u8350\u4E3B\u5403 ${TASTE_SHORT_CN[like2]}\uFF0C\u6B21\u9009\u5206\u6D41 ${TASTE_STAT_CN[sub]}\uFF0C\u907F\u5F00 ${TASTE_SHORT_CN[dislike2]}` : `\u63A8\u8350\u4E3B\u5403 ${TASTE_SHORT_CN[like2]}\uFF0C\u907F\u5F00 ${TASTE_SHORT_CN[dislike2]}`
      };
    }
    const dex = G?.DEX?.[id];
    const st = dex?.stats || { atk: 80, def: 80, spa: 80, spd: 80, spe: 80 };
    let physPow = 0, specPow = 0;
    try {
      const learn = mon && G?.learnOf ? G.learnOf(mon) || [] : [];
      for (const [lv, mvKey] of learn) {
        if (lv > (Number(mon?.level) || 100)) continue;
        const mv = T?.MOVES?.[mvKey];
        const pw = Number(G?.movePower?.(mvKey, mon)) || Number(mv?.power) || 0;
        if (!mv || pw <= 0) continue;
        if (mv.cat === "phys") physPow = Math.max(physPow, pw);
        else if (mv.cat === "spec") specPow = Math.max(specPow, pw);
      }
    } catch {
    }
    const physScore = (st.atk || 0) * (physPow || 80);
    const specScore = (st.spa || 0) * (specPow || 80);
    const like = specScore > physScore * 1.04 ? "spa" : "atk";
    const dislike = like === "spa" ? "atk" : "spa";
    const role = Math.abs(physScore - specScore) <= Math.max(physScore, specScore) * 0.06 ? "\u53CC\u5200\u624B" : like === "spa" ? "\u7279\u653B\u624B" : "\u7269\u653B\u624B";
    return {
      like,
      dislike,
      sub: null,
      role,
      note: `\u7269\u653B ${st.atk} / \u7279\u653B ${st.spa}\uFF0C\u63A8\u8350\u5403 ${TASTE_SHORT_CN[like]}\u3001\u907F\u5F00 ${TASTE_SHORT_CN[dislike]}`
    };
  }
  function getCurrentTaste(mon) {
    const t = mon?.taste;
    if (!t || typeof t !== "object") return { fed: 0, curLike: null, curDislike: null, upMap: {} };
    const upMap = t.up && typeof t.up === "object" ? t.up : {};
    const upEntries = Object.entries(upMap).filter(([, v]) => Number(v) > 0).sort((a, b) => Number(b[1]) - Number(a[1]));
    const curLike = upEntries[0]?.[0] || t.like || null;
    const curDislike = t.h || t.dislike || null;
    const sumUp = upEntries.reduce((s, [, v]) => s + (Number(v) || 0), 0);
    const fed = Number(t.n) || sumUp;
    return { fed, curLike, curDislike, upMap };
  }
  function predictTasteRerolls(T, mon, { wantLike = null, wantDislike = null, lookAhead = 99 } = {}) {
    const G = T && T.Game;
    const cur = getCurrentTaste(mon);
    if (!G || !mon || !mon.uid) {
      return {
        uid: mon?.uid || "",
        id: mon?.id || 0,
        name: mon?.id ? monName(T, mon.id) : "",
        fed: cur.fed,
        curLike: cur.curLike,
        curDislike: cur.curDislike,
        isFurfrou: false,
        draws: [],
        hitIndex: -1,
        hateAt: 0,
        bothAt: 0
      };
    }
    const from = Math.max(0, Math.floor(Number(mon.td ?? mon.taste?.r ?? mon.taste?.rerolls) || 0));
    const draws = [];
    let hitIndex = -1;
    let hateAt = 0;
    let bothAt = 0;
    const isFurfrou = Number(mon.id) === 676 || Number(mon.id) >= 67601 && Number(mon.id) <= 67609;
    const hasOfficialDraw = !!(T?.TASTES && typeof T.TASTES.draw === "function" && typeof G.fixedRoll === "function");
    let tState = mon.taste || null;
    for (let i = 0; i < lookAhead; i++) {
      let lk = null;
      let dl = null;
      try {
        if (hasOfficialDraw) {
          const key = `${mon.uid}:${from + i}`;
          let slot = 0;
          tState = T.TASTES.draw(tState, () => G.fixedRoll("taste", key, slot++));
          const upKeys = Object.keys(tState && tState.up || {});
          lk = upKeys[0] || "atk";
          dl = tState && tState.h || "spa";
        } else if (typeof G.fixedRoll === "function") {
          const key = `${mon.uid}:${from + i}`;
          const r1 = G.fixedRoll("taste", key, 0);
          const r2 = G.fixedRoll("taste", key, 1);
          const li = Math.min(4, Math.floor(r1 * 5));
          const rem = TASTE_KEYS.filter((_, idx) => idx !== li);
          const di = Math.min(3, Math.floor(r2 * 4));
          lk = TASTE_KEYS[li];
          dl = rem[di];
        }
      } catch {
      }
      if (!lk || !dl) break;
      const step = i + 1;
      const matchHate = !!wantDislike && dl === wantDislike;
      const matchBoth = (!wantLike || lk === wantLike) && (!wantDislike || dl === wantDislike);
      if (matchHate && !hateAt) hateAt = step;
      if (matchBoth && !bothAt) bothAt = step;
      if (matchBoth && hitIndex < 0) hitIndex = step;
      const trimId = isFurfrou ? FURFROU_TRIMS[lk]?.[dl] || null : null;
      draws.push({
        step,
        like: lk,
        dislike: dl,
        hate: matchHate,
        both: matchBoth,
        matched: matchBoth,
        trimId,
        trimName: trimId ? monName(T, trimId) : ""
      });
    }
    return {
      uid: mon.uid,
      id: mon.id,
      name: monName(T, mon.id),
      fed: cur.fed,
      curLike: cur.curLike,
      curDislike: cur.curDislike,
      isFurfrou,
      draws,
      hitIndex,
      hateAt,
      bothAt
    };
  }

  // src/features/native/widgets.js
  var CANDY_AT_DEF = 5;
  var CANDY_ZONE = [3, 8];
  var RARE_CANDY = "rare-candy";
  var TASTE_LOOK = 99;
  var CAST_LEAST = 3e4;
  var CAST_SPARE = 15e3;
  var _observer = null;
  var _tradeTimer = null;
  var _clickBound = false;
  var _lastClickedUid = "";
  var _cardMon = null;
  var _isoCandyBusy = false;
  var _castState = null;
  var _castPortMap = /* @__PURE__ */ new WeakMap();
  var _titleHeartbeat = null;
  function getCastPort(T) {
    if (!T) return null;
    let p = _castPortMap.get(T);
    if (!p) {
      try {
        p = createSimPort(T);
      } catch {
        p = null;
      }
      if (p) _castPortMap.set(T, p);
    }
    return p;
  }
  function resolveEffectiveTheme() {
    if (settings.theme === "light" || settings.theme === "dark") return settings.theme;
    try {
      const html = document.documentElement;
      const pref = html.dataset.theme || html.dataset.themePref || document.body?.dataset?.theme || "";
      if (/light/i.test(pref)) return "light";
      if (/dark/i.test(pref)) return "dark";
      const bg = getComputedStyle(document.body).backgroundColor || "";
      const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bg);
      if (m) {
        const lum = (0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3])) / 255;
        return lum > 0.55 ? "light" : "dark";
      }
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    } catch {
    }
    return "light";
  }
  function ownMons(T) {
    const S = T?.Game?.S;
    if (!S) return [];
    const out = Array.isArray(S.mons) ? S.mons.slice() : [];
    const seen = new Set(out.map((m) => String(m?.uid || "")));
    for (const en of S.pension?.mons || []) {
      const pm = en && (en.mon || en);
      if (pm && pm.uid != null && !seen.has(String(pm.uid))) {
        seen.add(String(pm.uid));
        out.push(pm);
      }
    }
    return out;
  }
  function itemSrc(T, id) {
    try {
      if (T?.UI && typeof T.UI.itemSrc === "function") return T.UI.itemSrc(id);
    } catch {
    }
    return `assets/items/${id}.png`;
  }
  function dexIdOf(el) {
    if (!el) return 0;
    const imgs = el.querySelectorAll('.dc-hero img, .cmax-sprite img, .cmax-hero img, img[src*="assets/pokemon/"]');
    for (const img of imgs) {
      const m = (img.getAttribute("src") || "").match(/assets\/pokemon\/(?:[\w-]+\/)*(\d+)\.(?:png|gif)/);
      if (m) return Number(m[1]);
    }
    const b = el.querySelector(".dc-sum b");
    const n = parseInt((b && b.textContent || "").replace(/\D/g, ""), 10);
    return n || 0;
  }
  function shinyOfEl(el) {
    if (!el) return false;
    const imgs = el.querySelectorAll('.dc-hero img, .cmax-sprite img, .cmax-hero img, img[src*="assets/pokemon/"]');
    for (const img of imgs) {
      if (/assets\/pokemon\/(?:[\w-]+\/)*shiny\//.test(img.getAttribute("src") || "")) return true;
    }
    if (el.querySelector(".shiny-star, .sh-star, .dc-shiny")) return true;
    const headTxt = el.querySelector("h2, h3, .cmax-title, .gt-title, .dc-name, .cmax-name")?.textContent || "";
    if (/[✦★✨]/.test(headTxt)) return true;
    return false;
  }
  function cmaxStartLvOf(w) {
    if (!w) return 0;
    try {
      const lvEl = w.querySelector(".cmax-from, .cmax-facts .dc-fact b, .dc-fact .lvl");
      if (lvEl) {
        const m0 = String(lvEl.textContent || "").match(/\d+/);
        if (m0) return parseInt(m0[0], 10) || 0;
      }
      const m1 = String(w.textContent || "").match(/(?:等级|Lv\.?|Niv\.?)[^\d]{0,12}(\d{1,3})\s*[>›→»]/i);
      if (m1) return parseInt(m1[1], 10) || 0;
    } catch {
    }
    return 0;
  }
  function monOfCard(T, card) {
    refreshIsolatedSaveIfNeeded();
    const G = T?.Game;
    if (!G) return null;
    const id = dexIdOf(card);
    if (!id) return null;
    const shiny = shinyOfEl(card);
    const txt = (el) => (el && el.textContent || "").replace(/\s/g, "");
    const lv = Number(txt(card.querySelector(".dc-fact .lvl")).replace(/\D/g, "")) || 0;
    const hp = txt(card.querySelector(".dc-fact .hp-now"));
    const hist = card.querySelectorAll(".dc-history .dc-fact b");
    const wins = hist && hist[4] ? txt(hist[4]).replace(/\D/g, "") : "";
    const all = ownMons(T);
    if (_lastClickedUid) {
      const exactClick = all.find((m) => String(m.uid) === _lastClickedUid && Number(m.id) === id && !!m.shiny === shiny);
      if (exactClick) return exactClick;
    }
    let fit = all.filter((m) => Number(m.id) === id && !!m.shiny === shiny && (!lv || Number(m.level) === lv));
    if (!fit.length && lv) {
      fit = all.filter((m) => Number(m.id) === id && !!m.shiny === shiny && Math.abs((Number(m.level) || 1) - lv) <= 2);
    }
    if (!fit.length) {
      const unc = all.filter((m) => Number(m.id) === id && !!m.shiny === shiny && (Number(m.level) || 1) < 100);
      if (unc.length === 1) fit = unc;
    }
    if (fit.length > 1 && hp) {
      const fHp = fit.filter((m) => {
        try {
          const h = G.cardHp && G.cardHp(m);
          return !h || `${h.cur}/${h.max}` === hp;
        } catch {
          return true;
        }
      });
      if (fHp.length) fit = fHp;
    }
    if (fit.length > 1 && wins) {
      const fW = fit.filter((m) => String(m.wins == null ? "" : m.wins) === wins);
      if (fW.length) fit = fW;
    }
    if (fit.length > 1 && _lastClickedUid) {
      const byClick = fit.find((m) => String(m.uid) === _lastClickedUid);
      if (byClick) return byClick;
    }
    return fit.length === 1 ? fit[0] : fit[0] || null;
  }
  function bindGlobalCardCapture() {
    if (_clickBound || typeof document === "undefined") return;
    _clickBound = true;
    document.addEventListener("click", (ev) => {
      try {
        const t = ev && ev.target;
        if (!t || !t.closest) return;
        if (t.closest("#pd-app") || t.closest("#pd-fab")) return;
        const uNode = t.closest("[data-uid]");
        if (uNode) {
          const u = uNode.getAttribute("data-uid");
          if (u) _lastClickedUid = String(u);
        }
        const cNode = t.closest(".mon-card");
        if (cNode) {
          const T = getApi();
          const cid = dexIdOf(cNode);
          if (cid && T) {
            const m0 = monOfCard(T, cNode);
            if (m0 && m0.uid) _cardMon = { id: cid, uid: m0.uid };
            else if (!_cardMon || _cardMon.id !== cid) _cardMon = { id: cid, uid: null };
          }
        }
      } catch {
      }
    }, true);
  }
  function candySizes(T) {
    if (!T?.CONFIG?.EXP_CANDIES || !T?.Game?.expCandyXp) return [];
    return Object.keys(T.CONFIG.EXP_CANDIES).sort((a, b) => T.Game.expCandyXp(b) - T.Game.expCandyXp(a));
  }
  function candyLevel(T, m, top, n) {
    const sz = candySizes(T);
    const big = sz.length ? Number(T.Game.expCandyXp(sz[0])) : 25e4;
    let l = Number(m.level) || 1;
    while (l < top && (Number(T.Game.xpForNext?.(l, m)) || 1) / big < n) l++;
    return l;
  }
  function candyDrag(T, m, top, l) {
    const curAt = Number(settings.candyAt) || CANDY_AT_DEF;
    if (candyLevel(T, m, top, CANDY_AT_DEF) === l) return CANDY_AT_DEF;
    if (candyLevel(T, m, top, curAt) === l) return curAt;
    const sz = candySizes(T);
    const big = sz.length ? Number(T.Game.expCandyXp(sz[0])) : 25e4;
    return (Number(T.Game.xpForNext?.(Math.min(l, top - 1), m)) || 1) / big * (l < top ? 1 : 1.01);
  }
  function candyPlan(T, m, top, at, bigOverride) {
    const G = T.Game;
    const ids = candySizes(T);
    const rare = typeof G.itemCount === "function" ? Number(G.itemCount(RARE_CANDY)) || 0 : 0;
    const bigOn = typeof bigOverride === "boolean" ? bigOverride : !!(G.S && G.S.candyBig);
    const from = Math.max(at, top - rare);
    const use = {};
    let need = -(Number(m.xp) || 0);
    let less = ids.reduce((s, id) => s + (Number(G.itemCount?.(id)) || 0) * (Number(G.expCandyXp?.(id)) || 0), 0);
    let start = Number(m.level) || 1;
    let xp = Number(m.xp) || 0;
    for (let l = start; l < from; l++) need += Number(G.xpForNext?.(l, m)) || 0;
    for (const id of ids) {
      const one = Number(G.expCandyXp?.(id)) || 1;
      const have = Number(G.itemCount?.(id)) || 0;
      less -= have * one;
      const few = Math.ceil((need - less) / one);
      const n = Math.min(have, bigOn ? Math.max(few, Math.floor(need / one)) : few);
      if (n > 0) {
        use[id] = n;
        need -= n * one;
        xp += n * one;
      }
    }
    while (start < top && xp >= (Number(G.xpForNext?.(start, m)) || Infinity)) {
      xp -= Number(G.xpForNext?.(start, m)) || 0;
      start++;
    }
    const last = start < at ? 0 : Math.min(rare, top - start);
    if (last > 0) use[RARE_CANDY] = last;
    return { use, from, start, to: start + last, bigOn };
  }
  function resolveCandyMon(T, w) {
    refreshIsolatedSaveIfNeeded();
    const G = T?.Game;
    if (!G) return null;
    const all = ownMons(T);
    if (!all.length) return null;
    const directUid = w.dataset?.uid || w.querySelector("[data-uid]")?.dataset?.uid;
    if (directUid) {
      const dm = all.find((x) => String(x.uid) === String(directUid));
      if (dm) return dm;
    }
    const wid = dexIdOf(w);
    const wShiny = shinyOfEl(w);
    const wLv = cmaxStartLvOf(w);
    if (_lastClickedUid) {
      const m1 = all.find((x) => String(x.uid) === _lastClickedUid);
      if (m1 && (!wid || Number(m1.id) === wid) && (!wid || !!m1.shiny === wShiny) && (!wLv || Math.abs((Number(m1.level) || 1) - wLv) <= 2)) {
        return m1;
      }
    }
    if (_cardMon && _cardMon.uid && (!wid || Number(_cardMon.id) === wid)) {
      const m2 = all.find((x) => String(x.uid) === String(_cardMon.uid));
      if (m2 && (!wid || !!m2.shiny === wShiny) && (!wLv || Math.abs((Number(m2.level) || 1) - wLv) <= 2)) {
        return m2;
      }
    }
    if (wid) {
      const exact = all.filter((x) => Number(x.id) === wid && !!x.shiny === wShiny && (!wLv || Number(x.level) === wLv));
      if (exact.length === 1) return exact[0];
      if (wLv) {
        const near = all.filter((x) => Number(x.id) === wid && !!x.shiny === wShiny && Math.abs((Number(x.level) || 1) - wLv) <= 2 && (Number(x.level) || 1) < 100);
        if (near.length === 1) return near[0];
        if (near.length > 1) {
          near.sort((a, b) => Math.abs((Number(a.level) || 1) - wLv) - Math.abs((Number(b.level) || 1) - wLv));
          return near[0];
        }
      }
      const unc = all.filter((x) => Number(x.id) === wid && !!x.shiny === wShiny && (Number(x.level) || 1) < 100);
      if (unc.length >= 1) return unc[0];
    }
    const titleTxt = (w.querySelector("h2, h3, .cmax-title, .cmax-name, b")?.textContent || "").trim();
    if (titleTxt) {
      const byName = all.filter((x) => {
        const cn = monName(T, x.id);
        const raw = G.DEX?.[x.id]?.name || "";
        return cn && titleTxt.includes(cn) || raw && titleTxt.includes(raw);
      });
      if (byName.length === 1) return byName[0];
      if (wLv && byName.length > 1) {
        const hit = byName.find((x) => Number(x.level) === wLv);
        if (hit) return hit;
      }
      if (byName.length > 0) return byName.find((x) => (Number(x.level) || 1) < 100) || byName[0];
    }
    return null;
  }
  function candyNow(T, w, row = null) {
    if (!T?.Game) return null;
    const m = resolveCandyMon(T, w);
    if (!m) return null;
    _cardMon = { id: Number(m.id), uid: m.uid };
    const top = typeof T.Game.capFor === "function" ? Number(T.Game.capFor(m)) || 100 : 100;
    const mLv = Number(m.level) || 1;
    const curAt = Number(settings.candyAt) || CANDY_AT_DEF;
    const directLv = row && row.dataset && row.dataset.atLv ? Number(row.dataset.atLv) : NaN;
    const at = Number.isFinite(directLv) && directLv >= mLv && directLv <= top ? Math.round(directLv) : candyLevel(T, m, top, curAt);
    const bigEl = w.querySelector('.cmax-seg [data-big="1"]');
    const bigOverride = bigEl ? bigEl.classList.contains("on") : void 0;
    return Object.assign({ m, top, at }, candyPlan(T, m, top, at, bigOverride));
  }
  function feedCandies(T, p) {
    const G = T.Game;
    const m = p.m;
    const was = Number(m.level) || 1;
    let evolve = null;
    if (typeof G.holdSave === "function") G.holdSave(true);
    try {
      const list = candySizes(T).concat([RARE_CANDY]);
      for (const id of list) {
        if (id === RARE_CANDY && Number(m.level) !== p.start) break;
        const cnt = Number(p.use[id]) || 0;
        for (let k = 0; k < cnt; k++) {
          const got = G.useItem?.(m.uid, id);
          if (!got) break;
          if (got.evolve) evolve = got.evolve;
        }
      }
    } finally {
      if (typeof G.holdSave === "function") G.holdSave(false);
    }
    try {
      G.save?.();
    } catch {
    }
    try {
      T.App?.refresh?.();
    } catch {
    }
    try {
      T.Screens?.adventure?.refreshTeam?.();
    } catch {
    }
    if (Number(m.level) > was && T.UI?.toast) {
      T.UI.toast(`${monName(T, m.id)}\uFF1ALv.${was} \u2192 Lv.${m.level}\uFF08\u8DD1\u7237\u6700\u4F18\u6DF7\u5582\uFF09`, T.UI.monSrc?.(m.id, m.shiny), "reward");
    }
    if (evolve && !m.shiny && (G.levelEvolutions?.(m)?.length || 0) < 2 && !G.evoBlocked?.(m, evolve.to)) {
      const shell = G.evolveMon?.(m.uid, evolve.to);
      if (shell) T.UI?.playEvolution?.({ uid: m.uid, from: shell.from, to: shell.to, done: true, shell });
    }
  }
  async function feedCandiesIsolated(T, w, p) {
    if (_isoCandyBusy) return;
    _isoCandyBusy = true;
    try {
      const rareUse = Number(p.use?.[RARE_CANDY]) || 0;
      if (rareUse <= 0) {
        const sw0 = w.querySelector(".cmax-rare");
        if (sw0 && sw0.getAttribute("aria-checked") === "true") sw0.click();
        await new Promise((r) => setTimeout(r, 30));
        const ok0 = w.querySelector(".modal-actions .gold");
        if (ok0) {
          ok0.setAttribute("data-paoye-pass", "1");
          ok0.click();
        }
        return;
      }
      const order = candySizes(T).concat([RARE_CANDY]);
      const queue = [];
      for (const cid of order) {
        const cnt = Number(p.use?.[cid]) || 0;
        if (cnt > 0) queue.push({ id: cid, src: itemSrc(T, cid), left: cnt });
      }
      w.querySelector(".modal-actions .ghost")?.click();
      let card = null;
      for (let wt = 0; wt < 30; wt++) {
        await new Promise((r) => setTimeout(r, 40));
        card = document.querySelector(".mon-card");
        if (card && card.querySelector(".dc-candies .dc-candy")) break;
      }
      if (!card) return;
      const findBtn = (src) => {
        for (const btn of card.querySelectorAll(".dc-candies .dc-candy")) {
          if (btn.querySelector("img")?.getAttribute("src") === src) return btn;
        }
        return null;
      };
      for (const item of queue) {
        while (item.left > 0) {
          if (!card.isConnected) return;
          const batch = Math.min(item.left, 8);
          for (let bi = 0; bi < batch; bi++) {
            const btn = findBtn(item.src);
            if (!btn || btn.disabled) {
              item.left = 0;
              break;
            }
            btn.click();
            item.left--;
          }
          if (item.left > 0) await new Promise((r) => requestAnimationFrame(r));
        }
      }
      await new Promise((r) => setTimeout(r, 80));
      refreshIsolatedSaveIfNeeded();
    } finally {
      _isoCandyBusy = false;
    }
  }
  function paintCandies(T, w, row) {
    const p = candyNow(T, w, row);
    const put = (el, s) => {
      if (el && el.textContent !== s) el.textContent = s;
    };
    const rangeRow = row.querySelector(".paoye-cm-r");
    if (rangeRow) rangeRow.hidden = !p;
    const curAt = Number(settings.candyAt) || CANDY_AT_DEF;
    const rareCnt = p ? Number(p.use?.[RARE_CANDY]) || 0 : 0;
    const effAt = p ? p.from > p.at && rareCnt > 0 ? p.from : p.at : 1;
    put(
      row.querySelector(".paoye-cm-title"),
      !p ? "\u795E\u5947\u7CD6\u679C\u6700\u4F18\u8D77\u5582\u7EBF" : effAt < p.top ? `\u667A\u80FD\u6DF7\u5582 \xB7 Lv.${effAt} \u8D77\u5207\u795E\u5947\u7CD6${rareCnt > 0 ? `\uFF08\xD7${rareCnt}\uFF09` : ""}` : "\u5F53\u524D\u5168\u90E8\u7528\u7ECF\u9A8C\u7CD6\uFF08\u4E0D\u8017\u795E\u5947\u7CD6\uFF09"
    );
    const hasDirect = !!(row.dataset && row.dataset.atLv);
    row.querySelectorAll("[data-pd-preset]").forEach((btn) => {
      const v = Number(btn.dataset.pdPreset);
      const active = v >= 999 ? !!(p && effAt >= p.top) : !hasDirect && Math.abs(curAt - v) < 0.05;
      btn.classList.toggle("is-active", active);
    });
    const note = row.querySelector(".paoye-cm-note");
    const sz = candySizes(T);
    const bigImg = sz.length ? `<img src="${escHtml(itemSrc(T, sz[0]))}" alt="">` : "\u7279\u5927\u7CD6";
    const nTxt = +curAt.toPrecision(2);
    let html = "";
    if (!p) {
      html = "\u8BF7\u4ECE\u5B9D\u53EF\u68A6\u8BE6\u60C5\u5361\u8FDB\u5165\u4EE5\u542F\u7528\u6700\u4F18\u6DF7\u5582\u3002";
    } else if (p.start < p.at) {
      html = `\u7ECF\u9A8C\u7CD6\u5E93\u5B58\u4E0D\u8DB3\uFF0C\u4EC5\u591F\u5148\u5582\u5230 Lv.${p.start}\uFF08\u6682\u4E0D\u52A8\u795E\u5947\u7CD6\u679C\uFF09\u3002`;
    } else if (rareCnt > 0 && p.from > p.at) {
      html = `\u795E\u5947\u7CD6\u679C\u4EC5\u591F\u6700\u540E <b>${rareCnt}</b> \u7EA7\uFF0C\u5C06\u5148\u7528\u7ECF\u9A8C\u7CD6\u5582\u5230 Lv.${p.start}\uFF08\u70B9 + \u6216\u53F3\u62D6\u53EF\u51CF\u81F3 ${Math.max(0, rareCnt - 1)} \u9897\uFF09\u3002`;
    } else if (effAt >= p.top) {
      html = `\u5168\u90E8\u7528\u7ECF\u9A8C\u7CD6\u5582\u81F3 Lv.${p.to}\uFF08\u4E0D\u6D88\u8017\u795E\u5947\u7CD6\u679C\uFF09\u3002`;
    } else if (effAt === Number(p.m.level)) {
      html = `Lv.${p.m.level}\u2192${p.to} \u5168\u5582\u795E\u5947\u7CD6 \xD7<b>${rareCnt}</b> \u6700\u7701\u7ECF\u9A8C\u7CD6\u3002`;
    } else {
      html = `Lv.${p.m.level}\u2192${p.start} \u7ECF\u9A8C\u7CD6 \xB7 Lv.${p.start}\u2192${p.to} \u795E\u5947\u7CD6 \xD7<b>${rareCnt}</b>\uFF08\u5355\u7EA7 \u2265${nTxt} \u9897 ${bigImg} \u5207\u795E\u5947\u7CD6\uFF0C\u7EFF\u533A 3~8 \u9897\u6700\u5212\u7B97\uFF09`;
    }
    if (isIsolatedMode() && p) {
      const totClicks = Object.values(p.use || {}).reduce((s, v) => s + (Number(v) || 0), 0);
      html += ` \xB7 \u70B9\u300C\u5582\u7CD6\u679C\u300D\u81EA\u52A8\u6309\u6B64\u65B9\u6848\u6DF7\u5582${totClicks > 120 && !p.bigOn ? "\uFF08\u5EFA\u8BAE\u5207\u300C\u5148\u7528\u5927\u7684\u300D\u66F4\u5FEB\uFF09" : ""}`;
    }
    if (note && note.dataset.state !== html) {
      note.dataset.state = html;
      note.innerHTML = html;
    }
    if (!p) return;
    const { m, top, to, use } = p;
    const mLv = Number(m.level) || 1;
    const pos = (l) => `${(100 * (l - mLv) / Math.max(1, top - mLv)).toFixed(2)}%`;
    const bar = row.querySelector(".paoye-cm-t");
    const input = row.querySelector(".paoye-cm-range");
    const best = candyLevel(T, m, top, CANDY_AT_DEF);
    if (bar) {
      bar.style.setProperty("--pm-at", pos(effAt));
      bar.style.setProperty("--pm-best", pos(best));
      bar.style.setProperty("--pm-lo", pos(candyLevel(T, m, top, CANDY_ZONE[0])));
      bar.style.setProperty("--pm-hi", pos(candyLevel(T, m, top, CANDY_ZONE[1])));
    }
    if (input) {
      input.min = String(mLv);
      input.max = String(top);
      if (row.dataset.dragging !== "1" && Number(input.value) !== effAt) {
        input.value = String(effAt);
      }
    }
    row.dataset.effAt = String(effAt);
    const allIds = sz.concat([RARE_CANDY]);
    w.querySelectorAll(".cmax-list .dc-candy").forEach((cell) => {
      const src = cell.querySelector("img")?.getAttribute("src") || "";
      const matched = allIds.find((id) => itemSrc(T, id) === src || src.endsWith(`/${id}.png`));
      const n = matched && use[matched] || 0;
      cell.classList.toggle("on", n > 0);
      put(cell.querySelector("span"), n ? `\u2212${n < 1e3 ? n : `${+(n / 1e3).toFixed(1)}k`}` : "\u2014");
    });
    put(w.querySelector(".cmax-to"), String(to));
    const up = w.querySelector(".lvlup-banner");
    if (up) put(up, up.textContent.replace(/\d+/, String(to)));
    w.classList.toggle("up", to > mLv);
    const okBtn = w.querySelector(".modal-actions .gold");
    if (okBtn) okBtn.disabled = to <= mLv;
  }
  function buildCandyRow(T, w, sw) {
    const row = document.createElement("div");
    row.className = "pd-nw-root paoye-cm";
    row.dataset.pdVer = "3.3";
    row.setAttribute("data-pd-theme", resolveEffectiveTheme());
    row.innerHTML = `
    <div class="paoye-cm-h">
      <b class="paoye-cm-title"></b>
      <div class="pd-seg paoye-cm-presets">
        <button type="button" data-pd-preset="3">\u6025\u51B2(3)</button>
        <button type="button" data-pd-preset="5">\u63A8\u8350(5)</button>
        <button type="button" data-pd-preset="8">\u7701\u7CD6(8)</button>
        <button type="button" data-pd-preset="999">\u5168\u7ECF\u9A8C</button>
      </div>
    </div>
    <div class="paoye-cm-r">
      <button type="button" class="paoye-cm-step" data-pd-step="-1" aria-label="\u51CF\u4E00\u7EA7">\u2212</button>
      <div class="paoye-cm-t">
        <div class="paoye-cm-bar"><i class="paoye-cm-zone"></i><i class="paoye-cm-rare"></i><i class="paoye-cm-best"></i></div>
        <input class="paoye-cm-range" type="range" step="1">
      </div>
      <button type="button" class="paoye-cm-step" data-pd-step="1" aria-label="\u52A0\u4E00\u7EA7">+</button>
    </div>
    <small class="paoye-cm-note"></small>`;
    const input = row.querySelector(".paoye-cm-range");
    const applyAtLevel = (nextLv, persist) => {
      const p = candyNow(T, w, row);
      if (!p) return;
      const mLv = Number(p.m.level) || 1;
      const rareHave = typeof T.Game?.itemCount === "function" ? Number(T.Game.itemCount(RARE_CANDY)) || 0 : 0;
      const minEffLv = rareHave > 0 ? Math.max(mLv, p.top - rareHave) : mLv;
      let clamped = Math.max(mLv, Math.min(p.top, Math.round(nextLv)));
      if (persist && rareHave > 0 && clamped < minEffLv) clamped = minEffLv;
      row.dataset.atLv = String(clamped);
      const nextAt = clamped >= p.top ? 999 : candyDrag(T, p.m, p.top, clamped);
      if (persist) updateSettings({ candyAt: nextAt });
      else settings.candyAt = nextAt;
      paintCandies(T, w, row);
    };
    const startDrag = () => {
      row.dataset.dragging = "1";
    };
    const endDrag = () => {
      delete row.dataset.dragging;
    };
    input.addEventListener("pointerdown", startDrag);
    input.addEventListener("touchstart", startDrag, { passive: true });
    input.addEventListener("pointerup", endDrag);
    input.addEventListener("pointercancel", endDrag);
    input.addEventListener("touchend", endDrag);
    input.addEventListener("input", () => applyAtLevel(Number(input.value) || 1, false));
    input.addEventListener("change", () => {
      endDrag();
      applyAtLevel(Number(input.value) || 1, true);
    });
    row.querySelectorAll("[data-pd-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = candyNow(T, w, row);
        if (!p) return;
        const baseLv = Number(row.dataset.effAt) || p.at;
        applyAtLevel(baseLv + Number(btn.dataset.pdStep), true);
      });
    });
    row.querySelectorAll("[data-pd-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = Number(btn.dataset.pdPreset) || CANDY_AT_DEF;
        delete row.dataset.atLv;
        updateSettings({ candyAt: v });
        paintCandies(T, w, row);
      });
    });
    if (sw && sw.parentNode) sw.after(row);
    else {
      const anchor = w.querySelector(".cmax-actions, .modal-actions, footer") || null;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(row, anchor);
      else w.appendChild(row);
    }
    w.addEventListener("click", (ev) => {
      const t = ev && ev.target;
      if (t && t.closest && (t.closest(".cmax-seg") || t.closest(".cmax-rare"))) {
        setTimeout(() => {
          const curSw = w.querySelector(".cmax-rare");
          const onNow = !curSw || curSw.getAttribute("aria-checked") === "true";
          row.hidden = !onNow;
          if (onNow) paintCandies(T, w, row);
        }, 0);
      }
    }, false);
    w.addEventListener("click", (e) => {
      const okEl = e.target && e.target.closest && e.target.closest(".modal-actions .gold");
      if (!okEl || okEl.getAttribute("data-paoye-pass") === "1") return;
      const p = !row.hidden && candyNow(T, w, row);
      if (!p) return;
      e.stopPropagation();
      e.preventDefault();
      if (isIsolatedMode()) {
        feedCandiesIsolated(T, w, p);
        return;
      }
      feedCandies(T, p);
      w.querySelector(".modal-actions .ghost")?.click();
    }, true);
    return row;
  }
  function enhanceCandyModal(modal) {
    const T = getApi();
    if (!T?.Game || !modal) return;
    const sw = modal.querySelector(".cmax-rare");
    const on = !sw || sw.getAttribute("aria-checked") === "true";
    const allRows = Array.from(modal.querySelectorAll(".paoye-cm"));
    let row = null;
    for (const r of allRows) {
      if (r.dataset.pdVer === "3.3" && !row) row = r;
      else r.remove();
    }
    if (!row) {
      if (!on) return;
      row = buildCandyRow(T, modal, sw);
    }
    row.hidden = !on;
    if (on && row.dataset.dragging !== "1") paintCandies(T, modal, row);
  }
  function resolveTasteTarget(T, modal) {
    const all = ownMons(T);
    const wid = dexIdOf(modal);
    if (_cardMon) {
      const byCard = _cardMon.uid ? all.find((x) => String(x.uid) === String(_cardMon.uid)) : null;
      if (byCard && (!wid || Number(byCard.id) === wid)) return { id: Number(byCard.id), mon: byCard };
    }
    if (_lastClickedUid) {
      const byClick = all.find((x) => String(x.uid) === _lastClickedUid);
      if (byClick && (!wid || Number(byClick.id) === wid)) return { id: Number(byClick.id), mon: byClick };
    }
    if (wid) {
      const wShiny = shinyOfEl(modal);
      const hit = all.find((x) => Number(x.id) === wid && !!x.shiny === wShiny) || all.find((x) => Number(x.id) === wid);
      return { id: wid, mon: hit || null };
    }
    if (_cardMon && _cardMon.id) return { id: Number(_cardMon.id), mon: null };
    return null;
  }
  function renderTasteHost(T, host, id, mon, wantLike, wantDislike) {
    const rec = recommendTasteForMon(T, mon || id);
    const wLike = wantLike !== void 0 ? wantLike : rec.like;
    const wDislike = wantDislike !== void 0 ? wantDislike : rec.dislike;
    const pred = mon ? predictTasteRerolls(T, mon, { wantLike: wLike, wantDislike: wDislike, lookAhead: TASTE_LOOK }) : null;
    const cur = getCurrentTaste(mon);
    let nowMsg = "";
    if (mon && cur.curDislike === rec.dislike) {
      nowMsg = cur.upMap?.[rec.like] > 0 ? "\u5F53\u524D\u5DF2\u662F\u63A8\u8350\u53CC\u547D\u4E2D\u53E3\u5473\uFF0C\u4E0D\u5FC5\u7EE7\u7EED\u91CD\u62BD\uFF01" : "\u8BA8\u538C\u9879\u5DF2\u7B26\u5408\u63A8\u8350\uFF0C\u53EF\u76F4\u63A5\u7528\u7EAF\u8272\u65B9\u5757\u5B9A\u5411\u5582\u6EE1\u3002";
    }
    const curDesc = mon ? `\u5F53\u524D\uFF1A\u5DF2\u5582 ${cur.fed}/25 \xB7 \u559C ${cur.curLike ? TASTE_SHORT_CN[cur.curLike] : "\u672A\u5B9A"} / \u538C ${cur.curDislike ? TASTE_SHORT_CN[cur.curDislike] : "\u672A\u5B9A"}` : "\u672A\u5B9A\u4F4D\u5230\u552F\u4E00\u4E2A\u4F53\uFF0C\u4EC5\u5C55\u793A\u653B\u7565\u63A8\u8350";
    const likeOpts = `<option value="">\u4EFB\u610F\u559C\u7231</option>` + TASTE_KEYS.map((k) => `<option value="${k}" ${wLike === k ? "selected" : ""}>\u559C ${TASTE_SHORT_CN[k]}</option>`).join("");
    const disOpts = `<option value="">\u4EFB\u610F\u8BA8\u538C</option>` + TASTE_KEYS.map((k) => `<option value="${k}" ${wDislike === k ? "selected" : ""}>\u538C ${TASTE_SHORT_CN[k]}</option>`).join("");
    const drawsHtml = pred && pred.draws.length ? `<div class="paoye-gt-ds">${pred.draws.slice(0, 10).map((d) => {
      const cls = d.both ? " both" : d.hate ? " hate" : "";
      const title = `\u7B2C ${d.step} \u9897\uFF1A\u559C${TASTE_STAT_CN[d.like]}(${TASTE_FLAVOR_CN[d.like]}) / \u538C${TASTE_STAT_CN[d.dislike]}(${TASTE_FLAVOR_CN[d.dislike]})${d.trimName ? ` \xB7 ${d.trimName}` : ""}`;
      return `<div class="paoye-gt-d${cls}" title="${escHtml(title)}">
          <span class="n">#${d.step}</span>
          <span class="paoye-gt-up">\u2191${TASTE_STAT_CN[d.like]}</span>
          <span class="paoye-gt-dn">\u2193${TASTE_STAT_CN[d.dislike]}</span>
        </div>`;
    }).join("")}</div>
      <div class="paoye-gt-sum">
        <span>\u{1F7E2} \u8BA8\u538C\u547D\u4E2D\uFF1A<b>${pred.hateAt ? `\u7B2C ${pred.hateAt} \u9897` : `${TASTE_LOOK} \u9897\u5185\u65E0`}</b></span>
        <span>\u{1F7E1} \u53CC\u547D\u4E2D\uFF1A<b>${pred.bothAt ? `\u7B2C ${pred.bothAt} \u9897` : `${TASTE_LOOK} \u9897\u5185\u65E0`}</b></span>
      </div>` : `<div class="paoye-gt-muted">${mon ? "\u5F53\u524D\u73AF\u5883\u6682\u65E0\u5F69\u8679\u65B9\u5757\u786E\u5B9A\u6027\u5E8F\u5217" : "\u672A\u80FD\u5B9A\u4F4D\u552F\u4E00\u5B9D\u53EF\u68A6\u4E2A\u4F53\uFF08\u8BF7\u4ECE\u7CBE\u7075\u8BE6\u60C5\u5361\u70B9\u5165\uFF09"}</div>`;
    host.innerHTML = `
    <div class="paoye-gt">
      <div class="paoye-gt-h">
        <span>\u2726 \u8DD1\u7237\u53E3\u5473\u6307\u5357 \xB7 ${escHtml(monName(T, id))}</span>
        <span>\u524D\u77BB ${TASTE_LOOK} \u62BD</span>
      </div>
      <div class="paoye-gt-rec">
        <div><b>${escHtml(rec.role)}</b> \xB7 \u63A8\u8350 <span class="paoye-gt-up">\u559C ${TASTE_SHORT_CN[rec.like]}</span> / <span class="paoye-gt-dn">\u538C ${TASTE_SHORT_CN[rec.dislike]}</span>${rec.sub ? ` \xB7 \u6B21\u9009 ${TASTE_STAT_CN[rec.sub]}` : ""}</div>
        <div class="paoye-gt-muted">${escHtml(curDesc)}</div>
        ${nowMsg ? `<div class="paoye-gt-now">\u2605 ${escHtml(nowMsg)}</div>` : ""}
      </div>
      <div class="paoye-gt-ctl">
        <select class="paoye-gt-sel" data-pd-gt="like">${likeOpts}</select>
        <select class="paoye-gt-sel" data-pd-gt="dislike">${disOpts}</select>
      </div>
      ${drawsHtml}
    </div>`;
    const selLike = host.querySelector('[data-pd-gt="like"]');
    const selDis = host.querySelector('[data-pd-gt="dislike"]');
    const onChange = () => {
      host.dataset.wLike = selLike ? selLike.value : "";
      host.dataset.wDislike = selDis ? selDis.value : "";
      renderTasteHost(T, host, id, mon, host.dataset.wLike, host.dataset.wDislike);
    };
    selLike?.addEventListener("change", onChange);
    selDis?.addEventListener("change", onChange);
  }
  function enhanceTasteModal(modal) {
    const T = getApi();
    if (!T?.Game || !modal) return;
    const tbody = modal.querySelector(".modal-body") || modal;
    const target = resolveTasteTarget(T, modal);
    if (!target || !target.id) return;
    const { id, mon } = target;
    const cur = getCurrentTaste(mon);
    const stKey = [id, mon?.uid || "", mon?.td || 0, cur.curDislike || "", Object.keys(cur.upMap || {}).join(","), cur.fed].join("|");
    let host = tbody.querySelector(".paoye-gt-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "pd-nw-root paoye-gt-host";
      host.setAttribute("data-pd-theme", resolveEffectiveTheme());
      tbody.appendChild(host);
    }
    if (host.dataset.state !== stKey) {
      host.dataset.state = stKey;
      const wLike = "wLike" in host.dataset ? host.dataset.wLike : void 0;
      const wDislike = "wDislike" in host.dataset ? host.dataset.wDislike : void 0;
      renderTasteHost(T, host, id, mon, wLike, wDislike);
    }
  }
  function castHasUnverifiedLend(T, S, adv) {
    try {
      let uids = [];
      const evT = S && S.eventTeams || {};
      const z = adv && adv.zone, v = adv && adv.event, tw = adv && adv.tower;
      if (z) {
        const k1 = "zone:" + z.id, k2 = z.foe ? "zone:" + z.foe : "";
        if (Array.isArray(evT[k1]) && evT[k1].length) uids = evT[k1];
        else if (k2 && Array.isArray(evT[k2]) && evT[k2].length) uids = evT[k2];
      } else if (v && v.raid) {
        const rk0 = typeof T.Raids?.teamKey === "function" ? T.Raids.teamKey(v.reg) : "";
        const rk1 = "raid:" + v.reg, rk2 = "raid:" + v.id;
        if (rk0 && Array.isArray(evT[rk0]) && evT[rk0].length) uids = evT[rk0];
        else if (Array.isArray(evT[rk1]) && evT[rk1].length) uids = evT[rk1];
        else if (Array.isArray(evT[rk2]) && evT[rk2].length) uids = evT[rk2];
      } else if (tw) {
        const tk = tw.kind || "tower";
        const rn = S && S[tk] && S[tk].run;
        if (rn && Array.isArray(rn.team)) uids = rn.team;
      }
      if (!uids.length && T.Game && typeof T.Game.activeTeam === "function") {
        try {
          uids = T.Game.activeTeam() || [];
        } catch {
        }
      }
      if (!uids.length && Array.isArray(S && S.team)) uids = S.team;
      const lends = (uids || []).filter((u) => typeof u === "string" && u.startsWith("f:"));
      if (!lends.length) return false;
      const FL = T.FriendLend;
      if (!FL || typeof FL.mon !== "function") return true;
      for (let i = 0; i < lends.length; i++) {
        let fm = null;
        try {
          fm = FL.mon(lends[i]);
        } catch {
          fm = null;
        }
        if (!fm) return true;
      }
      return false;
    } catch {
      return false;
    }
  }
  function castTargetOf(T) {
    const S = T?.Game?.S, adv = S && S.adv;
    if (!adv || adv.pending) return null;
    if (Array.isArray(adv.nodes) && !adv.nodes.length && !adv.tower && !adv.zone && !adv.event) return null;
    const unverifiedLend = castHasUnverifiedLend(T, S, adv);
    const z = adv.zone, v = adv.event, tw = adv.tower;
    if (tw) {
      const kind = tw.kind || "tower";
      const run = S[kind] && S[kind].run;
      if (!run) return null;
      if (kind === "tower" && typeof T.Tower?.weekKey === "function" && run.week && run.week !== T.Tower.weekKey()) {
        return null;
      }
      return {
        kind: "run",
        run: kind,
        unverifiedLend,
        label: kind === "candy" ? "\u7CD6\u679C\u5DE5\u5382" : "\u5BF9\u6218\u5854",
        ends: kind === "tower" && T.Tower?.weekEnds ? T.Tower.weekEnds() : Infinity
      };
    }
    if (v && v.raid && !v.fete && !(S.raids && S.raids.done && S.raids.done[`${v.reg}|${v.date}`])) {
      const rid = T.Raids?.formOf ? T.Raids.formOf(v.id, v.reg, v.date) : v.id;
      return {
        kind: "catch",
        id: rid,
        shiny: true,
        unverifiedLend,
        label: `${monName(T, rid)} \u2726\u56E2\u6218`,
        ends: T.Raids?.dateKey && v.date === T.Raids.dateKey() && T.Raids?.nextDay ? T.Raids.nextDay() : Infinity
      };
    }
    if (!z) {
      const metRoam = adv.battle?.roam ? adv.battle?.foe?.id || Number(adv.battle.roam) || 0 : 0;
      const nodeRoam = !metRoam && Array.isArray(adv.nodes) ? adv.nodes.find((n) => n?.roamer && !(S.roam?.caught || []).includes(n.roamer))?.roamer || 0 : 0;
      const roamId = metRoam || nodeRoam;
      if (roamId) {
        return {
          kind: metRoam ? "catch" : "roam",
          id: roamId,
          shut: true,
          unverifiedLend,
          label: `${monName(T, roamId)} \u6E38\u8D70\u6355\u83B7`,
          ends: Infinity
        };
      }
      return null;
    }
    const zone = T.LegendZones?.get ? T.LegendZones.get(z.id) : null;
    if (!zone || z.won || z.riddle) return null;
    let megaWeekRolled = false;
    if (zone.mega) {
      const MR = T.MegaRaid;
      if (MR && typeof MR.closed === "function" && MR.closed()) return null;
      if (z.mcap && MR && typeof MR.capDone === "function" && MR.capDone(z.id)) return null;
      if (!z.mcap && z.chroma && T.LegendZones?.chromaStage?.(z.id) !== 2) return null;
      if (MR && typeof MR.weekKey === "function" && S.lastTick) {
        try {
          if (MR.weekKey() !== MR.weekKey(S.lastTick)) megaWeekRolled = true;
        } catch {
        }
      }
      const curBoss = resolveMegaRaidBoss(T);
      if (curBoss && curBoss !== Number(z.id)) megaWeekRolled = true;
      if (!curBoss && MR && typeof MR.loadWeek === "function") {
        hydrateDailyCloudMeta(T).catch(() => {
        });
      }
    }
    if (z.mch) {
      return {
        kind: "gem",
        id: z.foe || zone.boss || z.id,
        unverifiedLend,
        label: "\u7AE0\u8282 Mega \u77F3\u56E2\u6218",
        ends: Infinity
      };
    }
    const star = (Number(z.chroma) || 0) >= 1;
    if (z.elite && !star && !z.mcap) return null;
    const fid = z.foe || z.id;
    const labelSuffix = star ? " \u2726\u5F02\u8272" : z.mcap ? " \u8D85\u7EA7\u56E2\u6218\u6293\u6355" : " \u6355\u83B7";
    let ends = Infinity;
    if (zone.mega && T.MegaRaid?.weekEnds) ends = T.MegaRaid.weekEnds();
    else if (zone.wb) {
      try {
        const ws = T.WorldBoss?.state?.();
        if (ws?.phase === "capture" && ws.captureEnd) ends = Number(ws.captureEnd);
      } catch {
      }
    } else if (Array.isArray(zone.forms) && fid !== zone.forms[0] && T.Tower?.weekEnds) {
      ends = T.Tower.weekEnds();
    }
    return {
      kind: "catch",
      id: fid,
      shiny: star,
      shut: megaWeekRolled,
      unverifiedLend,
      label: `${monName(T, fid)}${labelSuffix}`,
      ends
    };
  }
  function floorRest(T, kind, state) {
    const rec = state[kind], candy = kind === "candy";
    state[kind] = Object.assign({}, rec, { run: candy ? { mons: [] } : null });
    try {
      (candy ? T.CandyRun : T.Tower)?.finish?.();
    } finally {
      state[kind] = rec;
    }
  }
  function fmtCastSpan(sec) {
    const s = Math.max(0, Math.round(sec));
    if (s < 60) return `${s} \u79D2`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} \u5206\u949F`;
    const h = Math.floor(m / 60);
    const rm = m % 60;
    return rm ? `${h} \u5C0F\u65F6 ${rm} \u5206` : `${h} \u5C0F\u65F6`;
  }
  function fmtWallHM(ms) {
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  async function runOfflineCast(T, c, saveClone) {
    await Promise.resolve();
    const G = T?.Game, C = T?.CONFIG;
    const castPort = getCastPort(T);
    if (!G || !C || !castPort || !castPort.away) {
      if (_castState === c) {
        c.out = { end: "failed", steps: 0 };
        setTimeout(enhanceTitleForecast, 0);
      }
      return;
    }
    const maxSteps = Math.ceil((C.OFFLINE_MAX_MS || 432e5) / c.every);
    const dice = G.awayDice(c.last);
    let run = null, done = false;
    const rest = () => {
      if (c.run) floorRest(T, c.run, saveClone);
    };
    try {
      while (!done && _castState === c) {
        G.sandbox(saveClone, () => {
          G.setDice(dice);
          try {
            rest();
            if (!run) run = castPort.away(saveClone.adv, c.from, c.every, maxSteps, c.late ? 12e4 : 0);
            done = run.run(Date.now() + (document.hidden ? 120 : 50));
          } finally {
            G.setDice(null);
            if (typeof G.setClock === "function") G.setClock(null);
            rest();
          }
        });
        if (!done) await new Promise((r) => setTimeout(r, 0));
      }
      if (done && _castState === c) {
        c.out = run.out;
        setTimeout(enhanceTitleForecast, 0);
      }
    } catch {
      if (_castState === c) {
        c.out = { end: "failed", steps: 0 };
        setTimeout(enhanceTitleForecast, 0);
      }
    }
  }
  function stopTitleHeartbeat() {
    if (_titleHeartbeat) {
      clearInterval(_titleHeartbeat);
      _titleHeartbeat = null;
    }
  }
  function enhanceTitleForecast() {
    const host = document.querySelector(".title-fx, #title-screen, .title-wrap");
    if (!host) {
      _castState = null;
      stopTitleHeartbeat();
      return;
    }
    if (!_titleHeartbeat) {
      _titleHeartbeat = setInterval(() => {
        if (!document.querySelector(".title-fx, #title-screen, .title-wrap")) {
          stopTitleHeartbeat();
          return;
        }
        enhanceTitleForecast();
      }, 1e3);
    }
    if (isIsolatedMode()) refreshIsolatedSaveIfNeeded();
    const T = getApi();
    if (!T?.Game?.S) return;
    const clockReady = !T.Clock || isIsolatedMode() || !!(T.Clock.sure || T.Clock.kept);
    const cloudBusy = !isIsolatedMode() && !!T.Cloud?.checking;
    const S = T.Game.S, C = T.CONFIG;
    const last = Math.round(Number(S.lastTick) || 0);
    const at = last > 0 && C && T.Adventure ? castTargetOf(T) : null;
    const wild = predictWildShiny(T);
    if (!at && (!wild || wild.curNext == null)) return;
    let targetMeta = null;
    if (at) {
      const every = (C.ACTION_MS || 900) / Math.max(
        typeof T.Adventure.speed === "function" ? T.Adventure.speed() : 1,
        (C.ACTION_MS || 900) / (C.OFFLINE_STEP_MS || C.ACTION_MS || 900)
      );
      const now = T.Clock && typeof T.Clock.steady === "function" && clockReady ? Number(T.Clock.steady()) : getClockNow(T);
      const maxOff = Number(C.OFFLINE_MAX_MS) || 432e5;
      const late = Math.max(0, now - last - maxOff);
      const raidJoinUids = S.adv?.event?.raid && typeof T.Raids?.teamKey === "function" ? (S.eventTeams?.[T.Raids.teamKey(S.adv.event.reg)] || []).filter((u) => typeof u === "string" && u.startsWith("f:")) : [];
      const key = JSON.stringify([
        last,
        at.kind,
        at.id || at.run,
        at.shut ? 1 : 0,
        at.unverifiedLend ? 1 : 0,
        S.adv?.battle?.turn || 0,
        raidJoinUids,
        S.roam?.at || null,
        late > 0 ? 1 : 0,
        clockReady ? 1 : 0,
        cloudBusy ? 1 : 0
      ]);
      if (!cloudBusy && clockReady && (!_castState || _castState.key !== key)) {
        _castState = Object.assign({}, at, {
          key,
          last,
          late,
          from: last + late,
          every,
          until: Math.min(late ? Infinity : last + maxOff - CAST_SPARE, at.ends),
          out: at.shut ? { end: "shut", steps: 0 } : at.unverifiedLend ? { end: "lend-skip", steps: 0 } : null
        });
        if (!at.shut && !at.unverifiedLend) {
          try {
            const saveClone = JSON.parse(JSON.stringify(S));
            if (at.run === "tower" && saveClone.tower?.run) {
              saveClone.tower.best = { week: saveClone.tower.run.week, floor: 999999, ms: 0 };
            }
            runOfflineCast(T, _castState, saveClone);
          } catch {
            _castState.out = { end: "failed", steps: 0 };
          }
        }
      }
      const c = _castState || at, o = _castState?.out || null;
      let mainTxt = cloudBusy ? "\u6B63\u5728\u540C\u6B65\u4E91\u7AEF\u5B58\u6863\u2026" : !clockReady ? "\u6B63\u5728\u6821\u51C6\u670D\u52A1\u5668\u65F6\u949F\u2026" : "\u6B63\u5728\u63A8\u6F14\u79BB\u7EBF\u51FA\u8D27\u65F6\u95F4\u2026";
      let subTxt = isIsolatedMode() ? "\u57FA\u4E8E\u672C\u673A\u7F13\u5B58\u5B58\u6863\u79BB\u7EBF\u968F\u673A\u6D41\u63A8\u6F14" : "\u57FA\u4E8E\u5F53\u524D\u5B58\u6863\u79BB\u7EBF\u968F\u673A\u6D41\u7CBE\u786E\u8BA1\u7B97";
      let badgeTxt = "\u63A8\u6F14\u4E2D";
      let badgeCls = "pd-badge-accent";
      if (o) {
        const endMs = c.from + o.steps * c.every;
        const atMs = Math.max(endMs, c.last + CAST_LEAST) + CAST_SPARE;
        const leftMs = c.late ? 0 : atMs - now;
        const hours = Math.round(maxOff / 36e5);
        const isoNote = isIsolatedMode() ? " \xB7 \u672C\u5730\u5B58\u6863\u63A8\u6F14" : "";
        if (o.end === "lend-skip") {
          badgeTxt = "\u542B\u501F\u7528";
          badgeCls = "pd-badge-warn";
          mainTxt = "\u542B\u597D\u53CB\u52A9\u6218\uFF0C\u6682\u4E0D\u505A\u6807\u9898\u9875\u5FC5\u51FA\u5224\u5B9A";
          subTxt = "\u70B9\u300C\u7EE7\u7EED\u300D\u540E\u6E38\u620F\u624D\u4F1A\u52A0\u8F7D\u597D\u53CB\u5B8C\u6574\u5C5E\u6027\uFF0C\u8BF7\u4EE5\u5B9E\u9645\u7ED3\u7B97\u4E3A\u51C6";
        } else if (o.end === "tie") {
          badgeTxt = "\u540C\u901F\u5206\u652F";
          badgeCls = "pd-badge-warn";
          mainTxt = "\u5B58\u5728\u540C\u901F\u968F\u673A\u5206\u652F\uFF0C\u65E0\u6CD5\u63D0\u524D\u9501\u5B9A\u51FA\u8D27\u65F6\u95F4";
          subTxt = "\u5EFA\u8BAE\u70B9\u300C\u7EE7\u7EED\u300D\u8FDB\u5165\u6E38\u620F\u89C2\u5BDF\u5B9E\u9645\u8FDB\u5EA6";
        } else if (o.end === "caught" && atMs < c.until) {
          const targetVerb = c.kind === "gem" ? "\u6389\u843D Mega \u77F3" : "\u6210\u529F\u6355\u83B7";
          if (leftMs > 0) {
            const hitWall = Math.ceil((Date.now() + leftMs) / 6e4) * 6e4;
            badgeTxt = `\u7EA6 ${fmtWallHM(hitWall)}`;
            badgeCls = "pd-badge-good";
            mainTxt = `\u9884\u8BA1 ${fmtWallHM(hitWall)} \u8D77\u8FDB\u5165\u5373\u53EF${targetVerb}`;
            subTxt = `\u8FD8\u9700\u79BB\u7EBF\u7B49\u5F85\u7EA6 ${fmtCastSpan(leftMs / 1e3)}${c.until < Infinity ? ` \xB7 \u6700\u665A ${fmtWallHM(Date.now() + c.until - now)} \u524D\u8FDB\u5165` : ""}${isoNote}`;
          } else {
            badgeTxt = "\u2713 \u73B0\u53EF\u9886\u53D6";
            badgeCls = "pd-badge-good";
            mainTxt = `\u2713 \u73B0\u5728\u70B9\u300C\u7EE7\u7EED\u300D\u5373\u53EF\u7ACB\u523B${targetVerb}\uFF01`;
            subTxt = `${c.until < Infinity ? `\u8BF7\u5728 ${fmtWallHM(Date.now() + c.until - now)} \u524D\u8FDB\u5165` : "\u79BB\u7EBF\u7ED3\u679C\u5DF2\u547D\u4E2D\uFF0C\u76F4\u63A5\u8FDB\u6E38\u620F\u9886\u53D6"}${isoNote}`;
          }
        } else if (o.end === "over") {
          if (leftMs > 0) {
            const overWall = Math.ceil((Date.now() + leftMs) / 6e4) * 6e4;
            badgeTxt = `\u7EA6 ${fmtWallHM(overWall)}`;
            badgeCls = "pd-badge-accent";
            mainTxt = `\u9884\u8BA1 ${fmtWallHM(overWall)} \u7ED3\u675F\uFF08\u62B5\u8FBE\u7B2C ${o.floor} \u5C42\uFF09`;
            subTxt = `\u8FD8\u9700\u7EA6 ${fmtCastSpan(leftMs / 1e3)}${isoNote}`;
          } else {
            badgeTxt = "\u2713 \u5DF2\u7ED3\u675F";
            badgeCls = "pd-badge-good";
            mainTxt = `\u672C\u8F6E\u5DF2\u7ED3\u675F\uFF08\u7B2C ${o.floor} \u5C42\uFF09\uFF0C\u70B9\u300C\u7EE7\u7EED\u300D\u7ED3\u7B97`;
            subTxt = "\u79BB\u7EBF\u6302\u673A\u5DF2\u8DD1\u5B8C";
          }
        } else if (o.end === "shut") {
          badgeTxt = "\u7A97\u53E3\u5173\u95ED";
          badgeCls = "pd-badge-warn";
          mainTxt = "\u672C\u6B21\u79BB\u7EBF\u7A97\u53E3\u5DF2\u5173\u95ED";
          subTxt = "\u70B9\u300C\u7EE7\u7EED\u300D\u8FDB\u5165\u6E38\u620F";
        } else if (o.end === "failed") {
          mainTxt = "";
        } else {
          badgeTxt = c.run ? `${o.floor}\u5C42` : `${hours}h\u672A\u547D\u4E2D`;
          badgeCls = "pd-badge-warn";
          mainTxt = c.run ? `${hours} \u5C0F\u65F6\u5185\u6301\u7EED\u63A8\u8FDB\u81F3\u7B2C ${o.floor} \u5C42` : `${hours} \u5C0F\u65F6\u79BB\u7EBF\u7A97\u53E3\u5185\u672A\u547D\u4E2D\u51FA\u8D27`;
          subTxt = c.run ? "\u53EF\u7EE7\u7EED\u79BB\u7EBF\u6216\u73B0\u5728\u8FDB\u5165" : "\u5EFA\u8BAE\u70B9\u300C\u7EE7\u7EED\u300D\u540E\u91CD\u65B0\u79BB\u5F00\u5237\u65B0\u79BB\u7EBF\u968F\u673A\u6D41";
        }
      }
      if (mainTxt) {
        targetMeta = { id: c.id || 0, shiny: !!c.shiny, label: c.label || "", badgeCls, badgeTxt, mainTxt, subTxt };
      }
    }
    const hasTarget = !!(at && targetMeta && targetMeta.mainTxt);
    const hasWild = !!(wild && wild.curNext != null);
    if (!hasTarget && !hasWild) return;
    let box = host.querySelector(".pd-nw-title");
    if (!box) {
      box = document.createElement("div");
      box.className = "pd-nw-root paoye-cm pd-nw-title";
      box.style.margin = "8px auto";
      box.style.maxWidth = "390px";
      const goBtn = host.querySelector(".ti-go");
      if (goBtn && goBtn.parentElement) goBtn.after(box);
      else host.appendChild(box);
    }
    const curTheme = resolveEffectiveTheme();
    if (box.getAttribute("data-pd-theme") !== curTheme) box.setAttribute("data-pd-theme", curTheme);
    const structSig = JSON.stringify([
      hasTarget ? targetMeta.id || 0 : 0,
      hasTarget ? targetMeta.shiny ? 1 : 0 : 0,
      hasTarget ? targetMeta.label || "" : "",
      hasTarget ? 1 : 0,
      hasWild ? 1 : 0
    ]);
    if (box.dataset.structSig !== structSig) {
      box.dataset.structSig = structSig;
      const spHtml = hasTarget && targetMeta.id ? monSpriteImg(T, targetMeta.id, !!targetMeta.shiny, "pd-mon-ic", targetMeta.label) : "";
      const tDom = hasTarget ? `<div class="paoye-cm-h">
          <b class="pd-inline-mon">${spHtml}\u{1F3AF} ${escHtml(targetMeta.label)}</b>
          <span class="pd-badge pd-num" data-pd-t="badge"></span>
        </div>
        <div style="font-size:12.5px;font-weight:700;margin-top:2px" data-pd-t="main"></div>
        <small class="paoye-cm-note pd-num" data-pd-t="sub"></small>` : "";
      const wDom = hasWild ? `<div class="paoye-cm-h" ${hasTarget ? 'style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--pd-border-soft)"' : ""}>
          <b>\u{1F52E} \u8DD1\u7237\u79BB\u7EBF\u51FA\u8D27\u9884\u62A5</b>
          <span class="pd-badge pd-badge-warn pd-num" data-pd-w="badge"></span>
        </div>
        <small class="paoye-cm-note" data-pd-w="sub"></small>` : "";
      box.innerHTML = tDom + wDom;
    }
    const setTxt = (sel, txt) => {
      const el = box.querySelector(sel);
      if (el && el.textContent !== txt) el.textContent = txt;
    };
    if (hasTarget) {
      const badgeEl = box.querySelector('[data-pd-t="badge"]');
      const wantCls = `pd-badge ${targetMeta.badgeCls} pd-num`;
      if (badgeEl) {
        if (badgeEl.className !== wantCls) badgeEl.className = wantCls;
        if (badgeEl.textContent !== targetMeta.badgeTxt) badgeEl.textContent = targetMeta.badgeTxt;
      }
      setTxt('[data-pd-t="main"]', targetMeta.mainTxt);
      setTxt('[data-pd-t="sub"]', targetMeta.subTxt);
    }
    if (hasWild) {
      setTxt('[data-pd-w="badge"]', `\u4E0B\u6B21\u9047\u95EA\uFF1A\u518D ${wild.curNext} \u53EA`);
      setTxt('[data-pd-w="sub"]', String(wild.advice || ""));
    }
  }
  function refreshNativeTradeOverlay() {
    try {
      if (typeof document !== "undefined" && document.hidden) return;
      document.querySelectorAll(".pd-nw-wt-bar").forEach((el) => el.remove());
      const tradeOpen = !!(document.querySelector("#screen-trade.active") || document.querySelector("#modal-root.open, .modal.open, .ot-dem, [data-wd], #ot-withdraw"));
      if (!tradeOpen) return;
      const T = getApi();
      const G = T?.Game;
      const S = G?.S;
      if (!T || !G || !S) return;
      const now = getClockNow(T);
      const theme = resolveEffectiveTheme();
      const demSpans = document.querySelectorAll(".ot-dem.d0 > span, .ot-dem.d1 > span, .ot-dem.d2 > span, .ot-dem.d3 > span");
      let demEl = null;
      let modal = null;
      for (const sp of demSpans) {
        const candEl = sp?.parentElement;
        if (!candEl || candEl.closest("#pd-app, #pclt-mg, #paoye-mg")) continue;
        if (candEl.closest(".ot-pickdlg, .ot-dem-sep, .ot-dem-o, .ot-cell")) continue;
        const candModal = candEl.closest('.ot-dlg:not(.ot-pickdlg), .modal:not(.ot-pickdlg), .dialog, .sheet, .ot-confirm, .ot-modal, [role="dialog"]');
        if (!candModal || candModal.classList.contains("ot-pickdlg")) continue;
        if (candModal.querySelector("#ot-withdraw, [data-wd], .ot-pickdlg")) continue;
        demEl = candEl;
        modal = candModal;
        break;
      }
      if (demEl && modal && !modal.closest("#pd-app, #pclt-mg, #paoye-mg")) {
        const demLv = demEl.classList.contains("d3") ? 3 : demEl.classList.contains("d2") ? 2 : demEl.classList.contains("d1") ? 1 : 0;
        let box = modal.querySelector(".paoye-wt-pred");
        const sig = `${demLv}:${Math.floor(now / 6e4)}`;
        if (!box) {
          box = document.createElement("div");
          box.className = "pd-nw-root paoye-wt-pred";
          box.setAttribute("data-pd-theme", theme);
          const demRow = demEl.closest("div, li, p") || demEl.parentElement;
          const listParent = demRow && demRow.parentElement;
          if (listParent) listParent.appendChild(box);
        }
        if (box && box.getAttribute("data-sig") !== sig) {
          box.setAttribute("data-sig", sig);
          box.setAttribute("data-pd-theme", theme);
          const curO = calcPreTradeOdds(T, demLv, now);
          if (curO) {
            const probPct = Math.round(curO.prob * 1e3) / 10;
            let bestWait = null;
            if (!curO.sure && curO.prob > 0) {
              for (let offM = 10; offM <= 180; offM += 10) {
                const o2 = calcPreTradeOdds(T, demLv, now + offM * 6e4);
                if (o2 && o2.prob > curO.prob + 0.04 && (!bestWait || o2.prob > bestWait.prob)) {
                  bestWait = { at: now + offM * 6e4, prob: o2.prob };
                }
              }
            }
            let bodyHtml = "";
            if (demLv === 0) {
              bodyHtml = '<div class="pwp-bad">\u5F53\u524D\u9700\u6C42\u4E3A 0\uFF1A\u6302\u51FA\u540E 100% \u6D41\u62CD\uFF0C\u5207\u52FF\u6D6A\u8D39\u624B\u7EED\u8D39\uFF01</div>';
            } else if (curO.sure) {
              bodyHtml = `<div>\u6210\u4EA4\u9884\u6D4B\uFF1A<span class="pwp-good">100% \u4FDD\u5E95\u5FC5\u6210</span> \xB7 \u9884\u8BA1 <b>${curO.firstMin}~${Math.max(curO.firstMin + 3, curO.p75)} \u5206\u949F</b> \u5185\u6210\u4EA4</div>`;
            } else {
              const clsP = probPct >= 60 ? "pwp-good" : probPct >= 30 ? "pwp-warn" : "pwp-bad";
              bodyHtml = `<div>\u52A8\u6001\u603B\u6210\u7387\uFF1A<span class="${clsP}">${probPct.toFixed(1)}%</span>\uFF08\u9996\u68C0\u7EA6 ${curO.firstMin} \u5206\u949F\uFF0C\u82E5\u6210\u4EA4\u591A\u5728 <b>${curO.p25}~${curO.p75} \u5206\u949F</b>\uFF09</div>`;
              if (bestWait) {
                bodyHtml += `<div style="margin-top:2px">\u62E9\u65F6\u5EFA\u8BAE\uFF1A\u7B49 <b>${fmtClockHM(bestWait.at, now)}</b> \u518D\u53D1\uFF0C\u603B\u6210\u7387\u53EF\u5347\u81F3 <span class="pwp-good">${(Math.round(bestWait.prob * 1e3) / 10).toFixed(1)}%</span></div>`;
              }
              bodyHtml += '<div class="pwp-note">\u6CE8\uFF1A\u53D1\u5E03\u540E\u5C06\u7ACB\u5373\u89E3\u9501 100% \u7CBE\u786E\u6210\u4EA4/\u6D41\u62CD\u65F6\u523B\u5012\u8BA1\u65F6\u3002</div>';
            }
            box.innerHTML = `<div class="pwp-hd"><span>\u8DD1\u7237\u6210\u4EA4\u9884\u6D4B</span><span>\u9700\u6C42 ${["\u6781\u4F4E", "\u4F4E", "\u4E2D", "\u9AD8"][demLv]}</span></div>${bodyHtml}`;
          }
        }
      }
      const outs = [];
      if (S.tradeOut && S.tradeOut.mon) outs.push(S.tradeOut);
      if (Array.isArray(S.worldOuts)) {
        for (const w of S.worldOuts) if (w && w.mon) outs.push(w);
      }
      if (!outs.length) return;
      const etaMap = predictWorldOutsMap(T, outs);
      outs.forEach((c, idx) => {
        const safeId = String(c.id || "").replace(/"/g, "");
        const btn = safeId && document.querySelector(`[data-wd="${safeId}"]`) || (S.tradeOut === c ? document.querySelector("#ot-withdraw") : null);
        if (!btn || btn.closest("#pd-app, #pclt-mg, #paoye-mg")) return;
        const card = btn.closest(".ot-link") || btn.parentElement;
        if (!card) return;
        const tid = String(c.id || `main_${idx}`);
        let badge = card.querySelector(`.paoye-wt-badge[data-tid="${tid}"]`);
        if (!badge) {
          badge = document.createElement("div");
          badge.className = "pd-nw-root paoye-wt-badge";
          badge.setAttribute("data-tid", tid);
          badge.setAttribute("data-pd-theme", theme);
          if (card.classList && card.classList.contains("ot-link")) card.appendChild(badge);
          else card.insertBefore(badge, btn);
        }
        const eta = etaMap[tid] || predictActiveTradeExact(T, c);
        let nextCls = "pd-nw-root paoye-wt-badge wait";
        let nextTxt = "";
        if (eta.kind === "match" && eta.capOut) {
          nextCls = "pd-nw-root paoye-wt-badge fail";
          nextTxt = `\u26A0 \u9884\u8BA1 ${fmtClockHM(eta.endAt, now)} \u5339\u914D\uFF0C\u4F46\u4ECA\u65E5\u989D\u5EA6\u5DF2\u6EE1\uFF0C\u9884\u8BA1\u5230\u8FBE\u65F6\u9000\u56DE`;
        } else if (eta.kind === "match") {
          const leftM = Math.max(0, eta.endAt - now);
          const mystPick = eta.myst && eta.anyId ? ` \u2192 ${monName(T, eta.anyId)}\u2726` : "";
          nextCls = "pd-nw-root paoye-wt-badge ok";
          nextTxt = leftM <= 0 ? `\u2713 \u5373\u5C06\u6210\u4EA4\u7ED3\u7B97${mystPick}` : `\u2713 \u9884\u8BA1 ${fmtClockHM(eta.endAt, now)} \u6210\u4EA4\uFF08\u5269 ${fmtCdShort(leftM)}${mystPick || (eta.myst ? " \xB7 \u795E\u79D8\u968F\u5F02\u8272\u6570\u53D8" : "")}\uFF09`;
        } else if (eta.kind === "expire") {
          const leftE = Math.max(0, eta.expiresAt - now);
          const paidN = estimateTradeFee(T, c);
          nextCls = "pd-nw-root paoye-wt-badge fail";
          nextTxt = `\u2715 \u9884\u8BA1\u5230\u671F\u6D41\u62CD\uFF08\u5269 ${fmtCdShort(leftE)} \u8FC7\u671F \xB7 \u81EA\u7136\u5230\u671F\u9000\u8D39${paidN > 0 ? `\uFF0C\u64A4\u5355\u5C06\u4E8F ${paidN.toLocaleString("en-US")}\u20BD` : ""}\uFF09`;
        } else {
          const leftO = Math.max(0, eta.expiresAt - now);
          nextCls = "pd-nw-root paoye-wt-badge wait";
          nextTxt = `\u8054\u673A\u6302\u5355 \xB7 \u5269 ${fmtCdShort(leftO)} \u8FC7\u671F`;
        }
        if (badge.className !== nextCls) badge.className = nextCls;
        if (badge.textContent !== nextTxt) badge.textContent = nextTxt;
      });
    } catch {
    }
  }
  function enhanceMineAndLoanBadges() {
    const teamScreen = document.querySelector("#screen-team.active, #screen-pc.active");
    if (!teamScreen) return;
    const T = getApi();
    if (!T?.Game) return;
    const mineMap = getMineStatusMap(T);
    const nodes = teamScreen.querySelectorAll(".pc-cell[data-uid], .slot.filled[data-uid]");
    nodes.forEach((el) => {
      if (el.closest("#pd-app")) return;
      const uid = String(el.dataset.uid || "");
      const oldTag = el.querySelector(".pd-nw-mine-tag");
      if (!mineMap.active || !uid) {
        if (oldTag) oldTag.remove();
        return;
      }
      const status = mineMap.inMine.has(uid) ? "in" : mineMap.minedToday.has(uid) ? "done" : "";
      if (!status) {
        if (oldTag) oldTag.remove();
        return;
      }
      if (oldTag && oldTag.dataset.st === status) return;
      if (oldTag) oldTag.remove();
      const tag = document.createElement("span");
      tag.className = `pd-nw-root pd-nw-mine-tag pd-mine-tag ${status === "in" ? "is-in" : "is-done"}`;
      tag.dataset.st = status;
      tag.setAttribute("data-pd-theme", resolveEffectiveTheme());
      tag.textContent = status === "in" ? "\u77FF\u4E2D" : "\u5DF2\u77FF";
      el.appendChild(tag);
    });
  }
  function enhanceUndergroundNativeBays() {
    const ugScreen = document.querySelector("#screen-underground.active");
    if (!ugScreen) return;
    const T = getApi();
    if (!T?.Game?.S) return;
    const cached = readCache("ug_plan", null);
    const live = cached ? deriveLiveUgPlan(T, cached) : null;
    const theme = resolveEffectiveTheme();
    const bays = ugScreen.querySelectorAll("#ug-root .ug-bay[data-bay]");
    if (!bays.length) return;
    const stepByBay = /* @__PURE__ */ new Map();
    if (live && !live.error && Array.isArray(live.steps) && !live.isTomorrowPreview && !live.isNextWavePreview) {
      live.steps.forEach((st, idx) => stepByBay.set(Number(st.bay), { st, order: idx + 1 }));
    }
    bays.forEach((bayEl) => {
      const bayIdx = Number(bayEl.dataset.bay);
      const oldBadge = bayEl.querySelector(".pd-nw-ug-pill");
      const info = stepByBay.get(bayIdx);
      if (!info) {
        if (oldBadge) oldBadge.remove();
        return;
      }
      const { st, order } = info;
      const cls = live.seedMismatch ? "is-danger" : st.willReroll ? "is-warn" : st.isFilled ? "is-good" : "is-accent";
      const txt = live.seedMismatch ? `\u26A0 \u5E8F\u53F7\u5DF2\u53D8 \xB7 \u70B9\u6B64\u91CD\u7B97` : `\u987A\u53D1 #${order} \xB7 ${st.start}F\u2192${st.floors}F${st.willReroll ? " \xB7 \u26A0\u91CD\u62BD" : st.isFilled ? " \xB7 \u2713\u5DF2\u586B" : ""}`;
      const sig = `${cls}|${txt}`;
      if (oldBadge && oldBadge.dataset.sig === sig) return;
      const pill = oldBadge || document.createElement("button");
      pill.type = "button";
      pill.className = `pd-nw-root pd-nw-ug-pill ${cls}`;
      pill.dataset.sig = sig;
      pill.setAttribute("data-pd-theme", theme);
      pill.textContent = txt;
      if (!oldBadge) {
        pill.addEventListener("click", (ev) => {
          ev.stopPropagation();
          emitEvent("open-tab", { group: "explore", tab: "underground" });
        });
        bayEl.insertBefore(pill, bayEl.firstChild);
      }
    });
  }
  function enhancePensionNativeBanner() {
    const penScreen = document.querySelector("#screen-pension.active");
    if (!penScreen) return;
    const T = getApi();
    if (!T?.Game?.S) return;
    const eggPred = predictNurseryEggs(T);
    if (!eggPred) return;
    const theme = resolveEffectiveTheme();
    const nextOn = eggPred.hitsOn?.[0];
    const nextOff = eggPred.hitsOff?.[0];
    const txt = nextOn != null ? `\u{1F95A} \u6D1B\u6258\u59C6\u5B75\u95EA\u9884\u6D4B\uFF1A\u5F00\u975B\u8393\xD72 \u7B2C ${nextOn} \u9897\u5FC5\u95EA${nextOff != null ? `\uFF08\u65E0\u679C \u7B2C ${nextOff} \u9897\uFF09` : ""} \xB7 \u8BE6\u60C5 \u2197` : eggPred.serverEgg ? "\u{1F95A} \u57F9\u80B2\u5C4B\u95EA\u5149\u86CB\uFF1A\u4E91\u7AEF\u5224\u5B9A \xB7 \u67E5\u770B \u2197" : "\u{1F95A} \u57F9\u80B2\u5C4B\u95EA\u5149\u86CB\u5206\u6790 \u2197";
    let bar = penScreen.querySelector('.pd-nw-rotom-strip[data-kind="pension"]');
    if (bar && bar.dataset.sig === txt) return;
    if (!bar) {
      bar = document.createElement("button");
      bar.type = "button";
      bar.className = "pd-nw-root pd-nw-rotom-strip";
      bar.dataset.kind = "pension";
      bar.addEventListener("click", () => emitEvent("open-tab", { group: "monitor", tab: "nursery" }));
      penScreen.insertBefore(bar, penScreen.firstChild);
    }
    bar.dataset.sig = txt;
    bar.setAttribute("data-pd-theme", theme);
    bar.innerHTML = `<span class="pd-nw-strip-tag">ROTOM</span><span>${escHtml(txt)}</span>`;
  }
  var _hudMegaCache = { key: "", at: 0, cnt: 0 };
  function enhanceAdventureRotomHud() {
    const advScreen = document.querySelector("#screen-adventure.active");
    if (!advScreen) return;
    const T = getApi();
    if (!T?.Game?.S) return;
    const theme = resolveEffectiveTheme();
    let shinyTxt = "";
    let megaCnt = 0;
    let ugClaim = 0;
    let ugLeft = 0;
    try {
      const sp = predictWildShiny(T);
      const nxt = sp ? sp.buffOn ? sp.nextOn : sp.nextOff : null;
      if (nxt != null) shinyTxt = `\u2726 \u518D\u9047${nxt}\u5FC5\u95EA`;
      const now = Date.now();
      const megaKey = `${T.Game.S.stats?.battles || 0}|${Object.keys(T.Game.S.mega?.g || {}).length}|${Object.keys(T.Game.S.mega?.s || {}).length}`;
      if (_hudMegaCache.key === megaKey && now - _hudMegaCache.at < 1e4) {
        megaCnt = _hudMegaCache.cnt;
      } else {
        megaCnt = analyzeMegaStones(T).readyNow.length;
        _hudMegaCache = { key: megaKey, at: now, cnt: megaCnt };
      }
      const occ = getUndergroundOccupancy(T);
      ugClaim = occ.claimableSlots.length;
      ugLeft = typeof T.Underground?.left === "function" ? Math.max(0, Number(T.Underground.left()) || 0) : 0;
    } catch {
    }
    const sig = `${shinyTxt}|${megaCnt}|${ugClaim}|${ugLeft}`;
    let hud = advScreen.querySelector(".pd-nw-adv-hud");
    if (hud && hud.dataset.sig === sig) return;
    if (!hud) {
      hud = document.createElement("div");
      hud.className = "pd-nw-root pd-nw-adv-hud";
      hud.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-jump-group]");
        if (!btn) return;
        emitEvent("open-tab", { group: btn.dataset.jumpGroup, tab: btn.dataset.jumpTab });
      });
      advScreen.insertBefore(hud, advScreen.firstChild);
    }
    hud.dataset.sig = sig;
    hud.setAttribute("data-pd-theme", theme);
    const pills = [
      shinyTxt ? `<button type="button" class="pd-nw-hud-pill is-warn" data-jump-group="monitor" data-jump-tab="shiny">${escHtml(shinyTxt)}</button>` : "",
      `<button type="button" class="pd-nw-hud-pill ${megaCnt > 0 ? "is-hot" : ""}" data-jump-group="explore" data-jump-tab="mega">Mega\u53EF\u5237 ${megaCnt}</button>`,
      `<button type="button" class="pd-nw-hud-pill ${ugClaim > 0 ? "is-good" : ""}" data-jump-group="explore" data-jump-tab="underground">${ugClaim > 0 ? `\u5730\u4E0B ${ugClaim}\u53EF\u9886` : `\u5730\u4E0B\u4F59${ugLeft}`}</button>`,
      `<button type="button" class="pd-nw-hud-pill" data-jump-group="combat" data-jump-tab="hub">\u4F5C\u6218\u4E2D\u67A2 \u2197</button>`
    ].filter(Boolean).join("");
    hud.innerHTML = `<span class="pd-nw-strip-tag">\u6C34\u7BAD\u9F9F</span>${pills}`;
  }
  function syncNativeWidgetThemes() {
    const th = resolveEffectiveTheme();
    document.querySelectorAll(".pd-nw-root").forEach((el) => el.setAttribute("data-pd-theme", th));
  }
  function installNativeWidgets() {
    bindGlobalCardCapture();
    if (_observer || typeof MutationObserver !== "function") return;
    let scheduled = false;
    const scan = () => {
      scheduled = false;
      if (typeof document !== "undefined" && document.hidden) return;
      if (taskRunner.isBusy()) return;
      const T = getApi();
      if (T?.Game) {
        const card = document.querySelector(".mon-card:not([data-paoye-seen])");
        if (card) {
          card.dataset.paoyeSeen = "1";
          const cid = dexIdOf(card);
          if (cid) {
            const m0 = monOfCard(T, card);
            _cardMon = { id: cid, uid: m0 ? m0.uid : null };
          }
        }
      }
      const cmaxNodes = document.querySelectorAll(".cmax-modal, .candy-modal");
      if (cmaxNodes.length) cmaxNodes.forEach(enhanceCandyModal);
      const gtNodes = document.querySelectorAll(".gt-modal, .taste-modal");
      if (gtNodes.length) gtNodes.forEach(enhanceTasteModal);
      if (document.querySelector(".title-fx, #title-screen, .title-wrap")) {
        enhanceTitleForecast();
      } else if (_castState) {
        _castState = null;
      }
      if (document.querySelector("#screen-trade.active, .ot-dem, [data-wd], #ot-withdraw")) {
        refreshNativeTradeOverlay();
      }
      if (document.querySelector("#screen-team.active, #screen-pc.active")) {
        enhanceMineAndLoanBadges();
      }
      if (document.querySelector("#screen-underground.active")) {
        enhanceUndergroundNativeBays();
      }
      if (document.querySelector("#screen-pension.active")) {
        enhancePensionNativeBanner();
      }
      if (document.querySelector("#screen-adventure.active")) {
        enhanceAdventureRotomHud();
      }
    };
    let tradeRaf = 0;
    _observer = new MutationObserver((mutations) => {
      let hasExternal = false;
      for (let i = 0; i < mutations.length; i++) {
        const t = mutations[i].target;
        if (!t || !t.closest || !t.closest(".pd-nw-root, #pd-app, #pd-fab")) {
          hasExternal = true;
          break;
        }
      }
      if (!hasExternal) return;
      if (!tradeRaf && document.querySelector("#screen-trade.active")) {
        const wdBtn = document.querySelector("[data-wd], #ot-withdraw");
        const card = wdBtn && (wdBtn.closest(".ot-link") || wdBtn.parentElement);
        if (card && !card.querySelector(".paoye-wt-badge")) {
          tradeRaf = requestAnimationFrame(() => {
            tradeRaf = 0;
            refreshNativeTradeOverlay();
          });
        }
      }
      if (!scheduled) {
        scheduled = true;
        setTimeout(scan, 220);
      }
    });
    if (document.body) {
      _observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-checked"] });
    }
    if (!_tradeTimer) {
      _tradeTimer = setInterval(() => {
        if (typeof document !== "undefined" && !document.hidden && document.querySelector("#screen-trade.active, .ot-dem, [data-wd], #ot-withdraw")) {
          refreshNativeTradeOverlay();
        }
      }, 1e3);
    }
    onEvent("api-ready", () => {
      setTimeout(scan, 0);
    });
    onEvent("save-refreshed", () => {
      setTimeout(scan, 0);
    });
    onEvent("ug-plan-updated", () => {
      setTimeout(scan, 0);
    });
    onEvent("daily-meta-ready", () => {
      setTimeout(enhanceTitleForecast, 0);
    });
    scan();
  }

  // src/ui/shell.js
  var NAV_GROUPS = [
    {
      key: "monitor",
      label: "\u76D1\u63A7",
      tag: "MONITOR",
      icon: ICONS.monitor,
      tabs: [
        { key: "daily", label: "\u6BCF\u65E5\u603B\u89C8", tag: "OVERVIEW", orb: "crimson" },
        { key: "train", label: "\u7EC3\u7EA7\u8FDB\u5EA6", tag: "TRAINING", orb: "cyan" },
        { key: "shiny", label: "\u91CE\u751F\u95EA\u5149", tag: "SHINY PRNG", orb: "amber" },
        { key: "nursery", label: "\u57F9\u80B2\u5C4B", tag: "NURSERY", orb: "emerald" }
      ]
    },
    {
      key: "explore",
      label: "\u63A2\u7D22",
      tag: "EXPLORE",
      icon: ICONS.explore,
      tabs: [
        { key: "underground", label: "\u5730\u4E0B\u63A2\u9669", tag: "UNDERGROUND", orb: "orange" },
        { key: "mega", label: "Mega \u77F3", tag: "MEGA 42", orb: "violet" }
      ]
    },
    {
      key: "combat",
      label: "\u4F5C\u6218",
      tag: "BATTLE",
      icon: ICONS.combat,
      tabs: [
        { key: "hub", label: "\u4E2D\u67A2", tag: "BATTLE HUB", orb: "crimson" },
        { key: "raid", label: "\u56E2\u6218", tag: "RAID 60", orb: "crimson" },
        { key: "tower", label: "\u5854\u5C42", tag: "TOWER", orb: "indigo" },
        { key: "candy", label: "\u7CD6\u679C", tag: "CANDY", orb: "pink" },
        { key: "bloc", label: "\u65B9\u5757", tag: "BLOC BOSS", orb: "teal" }
      ]
    },
    {
      key: "growth",
      label: "\u517B\u6210",
      tag: "GROWTH",
      icon: ICONS.growth,
      tabs: [
        { key: "cult", label: "\u6676\u77F3", tag: "CRYSTAL", orb: "sky" },
        { key: "mega_prep", label: "\u8D85\u56E2\u5907\u6218", tag: "MEGA PREP", orb: "rose" },
        { key: "trade", label: "\u4EA4\u6613", tag: "SHINY TRADE", orb: "gold" },
        { key: "sell", label: "\u51FA\u552E", tag: "SAFE SELL", orb: "lime" },
        { key: "ban", label: "\u7981\u62DB", tag: "MOVE BAN", orb: "slate" }
      ]
    }
  ];
  var uiState = {
    onHome: settings.showHomeCover !== false && settings.onHome !== false,
    lastScrollTop: 0,
    menuOpen: false,
    ugRunning: false,
    ugProgress: "",
    ugPct: 0,
    ugPlan: readCache("ug_plan", null),
    ugToast: "",
    raidRunning: false,
    raidProgress: "",
    raidPct: 0,
    raidScan: null,
    raidToast: "",
    raidLastLaunched: "",
    leagueRunning: false,
    leagueProgress: "",
    leagueScan: null,
    leagueToast: "",
    leagueLastLaunched: "",
    towerRunning: false,
    towerProgress: "",
    towerPct: 0,
    towerRes: null,
    candyRunning: false,
    candyProgress: "",
    candyRes: null,
    candyToast: "",
    blocRunning: false,
    blocProgress: "",
    blocRes: null,
    blocToast: "",
    cultRunning: false,
    cultPlan: null,
    cultAllowFuse: true,
    cultIncludeLow: true,
    megaPrepRunning: false,
    megaPrepProgress: "",
    megaPrepZoneId: null,
    megaPrepTier: 6,
    megaPrepRes: null,
    sellMode: "evo",
    sellKeepEach: 1,
    sellModalPlan: null,
    sellMsg: "",
    banMsg: "",
    copyToast: "",
    syncBusy: false,
    syncErr: "",
    offlineCodeBox: "",
    updateBusy: false,
    updateInfo: null
  };
  var _root = null;
  var _fab = null;
  var _modalHost = null;
  var _liveTimer = null;
  var _fabDragged = false;
  function applyThemeAttr() {
    const th = resolveEffectiveTheme();
    if (_root) _root.setAttribute("data-pd-theme", th);
    if (_fab) _fab.setAttribute("data-pd-theme", th);
    if (_modalHost) _modalHost.setAttribute("data-pd-theme", th);
    syncNativeWidgetThemes();
  }
  function updateFabAlert() {
    if (!_fab) return;
    const hasAlert = !!(uiState.updateInfo && uiState.updateInfo.hasUpdate);
    _fab.classList.toggle("has-alert", hasAlert);
  }
  function getActiveGroup() {
    if (settings.group === "settings") return { key: "settings", label: "\u8BBE\u7F6E", tabs: [] };
    return NAV_GROUPS.find((g) => g.key === settings.group) || NAV_GROUPS[0];
  }
  function renderActiveContent() {
    if (settings.group === "settings") return renderSettingsView(uiState);
    const T = getApi();
    if (!T || !T.Game || !T.Game.S) {
      return `<div class="pd-card">
      <div class="pd-card-title">\u6B63\u5728\u8FDE\u63A5\u6E38\u620F\u6570\u636E\u2026</div>
      <div class="pd-muted">\u82E5\u5904\u4E8E\u767B\u5F55\u6807\u9898\u9875\uFF0C\u8FDB\u5165\u5B58\u6863\u540E\u5C06\u81EA\u52A8\u5237\u65B0\u5168\u90E8\u9762\u677F\u6570\u636E\uFF1B\u5982\u5DF2\u8FDB\u5165\u6E38\u620F\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u5237\u65B0\u56FE\u6807\u3002</div>
    </div>`;
    }
    switch (settings.tab) {
      case "daily":
        return renderDailyView(T);
      case "train":
        return renderTrainView(T);
      case "shiny":
        return renderShinyView(T);
      case "nursery":
        return renderNurseryView(T);
      case "underground":
        return renderUndergroundView(T, uiState);
      case "mega":
        return renderMegaStonesView(T);
      case "hub":
        return renderCombatHubView(T, uiState);
      case "raid":
        return renderRaidView(T, uiState);
      case "tower":
        return renderTowerView(T, uiState);
      case "candy":
        return renderCandyView(T, uiState);
      case "bloc":
        return renderBlocView(T, uiState);
      case "cult":
        return renderCultView(T, uiState);
      case "mega_prep":
        return renderMegaPrepView(T, uiState);
      case "trade":
        return renderTradeView(T, uiState);
      case "taste":
        return renderCultView(T, uiState);
      case "sell":
        return renderSellView(T, uiState);
      case "ban":
        return renderBanView(T, uiState);
      default:
        return renderDailyView(T);
    }
  }
  function patchProgressUi(rolePrefix, text, pct) {
    if (!_root) return;
    const txtEl = _root.querySelector(`[data-pd-role="${rolePrefix}-prog-txt"]`);
    if (txtEl && text != null) txtEl.textContent = text;
    const barEl = _root.querySelector(`[data-pd-role="${rolePrefix}-prog-bar"]`);
    if (barEl && pct != null) barEl.style.width = `${Math.max(0, Math.min(100, Math.round(pct * 100)))}%`;
  }
  function collapseOnMobileJump() {
    if (typeof window !== "undefined" && window.innerWidth <= 680 && settings.open) {
      setOpen(false);
    }
  }
  function openNativeMonDialog(T, uid) {
    if (!T || !uid) return;
    collapseOnMobileJump();
    if (isIsolatedMode()) {
      openNativeMonDialogDom(T, uid).catch(() => {
      });
      return;
    }
    try {
      const uidStr = String(uid);
      const S = T.Game?.S || {};
      const mon = T.Game?.getMon?.(uidStr);
      if (!mon) {
        const inPension = (S.pension?.mons || []).some((sl) => sl?.mon && String(sl.mon.uid) === uidStr);
        const inMining = (S.under?.slots || []).some((sl) => (sl?.mons || []).some((m) => m && !m.lent && String(m.uid) === uidStr));
        if (inPension && typeof T.App?.show === "function") {
          T.App.show("pension");
          return;
        }
        if (inMining && typeof T.App?.show === "function") {
          T.App.show("underground");
          return;
        }
        if (typeof T.App?.show === "function") T.App.show("team");
        return;
      }
      if (typeof T.UI?.monDetail === "function") {
        const teamList = Array.isArray(S.team) && S.team.includes(uidStr) ? S.team : [uidStr];
        T.UI.monDetail(uidStr, teamList);
        return;
      }
      if (typeof T.UI?.openMon === "function") {
        T.UI.openMon(mon);
        return;
      }
      if (typeof T.Screens?.mon?.open === "function") {
        T.Screens.mon.open(mon);
        return;
      }
      const safeUid = typeof CSS !== "undefined" && typeof CSS.escape === "function" ? CSS.escape(uidStr) : uidStr.replace(/["\\]/g, "\\$&");
      const el = document.querySelector(`[data-uid="${safeUid}"]`);
      if (el) {
        el.click();
        return;
      }
      if (typeof T.App?.show === "function") T.App.show("team");
    } catch {
    }
  }
  function getActiveTabMeta(grp) {
    if (grp.key === "settings") {
      return { key: "settings", label: "\u7CFB\u7EDF\u8BBE\u7F6E", tag: "SYSTEM", orb: "slate" };
    }
    return grp.tabs.find((t) => t.key === settings.tab) || grp.tabs[0] || { key: "daily", label: "\u6BCF\u65E5\u603B\u89C8", tag: "OVERVIEW", orb: "crimson" };
  }
  function renderHomeCover(T) {
    const G = T?.Game, S = G?.S;
    const dexObj = S?.dex || {};
    const dexKeys = Object.keys(dexObj);
    const dexTotal = Math.max(dexKeys.length, (T?.POKEDEX && typeof T.POKEDEX === "object" ? Object.keys(T.POKEDEX).length : 721) || 721);
    const dexGot = dexKeys.filter((k) => (dexObj[k]?.n || 0) > 0 || dexObj[k]?.seen || dexObj[k]?.shiny || dexObj[k]?.s).length;
    const shinyGot = dexKeys.filter((k) => dexObj[k]?.shiny || dexObj[k]?.s).length;
    const dexPct = Math.min(100, Math.round(dexGot / Math.max(1, dexTotal) * 100));
    let megaReady = 0, ugClaim = 0, ugLeft = 0, tradeRem = 0, candyLeft = 0, blocLeft = 0, shinyNext = null;
    let megaHotLabel = "";
    try {
      if (T && S) {
        const mega = analyzeMegaStones(T);
        megaReady = mega.readyNow.length;
        if (mega.readyNow[0]) megaHotLabel = `${mega.readyNow[0].monName}\xB7${mega.readyNow[0].condLabel}`;
        const occ = getUndergroundOccupancy(T);
        ugClaim = occ.claimableSlots.length;
        ugLeft = typeof T.Underground?.left === "function" ? Math.max(0, Number(T.Underground.left()) || 0) : 0;
        const tr = analyzeShinyTrade(T);
        tradeRem = (tr.rem || [0, 0, 0]).reduce((a, b) => a + (Number(b) || 0), 0);
        candyLeft = Math.max(0, (Number(T.CandyRun?.perDay?.()) || 1) - (Number(T.CandyRun?.runsToday?.()) || 0));
        blocLeft = Math.max(0, (Number(T.BlocBoss?.perDay?.()) || 2) - (Number(T.BlocBoss?.runsToday?.()) || 0));
        const sp = predictWildShiny(T);
        shinyNext = sp ? sp.buffOn ? sp.nextOn : sp.nextOff : null;
      }
    } catch {
    }
    const todoMonitor = (candyLeft > 0 ? 1 : 0) + (blocLeft > 0 ? 1 : 0) + (ugLeft > 0 ? 1 : 0) + (megaReady > 0 ? 1 : 0) + (tradeRem > 0 ? 1 : 0);
    const cards = [
      { key: "monitor", no: "NO.01 // MONITOR", title: "\u76D1\u63A7", sub: "\u603B\u89C8 \xB7 \u7EC3\u7EA7 \xB7 \u95EA\u5149 \xB7 \u57F9\u80B2", badgeTop: "TODO", badgeVal: `${todoMonitor} \u9879`, tone: "crimson", icon: ICONS.monitor },
      { key: "explore", no: "NO.02 // EXPLORE", title: "\u63A2\u7D22", sub: "\u5730\u4E0B 4 \u69FD \xB7 Mega \u77F3 42", badgeTop: "READY", badgeVal: `${ugClaim}\u9886 ${megaReady}\u8FBE`, tone: "amber", icon: ICONS.explore },
      { key: "combat", no: "NO.03 // BATTLE", title: "\u4F5C\u6218", sub: "60\u5173\u56E2\u6218 \xB7 \u8054\u76DF \xB7 \u5854\u7CD6\u5757", badgeTop: "PLAY", badgeVal: `\u7CD6${candyLeft} \u5757${blocLeft}`, tone: "cyan", icon: ICONS.combat },
      { key: "growth", no: "NO.04 // GROWTH", title: "\u517B\u6210", sub: "\u6676\u77F3 \xB7 \u8D85\u56E2 \xB7 \u4EA4\u6613 \xB7 \u7981\u62DB", badgeTop: "TRADE", badgeVal: `${tradeRem} \u53EF\u6362`, tone: "emerald", icon: ICONS.growth }
    ];
    const quickPills = [];
    if (megaHotLabel) quickPills.push(`<button class="pd-home-qpill is-hot" type="button" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="mega">${escHtml(megaHotLabel)}</button>`);
    if (ugClaim > 0) quickPills.push(`<button class="pd-home-qpill is-warn" type="button" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="underground">\u5730\u4E0B ${ugClaim} \u69FD\u53EF\u9886</button>`);
    else if (ugLeft > 0) quickPills.push(`<button class="pd-home-qpill" type="button" data-pd-act="go-tab" data-pd-group="explore" data-pd-tab="underground">\u5730\u4E0B\u4F59 ${ugLeft} \u8D9F</button>`);
    if (candyLeft > 0 || blocLeft > 0) quickPills.push(`<button class="pd-home-qpill" type="button" data-pd-act="go-tab" data-pd-group="combat" data-pd-tab="hub">\u7CD6\u679C${candyLeft}/\u65B9\u5757${blocLeft}</button>`);
    if (shinyNext != null) quickPills.push(`<button class="pd-home-qpill is-good" type="button" data-pd-act="go-tab" data-pd-group="monitor" data-pd-tab="shiny">\u9047\u95EA\u5012\u6570 #${shinyNext}</button>`);
    const titleChars = [
      { ch: "\u8DD1", cls: "" },
      { ch: "\u7237", cls: "" },
      { ch: "\u7684", cls: "" },
      { ch: "\u6C34", cls: "is-cyan" },
      { ch: "\u7BAD", cls: "is-red" },
      { ch: "\u9F9F", cls: "is-amber" }
    ];
    return `<div class="pd-home">
    <div class="pd-home-slash" aria-hidden="true"></div>
    <div class="pd-home-bg-ball" aria-hidden="true"></div>
    <div class="pd-home-trainer">
      <div class="pd-home-tr-top">
        <div>
          <div class="pd-home-tr-name">${escHtml(S?.trainer?.name || "\u7CBE\u82F1\u8BAD\u7EC3\u5BB6")}</div>
          <div class="pd-home-tr-sub pd-num">\u56FE\u9274 ${dexGot}/${dexTotal} \xB7 \u5F02\u8272 ${shinyGot}</div>
        </div>
        <div class="pd-home-ring pd-num">${dexPct}%</div>
      </div>
      <div class="pd-home-rotom-tag">ROTOM \u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F V${PLUGIN_VERSION} \u25B6</div>
    </div>

    <div class="pd-home-stage">
      <div class="pd-home-cards">
        ${cards.map((c) => `<button class="pd-home-card pd-hc-${c.tone}" type="button" data-pd-act="nav-group" data-pd-group="${c.key}">
          <span class="pd-hc-no">${c.no}</span>
          <div class="pd-hc-body">
            <span class="pd-hc-ic">${c.icon}</span>
            <div class="pd-hc-copy">
              <b>${c.title}</b>
              <span>${c.sub}</span>
            </div>
            <div class="pd-hc-stat">
              <small>${c.badgeTop}</small>
              <b class="pd-num">${escHtml(c.badgeVal)}</b>
            </div>
          </div>
        </button>`).join("")}
      </div>
      <div class="pd-home-hero" aria-hidden="true">
        ${monSpriteImg(T, 9, false, "pd-home-blastoise", "\u6C34\u7BAD\u9F9F")}
      </div>
    </div>

    <div class="pd-home-brand-row">
      <div class="pd-home-tiles">${titleChars.map((t) => `<span class="pd-home-tile ${t.cls}">${t.ch}</span>`).join("")}</div>
      <span class="pd-home-hint">\u70B9\u5DE6\u4FA7\u4EFB\u610F\u5206\u533A\u8FDB\u5165 \u25B6</span>
    </div>

    <div class="pd-home-quick">
      <div class="pd-home-qhead">
        <span>\u26A1 \u6B64\u523B\u6700\u503C\u5F97\u7ACB\u523B\u505A</span>
        ${shinyNext != null ? `<span class="pd-badge pd-badge-warn pd-num">\u518D\u9047 ${shinyNext} \u5FC5\u95EA</span>` : ""}
      </div>
      <div class="pd-row-wrap">${quickPills.length ? quickPills.join("") : '<span class="pd-muted">\u4ECA\u65E5\u6838\u5FC3\u76EE\u6807\u5747\u5DF2\u5C31\u7EEA\uFF0C\u70B9\u51FB\u4EFB\u610F\u5206\u533A\u67E5\u770B\u8BE6\u60C5</span>'}</div>
    </div>

    <div class="pd-home-foot">
      <button class="pd-home-fbtn" type="button" data-pd-act="toggle-menu">${ICONS.menuGrid}<span>16 \u5927\u529F\u80FD\u5168\u5F69\u83DC\u5355</span></button>
      <button class="pd-home-fbtn" type="button" data-pd-act="nav-group" data-pd-group="settings">${ICONS.settings}<span>\u7CFB\u7EDF\u8BBE\u7F6E / \u4E91\u540C\u6B65</span></button>
    </div>
  </div>`;
  }
  function renderFeatureDrawer() {
    if (!uiState.menuOpen) return "";
    const allItems = [];
    for (const g of NAV_GROUPS) {
      for (const t of g.tabs) {
        if (t.key === "hub") continue;
        allItems.push({
          group: g.key,
          tab: t.key,
          label: t.label === "\u56E2\u6218" ? "\u56E2\u6218\u6A21\u62DF" : t.label === "\u5854\u5C42" ? "\u5854\u5C42\u9884\u6D4B" : t.label === "\u7CD6\u679C" ? "\u7CD6\u679C\u5DE5\u5382" : t.label === "\u65B9\u5757" ? "\u65B9\u5757\u9996\u9886" : t.label === "\u6676\u77F3" ? "\u6676\u77F3\u57F9\u517B" : t.label === "\u4EA4\u6613" ? "\u5F02\u8272\u4EA4\u6613" : t.label === "\u51FA\u552E" ? "\u4E00\u952E\u51FA\u552E" : t.label === "\u7981\u62DB" ? "\u7981\u62DB\u603B\u7BA1" : t.label,
          orb: t.orb || "crimson",
          icon: FEATURE_ICONS[t.key] || g.icon,
          active: !uiState.onHome && settings.group === g.key && settings.tab === t.key
        });
      }
    }
    allItems.push({
      group: "settings",
      tab: "settings",
      label: "\u7CFB\u7EDF\u8BBE\u7F6E",
      orb: "slate",
      icon: FEATURE_ICONS.settings,
      active: !uiState.onHome && settings.group === "settings"
    });
    const tiles = allItems.map((it) => {
      const actAttrs = it.group === "settings" ? 'data-pd-act="nav-group" data-pd-group="settings"' : `data-pd-act="go-tab" data-pd-group="${it.group}" data-pd-tab="${it.tab}"`;
      return `<button class="pd-app-tile ${it.active ? "is-active" : ""}" ${actAttrs} type="button">
      <span class="pd-app-orb pd-orb-${it.orb}">${it.icon}</span>
      <span class="pd-app-lbl">${escHtml(it.label)}</span>
    </button>`;
    }).join("");
    return `<div class="pd-drawer-mask" data-pd-act="close-menu">
    <div class="pd-drawer" role="dialog" aria-label="\u5168\u90E8\u529F\u80FD\u83DC\u5355">
      <div class="pd-drawer-handle"></div>
      <div class="pd-drawer-head">
        <span class="pd-drawer-title">\u529F\u80FD\u83DC\u5355</span>
        <span class="pd-drawer-tag">ALL 16 APPS</span>
        <div class="pd-head-spacer"></div>
        <button class="pd-btn pd-btn-sm pd-drawer-home" data-pd-act="go-home" type="button">\u56DE\u6C34\u7BAD\u9F9F\u4E3B\u5C4F \u2302</button>
        <button class="pd-icon-btn" data-pd-act="close-menu" title="\u5173\u95ED\u83DC\u5355" type="button">${ICONS.close}</button>
      </div>
      <div class="pd-drawer-grid">${tiles}</div>
    </div>
  </div>`;
  }
  function renderShell(preserveScroll = true) {
    if (!_root) return;
    applyThemeAttr();
    const prevBody = _root.querySelector(".pd-body");
    const prevScrollTop = preserveScroll && prevBody ? prevBody.scrollTop : 0;
    const T = getApi();
    const chIdx = Number(T?.Game?.S?.adv?.chapter);
    const chCtx = Number.isFinite(chIdx) && T?.STORY?.CHAPTERS?.[chIdx] ? chapterName(T, chIdx) : "";
    const onHome = !!uiState.onHome;
    const grp = getActiveGroup();
    const activeTab = getActiveTabMeta(grp);
    const railBtns = NAV_GROUPS.map((g) => `<button class="pd-rail-btn ${!onHome && settings.group === g.key ? "is-active" : ""}" data-pd-act="nav-group" data-pd-group="${g.key}" type="button">${g.icon}<span>${g.label}</span></button>`).join("");
    const dockBtns = NAV_GROUPS.map((g) => `<button class="pd-dock-btn ${!onHome && !uiState.menuOpen && settings.group === g.key ? "is-active" : ""}" data-pd-act="nav-group" data-pd-group="${g.key}" type="button">${g.icon}<span>${g.label}</span></button>`).join("");
    const menuBtn = `<button class="pd-dock-btn pd-dock-menu ${uiState.menuOpen ? "is-active" : ""}" data-pd-act="toggle-menu" type="button">${ICONS.menuGrid}<span>\u5168\u90E8\u529F\u80FD</span></button>`;
    const tabsHtml = !onHome && grp.tabs.length ? `<div class="pd-tabs">${grp.tabs.map((t) => `<button class="pd-tab ${settings.tab === t.key ? "is-active" : ""}" data-pd-act="nav-tab" data-pd-tab="${t.key}" type="button">${t.label}</button>`).join("")}</div>` : "";
    const bannerIcon = FEATURE_ICONS[activeTab.key] || ICONS.monitor;
    const bannerHtml = !onHome ? `<div class="pd-banner pd-banner-${activeTab.orb || "crimson"}">
    <div class="pd-banner-left">
      <span class="pd-banner-title">${escHtml(activeTab.label === "\u4E2D\u67A2" ? "\u4F5C\u6218\u4E2D\u67A2" : activeTab.label === "\u56E2\u6218" ? "\u56E2\u6218\u6A21\u62DF" : activeTab.label === "\u5854\u5C42" ? "\u5854\u5C42\u9884\u6D4B" : activeTab.label === "\u7CD6\u679C" ? "\u7CD6\u679C\u5DE5\u5382" : activeTab.label === "\u65B9\u5757" ? "\u65B9\u5757\u9996\u9886" : activeTab.label === "\u6676\u77F3" ? "\u6676\u77F3\u57F9\u517B" : activeTab.label === "\u4EA4\u6613" ? "\u5F02\u8272\u4EA4\u6613" : activeTab.label === "\u51FA\u552E" ? "\u4E00\u952E\u51FA\u552E" : activeTab.label === "\u7981\u62DB" ? "\u7981\u62DB\u603B\u7BA1" : activeTab.label)}</span>
      <span class="pd-banner-tag">${escHtml(activeTab.tag || "ROTOM")}</span>
    </div>
    <div class="pd-banner-stripes" aria-hidden="true"></div>
    <span class="pd-banner-emblem pd-orb-${activeTab.orb || "crimson"}" aria-hidden="true">${bannerIcon}</span>
  </div>` : "";
    _root.innerHTML = `
    <div class="pd-main ${onHome ? "is-home" : ""}">
      <header class="pd-head" data-pd-drag="panel" title="\u62D6\u52A8\u79FB\u52A8\u7A97\u53E3 \xB7 \u53CC\u51FB\u590D\u4F4D">
        <span class="pd-head-dot" aria-hidden="true"></span>
        <span class="pd-head-title">\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F</span>
        <span class="pd-head-ver">V${PLUGIN_VERSION}</span>
        ${chCtx ? `<span class="pd-head-ctx">${escHtml(chCtx)}</span>` : ""}
        <div class="pd-head-spacer"></div>
        ${!onHome ? `<button class="pd-icon-btn" data-pd-act="go-home" title="\u8FD4\u56DE\u5927\u6C34\u7BAD\u9F9F\u4E3B\u5C4F" type="button">${ICONS.home}</button>` : ""}
        <button class="pd-icon-btn" data-pd-act="refresh" title="\u5237\u65B0\u5F53\u524D\u6570\u636E" type="button">${ICONS.refresh}</button>
        <button class="pd-icon-btn" data-pd-act="close" title="\u6536\u8D77\u9762\u677F" type="button">${ICONS.close}</button>
      </header>
      ${bannerHtml}
      ${tabsHtml}
      <main class="pd-body ${onHome ? "is-home-body" : ""}">${onHome ? renderHomeCover(T) : renderActiveContent()}</main>
      ${renderFeatureDrawer()}
      ${!onHome ? `<nav class="pd-dock" aria-label="\u5E95\u90E8\u5BFC\u822A">${dockBtns}${menuBtn}</nav>` : ""}
    </div>
    <nav class="pd-rail" aria-label="\u4E3B\u5BFC\u822A" aria-hidden="true">
      ${railBtns}
      <div class="pd-rail-spacer"></div>
      <button class="pd-rail-btn ${!onHome && settings.group === "settings" ? "is-active" : ""}" data-pd-act="nav-group" data-pd-group="settings" type="button">${ICONS.settings}<span>\u8BBE\u7F6E</span></button>
    </nav>`;
    const nextBody = _root.querySelector(".pd-body");
    if (nextBody && prevScrollTop > 0 && !onHome) nextBody.scrollTop = prevScrollTop;
    if (_modalHost) {
      _modalHost.innerHTML = uiState.sellModalPlan ? renderSellConfirmModal(uiState.sellModalPlan) : "";
    }
    updateFabAlert();
  }
  var _fabIdleTimer = null;
  function scheduleFabPeek() {
    if (_fabIdleTimer) clearTimeout(_fabIdleTimer);
    if (!_fab) return;
    _fab.classList.remove("is-peek");
    if (!settings.open) {
      _fabIdleTimer = setTimeout(() => {
        if (_fab && !settings.open) _fab.classList.add("is-peek");
      }, 3200);
    }
  }
  function syncMobileTopOffset() {
    if (!_root || typeof window === "undefined") return;
    if (window.innerWidth > 680) {
      _root.style.removeProperty("--pd-mobile-top");
      return;
    }
    let topPx = 0;
    try {
      const tb = document.querySelector("#topbar, .topbar, header.topbar");
      if (tb) {
        const r = tb.getBoundingClientRect();
        if (r && r.height > 16 && r.bottom >= 28 && r.bottom <= 130) {
          topPx = Math.round(r.bottom);
        }
      }
    } catch {
    }
    if (topPx >= 28) {
      _root.style.setProperty("--pd-mobile-top", `${Math.max(40, Math.min(110, topPx))}px`);
    } else {
      _root.style.removeProperty("--pd-mobile-top");
    }
  }
  function setOpen(flag, opts = {}) {
    if (!flag) {
      const curBody = _root?.querySelector(".pd-body");
      if (curBody) uiState.lastScrollTop = curBody.scrollTop;
      uiState.menuOpen = false;
    } else {
      if (opts.skipHome) {
        uiState.onHome = false;
        updateSettings({ onHome: false });
      } else if (settings.showHomeCover === false) {
        uiState.onHome = false;
      } else {
        uiState.onHome = settings.onHome === true;
      }
    }
    updateSettings({ open: !!flag });
    if (_root) {
      if (flag && window.innerWidth <= 680) {
        _root.style.top = "";
        _root.style.height = "";
        syncMobileTopOffset();
      }
      _root.classList.toggle("is-open", !!flag);
    }
    if (_fab) {
      _fab.classList.toggle("is-panel-open", !!flag);
      _fab.classList.remove("is-peek");
    }
    if (flag) {
      const staleCss = document.getElementById("pd3-style");
      if (staleCss && staleCss.dataset.ver !== PLUGIN_VERSION) staleCss.remove();
      refreshIsolatedSaveIfNeeded();
      renderShell(false);
      if (!uiState.onHome && uiState.lastScrollTop > 0) {
        const nextBody = _root?.querySelector(".pd-body");
        if (nextBody) nextBody.scrollTop = uiState.lastScrollTop;
      }
      startLiveRefresh();
    } else {
      stopLiveRefresh();
      scheduleFabPeek();
    }
  }
  function startLiveRefresh() {
    stopLiveRefresh();
    _liveTimer = setInterval(() => {
      if (!settings.open) return;
      const T = getApi();
      const body = _root?.querySelector(".pd-body");
      if (T?.Game?.S && body && body.textContent.includes("\u6B63\u5728\u8FDE\u63A5\u6E38\u620F\u6570\u636E")) {
        renderShell(false);
        return;
      }
      if (uiState.onHome) return;
      const isMonitorLive = settings.group === "monitor" && (settings.tab === "daily" || settings.tab === "train");
      const isUgLive = settings.group === "explore" && settings.tab === "underground" && !uiState.ugRunning;
      const isMegaLive = settings.group === "explore" && settings.tab === "mega";
      if (isMonitorLive || isUgLive || isMegaLive) {
        refreshIsolatedSaveIfNeeded();
        if (body) {
          const st = body.scrollTop;
          const openDetails = Array.from(body.querySelectorAll("details")).map((d) => d.open);
          body.innerHTML = renderActiveContent();
          Array.from(body.querySelectorAll("details")).forEach((d, idx) => {
            if (idx < openDetails.length) d.open = openDetails[idx];
          });
          body.scrollTop = st;
        }
        updateFabAlert();
      }
    }, 3e3);
  }
  function stopLiveRefresh() {
    if (_liveTimer) {
      clearInterval(_liveTimer);
      _liveTimer = null;
    }
  }
  async function handleAction(el) {
    const act = el.dataset.pdAct;
    if (!act) return;
    if (isIsolatedMode()) refreshIsolatedSaveIfNeeded();
    const T = getApi();
    if (act === "close") {
      uiState.menuOpen = false;
      setOpen(false);
      return;
    }
    if (act === "refresh") {
      refreshIsolatedSaveIfNeeded(true);
      if (T) hydrateDailyCloudMeta(T, { force: true }).catch(() => {
      });
      renderShell(true);
      return;
    }
    if (act === "toggle-menu") {
      uiState.menuOpen = !uiState.menuOpen;
      renderShell(true);
      return;
    }
    if (act === "close-menu") {
      uiState.menuOpen = false;
      renderShell(true);
      return;
    }
    if (act === "go-home") {
      uiState.onHome = true;
      uiState.menuOpen = false;
      uiState.lastScrollTop = 0;
      updateSettings({ onHome: true });
      renderShell(false);
      return;
    }
    if (act === "nav-group") {
      const gKey = el.dataset.pdGroup;
      const gObj = NAV_GROUPS.find((x) => x.key === gKey);
      const nextTab = gKey === "combat" ? "raid" : gObj ? gObj.tabs[0].key : "settings";
      uiState.onHome = false;
      uiState.menuOpen = false;
      uiState.lastScrollTop = 0;
      updateSettings({ group: gKey, tab: nextTab, onHome: false });
      if (T && (gKey === "combat" || gKey === "growth" || gKey === "monitor")) hydrateDailyCloudMeta(T).catch(() => {
      });
      renderShell(false);
      return;
    }
    if (act === "nav-tab") {
      uiState.onHome = false;
      uiState.menuOpen = false;
      uiState.lastScrollTop = 0;
      const nextTab = el.dataset.pdTab;
      updateSettings({ tab: nextTab, onHome: false });
      if (T && (nextTab === "candy" || nextTab === "bloc" || nextTab === "mega_prep" || nextTab === "hub" || nextTab === "daily")) {
        hydrateDailyCloudMeta(T).catch(() => {
        });
      }
      renderShell(false);
      return;
    }
    if (act === "go-tab") {
      uiState.onHome = false;
      uiState.menuOpen = false;
      uiState.lastScrollTop = 0;
      const patch = { group: el.dataset.pdGroup, tab: el.dataset.pdTab, onHome: false };
      if (el.dataset.pdRaidMode) patch.raidMode = el.dataset.pdRaidMode === "league" ? "league" : "elite";
      updateSettings(patch);
      if (T && (patch.tab === "candy" || patch.tab === "bloc" || patch.tab === "mega_prep" || patch.tab === "hub" || patch.tab === "daily")) {
        hydrateDailyCloudMeta(T).catch(() => {
        });
      }
      renderShell(false);
      return;
    }
    if (act === "set-home-cover") {
      const checked = !!el.checked;
      updateSettings({ showHomeCover: checked, ...checked ? {} : { onHome: false } });
      renderShell(true);
      return;
    }
    if (act === "set-theme") {
      updateSettings({ theme: el.dataset.pdVal });
      applyThemeAttr();
      renderShell(true);
      return;
    }
    if (act === "set-candy-at") {
      updateSettings({ candyAt: Number(el.dataset.pdVal) || 5 });
      renderShell(true);
      return;
    }
    if (act === "set-mega-2h") {
      updateSettings({ megaForecast2h: !!el.checked });
      renderShell(true);
      return;
    }
    if (act === "mega-only-missing") {
      updateSettings({ megaOnlyMissing: !!el.checked });
      renderShell(true);
      return;
    }
    if (act === "go-chapter" && T) {
      collapseOnMobileJump();
      goAdventureChapter(T, Number(el.dataset.pdCh));
      return;
    }
    if (act === "go-screen" && T) {
      const sc = String(el.dataset.pdScreen || "");
      if (sc) {
        collapseOnMobileJump();
        if (isIsolatedMode()) {
          const btn = document.querySelector(`#tabs [data-screen="${sc}"], [data-screen="${sc}"]`);
          if (btn) btn.click();
        } else if (typeof T.App?.show === "function") {
          T.App.show(sc);
        }
      }
      return;
    }
    if ((act === "open-candy" || act === "open-mon-card") && T) {
      openNativeMonDialog(T, el.dataset.pdUid);
      return;
    }
    if (act === "copy-text") {
      const ok = await copyText(el.dataset.pdText || "");
      uiState.copyToast = ok ? "\u2713 \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F" : "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236";
      renderShell(true);
      setTimeout(() => {
        uiState.copyToast = "";
        renderShell(true);
      }, 2e3);
      return;
    }
    if (act === "ug-stop") {
      taskRunner.cancel("ug");
      return;
    }
    if (act === "ug-run" && T) {
      uiState.ugRunning = true;
      uiState.ugProgress = "\u6B63\u5728\u6478\u5E95\u5168\u90E8\u7A7A\u95F2\u77FF\u6D1E\u2026";
      uiState.ugPct = 0.05;
      uiState.ugToast = "";
      renderShell(true);
      try {
        refreshFriendsPool(T, { timeoutMs: 2e3, cooldownMs: 15e3 }).catch(() => {
        });
        uiState.ugPlan = await taskRunner.run("ug", (budget) => solveUndergroundGlobal(T, {
          budget,
          onProgress: (msg, pct) => {
            uiState.ugProgress = msg;
            if (pct != null) uiState.ugPct = pct;
            patchProgressUi("ug", msg, pct);
          }
        }));
        if (uiState.ugPlan && !uiState.ugPlan.error) {
          writeCache("ug_plan", uiState.ugPlan);
          emitEvent("ug-plan-updated", uiState.ugPlan);
        }
      } catch (e) {
        if (e?.name !== "AbortError") uiState.ugPlan = { error: e?.message || "\u5730\u4E0B\u8BA1\u7B97\u5931\u8D25" };
      } finally {
        uiState.ugRunning = false;
        uiState.ugProgress = "";
        uiState.ugPct = 0;
        renderShell(true);
      }
      return;
    }
    if (act === "ug-send" && T) {
      const bay = Number(el.dataset.pdBay);
      const live = uiState.ugPlan ? deriveLiveUgPlan(T, uiState.ugPlan) : null;
      const st = (live?.steps || []).find((s) => Number(s.bay) === bay);
      if (st) {
        if (isIsolatedMode()) collapseOnMobileJump();
        const res = await prepareUndergroundBay(T, {
          bay: st.bay,
          teamUids: st.team.map((m) => m.uid),
          start: st.start
        });
        uiState.ugToast = res.msg;
        renderShell(true);
      }
      return;
    }
    if (act === "ug-fill-all" && T) {
      const live = uiState.ugPlan ? deriveLiveUgPlan(T, uiState.ugPlan) : null;
      const items = (live?.steps || []).map((st) => ({
        bay: st.bay,
        teamUids: st.team.map((m) => m.uid),
        start: st.start
      }));
      if (items.length) {
        if (isIsolatedMode()) collapseOnMobileJump();
        const res = await prepareAllUndergroundBays(T, items);
        uiState.ugToast = res.msg;
        renderShell(true);
      }
      return;
    }
    if (act === "raid-mode") {
      updateSettings({ raidMode: el.dataset.pdVal === "league" ? "league" : "elite" });
      renderShell(false);
      return;
    }
    if (act === "raid-stop") {
      taskRunner.cancel("raid");
      return;
    }
    if (act === "raid-scan" && T) {
      uiState.raidRunning = true;
      uiState.raidProgress = "\u6B63\u5728\u521D\u59CB\u5316\u96F6\u8BEF\u5DEE\u6218\u6597\u6838\u2026";
      uiState.raidPct = 0.05;
      uiState.raidToast = "";
      renderShell(true);
      try {
        uiState.raidScan = await taskRunner.run("raid", (budget) => scanEliteBatch(T, {
          includeLend: true,
          budget,
          onProgress: (msg, pct) => {
            uiState.raidProgress = msg;
            uiState.raidPct = pct || 0;
            patchProgressUi("raid", msg, pct);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.raidToast = e?.message || "\u626B\u63CF\u5931\u8D25";
      } finally {
        uiState.raidRunning = false;
        uiState.raidProgress = "";
        uiState.raidPct = 0;
        renderShell(true);
      }
      return;
    }
    if (act === "raid-filter") {
      const val = el.dataset.pdVal || "all";
      updateSettings({ raidFilter: val });
      const pillsHost = _root?.querySelector('[data-pd-role="raid-pills"]');
      const listHost = _root?.querySelector('[data-pd-role="raid-list"]');
      if (pillsHost && listHost && uiState.raidScan?.rows) {
        pillsHost.querySelectorAll('[data-pd-act="raid-filter"]').forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.pdVal === val);
        });
        listHost.innerHTML = renderEliteRowsHtml(uiState.raidScan.rows, val, uiState, getMineStatusMap(T), T);
      } else {
        renderShell(true);
      }
      return;
    }
    if (act === "raid-go" && T) {
      const zid = Number(el.dataset.pdZone);
      const tier = Number(el.dataset.pdTier);
      const row = uiState.raidScan?.rows?.find((r) => r.zoneId === zid && r.tier === tier);
      if (isIsolatedMode()) collapseOnMobileJump();
      const res = await launchRaidZone(T, {
        zoneId: zid,
        tier,
        teamUids: row ? row.team.map((m) => m.uid) : [],
        refreshFriends: true
      });
      uiState.raidLastLaunched = res.started ? `${zid}:${tier}` : "";
      uiState.raidToast = res.msg;
      renderShell(true);
      return;
    }
    if (act === "league-scan" && T) {
      uiState.leagueRunning = true;
      uiState.leagueProgress = "\u6B63\u5728\u626B\u63CF 6 \u5927\u5730\u533A\u8054\u76DF\u6218\u2026";
      uiState.leagueToast = "";
      renderShell(true);
      try {
        uiState.leagueScan = await taskRunner.run("league", (budget) => scanLeagueBatch(T, {
          includeLend: true,
          budget,
          onProgress: (msg, pct) => {
            uiState.leagueProgress = msg;
            patchProgressUi("league", msg, pct);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.leagueToast = e?.message || "\u626B\u63CF\u5931\u8D25";
      } finally {
        uiState.leagueRunning = false;
        uiState.leagueProgress = "";
        renderShell(true);
      }
      return;
    }
    if (act === "league-filter") {
      updateSettings({ leagueFilter: el.dataset.pdVal || "all" });
      renderShell(true);
      return;
    }
    if (act === "league-go" && T) {
      const reg = el.dataset.pdReg;
      const tier = Number(el.dataset.pdTier);
      const row = uiState.leagueScan?.rows?.find((r) => r.reg === reg && r.tier === tier);
      if (isIsolatedMode()) collapseOnMobileJump();
      const res = await launchLeagueBattle(T, {
        reg,
        tier,
        teamUids: row ? row.team.map((m) => m.uid) : [],
        refreshFriends: true
      });
      uiState.leagueLastLaunched = res.started ? `${reg}:${tier}` : "";
      uiState.leagueToast = res.msg;
      renderShell(true);
      return;
    }
    if (act === "tower-runs") {
      updateSettings({ towerRuns: Number(el.dataset.pdVal) || 1 });
      renderShell(true);
      return;
    }
    if (act === "tower-stop") {
      taskRunner.cancel("tower");
      return;
    }
    if (act === "tower-run" && T) {
      uiState.towerRunning = true;
      uiState.towerProgress = "\u6B63\u5728\u542F\u52A8\u5206\u7247\u8BD5\u8DD1\u2026";
      uiState.towerPct = 0.03;
      renderShell(true);
      try {
        uiState.towerRes = await taskRunner.run("tower", (budget) => runTowerTrial(T, {
          runs: settings.towerRuns || 1,
          budget,
          onProgress: (msg, pct) => {
            uiState.towerProgress = msg;
            uiState.towerPct = pct || 0;
            patchProgressUi("tower", msg, pct);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.towerRes = { error: e?.message || "\u8BD5\u8DD1\u5931\u8D25" };
      } finally {
        uiState.towerRunning = false;
        uiState.towerProgress = "";
        uiState.towerPct = 0;
        renderShell(true);
      }
      return;
    }
    if (act === "candy-run" && T) {
      uiState.candyRunning = true;
      uiState.candyProgress = "\u6B63\u5728\u6309\u4ECA\u65E5\u5C5E\u6027\u96F6\u8BEF\u5DEE\u6A21\u62DF\u51B2\u5C42\u2026";
      uiState.candyToast = "";
      renderShell(true);
      try {
        uiState.candyRes = await taskRunner.run("candy", (budget) => solveCandyRun(T, {
          budget,
          onProgress: (msg) => {
            uiState.candyProgress = msg;
            patchProgressUi("candy", msg, null);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.candyRes = { error: e?.message || "\u7CD6\u679C\u5DE5\u5382\u6A21\u62DF\u5931\u8D25" };
      } finally {
        uiState.candyRunning = false;
        uiState.candyProgress = "";
        renderShell(true);
      }
      return;
    }
    if ((act === "candy-apply" || act === "candy-go") && T && uiState.candyRes?.team) {
      if (isIsolatedMode()) collapseOnMobileJump();
      const res = await applyEventTeamAndShow(T, {
        teamKey: uiState.candyRes.teamKey || "candy",
        teamUids: uiState.candyRes.team.map((m) => m.uid),
        subPage: "candy",
        screen: "raid",
        maxLen: 6,
        autoStart: act === "candy-go"
      });
      uiState.candyToast = res.msg;
      renderShell(true);
      return;
    }
    if (act === "bloc-run" && T) {
      uiState.blocRunning = true;
      uiState.blocProgress = "\u6B63\u5728 10 \u5BA0\u5BFB\u4F18\u6392\u9635\u2026";
      uiState.blocToast = "";
      renderShell(true);
      try {
        uiState.blocRes = await taskRunner.run("bloc", (budget) => solveBlocBoss(T, {
          budget,
          onProgress: (msg) => {
            uiState.blocProgress = msg;
            patchProgressUi("bloc", msg, null);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.blocRes = { error: e?.message || "\u8BA1\u7B97\u5931\u8D25" };
      } finally {
        uiState.blocRunning = false;
        uiState.blocProgress = "";
        renderShell(true);
      }
      return;
    }
    if ((act === "bloc-apply" || act === "bloc-go") && T && uiState.blocRes?.team) {
      if (isIsolatedMode()) collapseOnMobileJump();
      const res = await applyEventTeamAndShow(T, {
        teamKey: uiState.blocRes.teamKey || "bloc",
        teamUids: uiState.blocRes.team.map((m) => m.uid),
        subPage: "bloc",
        screen: "raid",
        maxLen: 10,
        autoStart: act === "bloc-go"
      });
      uiState.blocToast = res.msg;
      renderShell(true);
      return;
    }
    if (act === "cult-opt-fuse") {
      uiState.cultAllowFuse = !!el.checked;
      return;
    }
    if (act === "cult-opt-low") {
      uiState.cultIncludeLow = !!el.checked;
      return;
    }
    if (act === "cult-run" && T) {
      uiState.cultRunning = true;
      renderShell(true);
      try {
        uiState.cultPlan = await taskRunner.run("cult", (budget) => computeCultivationPlan(T, {
          allowFuse: uiState.cultAllowFuse,
          includeLowLv: uiState.cultIncludeLow,
          budget
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.cultPlan = { error: e?.message || "\u6D4B\u7B97\u5931\u8D25" };
      } finally {
        uiState.cultRunning = false;
        renderShell(true);
      }
      return;
    }
    if (act === "cult-fuse" && T && !isIsolatedMode() && T.Underground?.fuseGems) {
      try {
        const gems = T.Game?.S?.under?.gems || {};
        for (const [k, v] of Object.entries(gems)) {
          const [tp, tiStr] = k.split(":");
          const ti = Number(tiStr);
          if ((ti === 0 || ti === 1) && Number(v) >= 3) {
            T.Underground.fuseGems(tp, ti, Math.floor(Number(v) / 3));
          }
        }
        if (T.Game?.save) T.Game.save();
      } catch {
      }
      uiState.cultPlan = await computeCultivationPlan(T, { allowFuse: uiState.cultAllowFuse, includeLowLv: uiState.cultIncludeLow });
      renderShell(true);
      return;
    }
    if (act === "mp-zone") {
      uiState.megaPrepZoneId = Number(el.value);
      return;
    }
    if (act === "mp-tier") {
      uiState.megaPrepTier = Number(el.dataset.pdVal) || 6;
      renderShell(true);
      return;
    }
    if (act === "mp-opt-lend") {
      updateSettings({ mpIncludeLend: !!el.checked });
      return;
    }
    if (act === "mp-run" && T) {
      uiState.megaPrepRunning = true;
      uiState.megaPrepProgress = "\u6B63\u5728\u7528\u96F6\u8BEF\u5DEE\u5185\u6838\u63A8\u6F14 100 \u573A\u2026";
      renderShell(true);
      try {
        uiState.megaPrepRes = await taskRunner.run("mp", (budget) => runMegaPrep(T, uiState.megaPrepZoneId, {
          tier: uiState.megaPrepTier,
          includeLend: settings.mpIncludeLend !== false,
          budget,
          onProgress: (msg) => {
            uiState.megaPrepProgress = msg;
            patchProgressUi("mp", msg, null);
          }
        }));
      } catch (e) {
        if (e?.name !== "AbortError") uiState.megaPrepRes = { error: e?.message || "\u63A8\u6F14\u5931\u8D25" };
      } finally {
        uiState.megaPrepRunning = false;
        uiState.megaPrepProgress = "";
        renderShell(true);
      }
      return;
    }
    if (act === "sell-mode") {
      uiState.sellMode = el.dataset.pdVal === "berry" ? "berry" : "evo";
      uiState.sellKeepEach = uiState.sellMode === "berry" ? 20 : 1;
      uiState.sellMsg = "";
      renderShell(true);
      return;
    }
    if (act === "sell-keep") {
      uiState.sellKeepEach = Number(el.dataset.pdVal) || 1;
      renderShell(true);
      return;
    }
    if (act === "sell-open-modal" && T) {
      uiState.sellModalPlan = buildOneClickSellPlan(T, uiState.sellMode, uiState.sellKeepEach);
      renderShell(true);
      return;
    }
    if (act === "sell-close-modal") {
      uiState.sellModalPlan = null;
      renderShell(true);
      return;
    }
    if (act === "sell-confirm" && T && uiState.sellModalPlan) {
      const plan = uiState.sellModalPlan;
      uiState.sellModalPlan = null;
      if (isIsolatedMode()) {
        uiState.sellMsg = `\u6B63\u5728\u624B\u673A\u771F DOM \u81EA\u52A8\u5207\u5546\u5E97\u51FA\u552E\uFF080/${plan.sell.length}\uFF09\u2026`;
        renderShell(true);
        const r = await executeDomSellBatch(plan.sell, (idx, tot, nm) => {
          uiState.sellMsg = `\u6B63\u5728\u51FA\u552E ${idx}/${tot}\uFF1A${nm}\u2026`;
          renderShell(true);
        });
        uiState.sellMsg = r.totalSold > 0 ? `\u2713 \u624B\u673A\u7AEF\u5DF2\u5B89\u5168\u51FA\u552E ${r.totalSold} \u4EF6\u591A\u4F59\u7269\u54C1\uFF0C\u9884\u8BA1\u5165\u8D26 +${Math.round(r.earned).toLocaleString("zh-CN")} \u20BD` : r.failed ? `\u51FA\u552E\u4E2D\u65AD\uFF1A${r.failed}` : "\u672A\u5728\u5546\u5E97\u51FA\u552E\u5217\u8868\u627E\u5230\u5BF9\u5E94\u7269\u54C1\uFF0C\u8BF7\u786E\u8BA4\u5DF2\u89E3\u9501\u5546\u5E97\u540E\u91CD\u8BD5";
        renderShell(true);
        return;
      }
      let sold = 0;
      let earned = 0;
      try {
        const sellFn = typeof T.Game?.sell === "function" ? T.Game.sell : T.Game?.sellItem;
        for (const item of plan.sell) {
          if (typeof sellFn === "function") {
            const ret = sellFn.call(T.Game, item.key, item.sellCount);
            sold += item.sellCount;
            if (Number.isFinite(Number(ret)) && Number(ret) > 0) earned += Number(ret);
          }
        }
        if (T.Game?.save) T.Game.save();
      } catch {
      }
      const moneyShown = earned > 0 ? earned : Math.round(plan.totalMoney);
      uiState.sellMsg = `\u2713 \u5DF2\u51FA\u552E ${sold} \u4EF6\u591A\u4F59\u7269\u54C1\uFF0C\u5B9E\u9645\u5165\u8D26 +${Math.round(moneyShown).toLocaleString("zh-CN")} \u20BD`;
      renderShell(true);
      return;
    }
    if (act === "ban-auto" && T && !isIsolatedMode()) {
      let cnt = 0;
      const team = T.Game?.teamMons?.() || [];
      for (const m of team) {
        const learn = T.Game.learnOf?.(Object.assign({}, m, { ban: [] })) || [];
        const bans = new Set(Array.isArray(m.ban) ? m.ban : []);
        for (const [atLv, key] of learn) {
          if (atLv <= (m.level || 1) && (Number(T.Game.movePower?.(key, m)) || 0) <= 0 && !T.STATUS?.MOVES?.[key]) {
            if (!bans.has(key)) {
              bans.add(key);
              cnt++;
            }
          }
        }
        m.ban = Array.from(bans);
      }
      if (T.Game?.save) T.Game.save();
      uiState.banMsg = `\u2713 \u5DF2\u81EA\u52A8\u7981\u7528 ${cnt} \u4E2A\u65E0\u4F24\u5BB3\u53D8\u5316\u6280`;
      renderShell(true);
      return;
    }
    if (act === "ban-clear" && T && !isIsolatedMode()) {
      for (const m of T.Game?.teamMons?.() || []) m.ban = [];
      if (T.Game?.save) T.Game.save();
      uiState.banMsg = "\u2713 \u5DF2\u6062\u590D\u51FA\u6218\u961F\u4F0D\u5168\u90E8\u62DB\u5F0F";
      renderShell(true);
      return;
    }
    if (act === "ban-toggle" && T && !isIsolatedMode()) {
      const m = T.Game?.getMon?.(el.dataset.pdUid);
      const mv = el.dataset.pdMove;
      if (m && mv) {
        const set = new Set(Array.isArray(m.ban) ? m.ban : []);
        if (set.has(mv)) set.delete(mv);
        else set.add(mv);
        m.ban = Array.from(set);
        if (T.Game?.save) T.Game.save();
        renderShell(true);
      }
      return;
    }
    if (act === "sync-push") {
      uiState.syncBusy = true;
      uiState.syncErr = "";
      renderShell(true);
      try {
        await pushGistSync(getDayKey(T));
      } catch (e) {
        uiState.syncErr = e?.message || "\u4E0A\u4F20\u5931\u8D25";
      } finally {
        uiState.syncBusy = false;
        renderShell(true);
      }
      return;
    }
    if (act === "sync-pull") {
      uiState.syncBusy = true;
      uiState.syncErr = "";
      renderShell(true);
      try {
        await pullGistSync(getDayKey(T));
        applyThemeAttr();
      } catch (e) {
        uiState.syncErr = e?.message || "\u62C9\u53D6\u5931\u8D25";
      } finally {
        uiState.syncBusy = false;
        renderShell(true);
      }
      return;
    }
    if (act === "sync-export-code") {
      uiState.offlineCodeBox = exportOfflineCode(getDayKey(T));
      await copyText(uiState.offlineCodeBox);
      updateSettings({ syncMsg: "\u2713 \u5DF2\u751F\u6210\u5E76\u590D\u5236\u79BB\u7EBF\u540C\u6B65\u7801" });
      renderShell(true);
      return;
    }
    if (act === "sync-import-code") {
      const code = typeof prompt === "function" ? prompt("\u8BF7\u7C98\u8D34\u53E6\u4E00\u53F0\u8BBE\u5907\u5BFC\u51FA\u7684\u79BB\u7EBF\u540C\u6B65\u7801\uFF08PD3:...\uFF09\uFF1A") : "";
      if (code) {
        try {
          importOfflineCode(code, getDayKey(T));
          uiState.syncErr = "";
          applyThemeAttr();
        } catch (e) {
          uiState.syncErr = e?.message || "\u540C\u6B65\u7801\u65E0\u6548";
        }
        renderShell(true);
      }
      return;
    }
    if (act === "check-update") {
      uiState.updateBusy = true;
      renderShell(true);
      try {
        const r = await checkPluginUpdate();
        uiState.updateInfo = r.ok ? { hasUpdate: r.hasUpdate, latest: r.latest, downloadUrl: r.downloadUrl, msg: r.hasUpdate ? `\u53D1\u73B0\u65B0\u7248\u672C V${r.latest}\uFF08\u5F53\u524D V${r.current}\uFF09` : `\u5DF2\u662F\u6700\u65B0\u7248\u672C V${r.current}` } : { hasUpdate: false, msg: r.msg || "\u68C0\u67E5\u5931\u8D25" };
      } finally {
        uiState.updateBusy = false;
        renderShell(true);
      }
      return;
    }
  }
  function bindFabDrag(fab) {
    let sx = 0, sy = 0, ox = 0, oy = 0, w = 46, h = 46, moved = false, active = false;
    fab.style.touchAction = "none";
    const startDrag = (cx, cy) => {
      const rect = fab.getBoundingClientRect();
      sx = cx;
      sy = cy;
      ox = rect.left;
      oy = rect.top;
      w = rect.width || 46;
      h = rect.height || 46;
      moved = false;
      _fabDragged = false;
      active = true;
    };
    const moveDrag = (cx, cy, ev) => {
      if (!active) return;
      const dx = cx - sx, dy = cy - sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) {
        moved = true;
        _fabDragged = true;
      }
      if (!moved) return;
      if (ev && ev.cancelable) ev.preventDefault();
      const nx = Math.max(8, Math.min(window.innerWidth - w - 8, ox + dx));
      const ny = Math.max(8, Math.min(window.innerHeight - h - 8, oy + dy));
      fab.style.left = `${nx}px`;
      fab.style.top = `${ny}px`;
      fab.style.right = "auto";
      fab.style.bottom = "auto";
    };
    const endDrag = () => {
      if (!active) return;
      active = false;
      if (moved) {
        const r = fab.getBoundingClientRect();
        updateSettings({ fabX: Math.round(r.left), fabY: Math.round(r.top) });
        setTimeout(() => {
          _fabDragged = false;
        }, 120);
      }
    };
    fab.addEventListener("touchstart", (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      startDrag(t.clientX, t.clientY);
    }, { passive: true });
    fab.addEventListener("touchmove", (e) => {
      const t = e.touches && e.touches[0];
      if (!t) return;
      moveDrag(t.clientX, t.clientY, e);
    }, { passive: false });
    fab.addEventListener("touchend", endDrag, { passive: true });
    fab.addEventListener("touchcancel", endDrag, { passive: true });
    fab.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      startDrag(e.clientX, e.clientY);
      try {
        fab.setPointerCapture?.(e.pointerId);
      } catch {
      }
      const onMove = (me) => moveDrag(me.clientX, me.clientY, me);
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        endDrag();
      };
      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });
  }
  function clampFloatingPositions() {
    if (_fab && settings.fabX != null && settings.fabY != null) {
      const w = _fab.offsetWidth || 50, h = _fab.offsetHeight || 50;
      const nx = Math.max(8, Math.min(window.innerWidth - w - 8, settings.fabX));
      const ny = Math.max(8, Math.min(window.innerHeight - h - 8, settings.fabY));
      _fab.style.left = `${nx}px`;
      _fab.style.top = `${ny}px`;
      _fab.style.right = "auto";
      _fab.style.bottom = "auto";
    }
    if (_root) {
      syncMobileTopOffset();
      if (window.innerWidth <= 820) {
        _root.style.left = "";
        _root.style.top = "";
        _root.style.right = "";
        _root.style.height = "";
      } else if (settings.panelX != null && settings.panelY != null) {
        _root.style.height = "";
        const nx = Math.max(8, Math.min(window.innerWidth - 440, settings.panelX));
        const ny = Math.max(8, Math.min(window.innerHeight - 120, settings.panelY));
        _root.style.left = `${nx}px`;
        _root.style.top = `${ny}px`;
        _root.style.right = "auto";
      } else {
        _root.style.height = "";
      }
    }
  }
  function mountShell(iconDataUri) {
    if (_root) return;
    document.querySelectorAll("#pd-fab, #pd-app, #pd-modal-host").forEach((el) => el.remove());
    const oldCss = document.getElementById("pd3-style");
    if (oldCss && oldCss.dataset.ver !== PLUGIN_VERSION) oldCss.remove();
    installScrollGuard();
    _fab = document.createElement("button");
    _fab.id = "pd-fab";
    _fab.type = "button";
    _fab.title = `\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F V${PLUGIN_VERSION}\uFF08\u6D1B\u6258\u59C6\u6F2B\u753B\u5F15\u64CE \xB7 \u53EF\u81EA\u7531\u62D6\u52A8\uFF09`;
    _fab.innerHTML = `${ROTOM_FAB_SVG}<i class="pd-fab-dot"></i>`;
    void iconDataUri;
    _fab.addEventListener("pointerenter", () => _fab.classList.remove("is-peek"));
    _fab.addEventListener("pointerleave", scheduleFabPeek);
    _fab.addEventListener("click", () => {
      if (_fabDragged) return;
      setOpen(!settings.open);
    });
    bindFabDrag(_fab);
    document.body.appendChild(_fab);
    _root = document.createElement("section");
    _root.id = "pd-app";
    _root.setAttribute("aria-label", "\u8DD1\u7237\u7684\u6C34\u7BAD\u9F9F \u6D1B\u6258\u59C6\u6F2B\u753B\u5F15\u64CE\u9762\u677F");
    document.body.appendChild(_root);
    clampFloatingPositions();
    _modalHost = document.createElement("div");
    _modalHost.id = "pd-modal-host";
    _modalHost.className = "pd-nw-root";
    document.body.appendChild(_modalHost);
    const onEventTrigger = (ev) => {
      const el = ev.target.closest("[data-pd-act]");
      if (!el) return;
      if (el.classList.contains("pd-drawer-mask") && ev.target !== el) return;
      if (ev.type === "change" && !["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) return;
      if (ev.type === "click" && ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName) && el.type !== "checkbox") return;
      if (el.dataset.pdAct === "input-gist-token") {
        updateSettings({ gistToken: el.value });
        return;
      }
      if (el.dataset.pdAct === "input-gist-id") {
        updateSettings({ gistId: el.value });
        return;
      }
      handleAction(el, ev);
    };
    _root.addEventListener("click", onEventTrigger);
    _root.addEventListener("change", onEventTrigger);
    const onImgErr = (ev) => {
      const img = ev && ev.target;
      if (!img || img.tagName !== "IMG") return;
      img.style.display = "none";
      if (img.classList.contains("pd-fab-sp") && img.nextElementSibling) {
        img.nextElementSibling.style.display = "block";
      }
    };
    _root.addEventListener("error", onImgErr, true);
    _fab.addEventListener("error", onImgErr, true);
    _root.addEventListener("input", (ev) => {
      const el = ev.target.closest("[data-pd-act]");
      if (!el) return;
      if (el.dataset.pdAct === "input-gist-token") updateSettings({ gistToken: el.value });
      if (el.dataset.pdAct === "input-gist-id") updateSettings({ gistId: el.value });
    });
    _modalHost.addEventListener("click", (ev) => {
      if (ev.target && ev.target.dataset && ev.target.dataset.pdMask === "1") {
        uiState.sellModalPlan = null;
        renderShell(true);
        return;
      }
      onEventTrigger(ev);
    });
    _root.addEventListener("dblclick", (e) => {
      const head = e.target.closest('[data-pd-drag="panel"]');
      if (!head || e.target.closest("button")) return;
      _root.style.left = "";
      _root.style.top = "";
      _root.style.right = "";
      _root.style.height = "";
      updateSettings({ panelX: null, panelY: null });
    });
    let _sheetDrag = null;
    _root.addEventListener("touchstart", (e) => {
      if (window.innerWidth > 680) return;
      const head = e.target.closest('[data-pd-drag="panel"]');
      const t = e.touches && e.touches[0];
      if (!head || !t || e.target.closest("button")) return;
      const rect = _root.getBoundingClientRect();
      _sheetDrag = { sy: t.clientY, ot: rect.top, dy: 0 };
    }, { passive: true });
    _root.addEventListener("touchmove", (e) => {
      if (!_sheetDrag) return;
      const t = e.touches && e.touches[0];
      if (!t) return;
      const dy = t.clientY - _sheetDrag.sy;
      _sheetDrag.dy = dy;
      if (Math.abs(dy) > 4 && e.cancelable) e.preventDefault();
      const minTop = 36;
      const maxTop = Math.round(window.innerHeight * 0.58);
      const nt = Math.max(minTop, Math.min(maxTop, Math.round(_sheetDrag.ot + dy)));
      _root.style.top = `${nt}px`;
      _root.style.height = "";
    }, { passive: false });
    const finishSheetDrag = () => {
      if (!_sheetDrag) return;
      const dy = _sheetDrag.dy;
      _sheetDrag = null;
      if (dy > 140) {
        _root.style.top = "";
        _root.style.height = "";
        setOpen(false);
      }
    };
    _root.addEventListener("touchend", finishSheetDrag, { passive: true });
    _root.addEventListener("touchcancel", finishSheetDrag, { passive: true });
    _root.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      const head = e.target.closest('[data-pd-drag="panel"]');
      if (!head || window.innerWidth <= 680 || e.target.closest("button")) return;
      const rect = _root.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY, ox = rect.left, oy = rect.top;
      const onMove = (me) => {
        const nx = Math.max(8, Math.min(window.innerWidth - rect.width - 8, ox + me.clientX - sx));
        const ny = Math.max(8, Math.min(window.innerHeight - 60, oy + me.clientY - sy));
        _root.style.left = `${nx}px`;
        _root.style.top = `${ny}px`;
        _root.style.right = "auto";
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        const r = _root.getBoundingClientRect();
        updateSettings({ panelX: Math.round(r.left), panelY: Math.round(r.top) });
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
    window.addEventListener("resize", clampFloatingPositions);
    try {
      window.visualViewport?.addEventListener?.("resize", syncMobileTopOffset);
    } catch {
    }
    onEvent("api-ready", () => {
      const T = getApi();
      if (T) {
        hydrateDailyCloudMeta(T).catch(() => {
        });
        const spImg = _fab?.querySelector(".pd-fab-sp");
        if (spImg && typeof T.UI?.monSrc === "function") {
          const src = T.UI.monSrc(9, false);
          if (src) spImg.src = src;
        }
      }
      if (settings.open) renderShell(false);
      else updateFabAlert();
    });
    onEvent("save-ready", () => {
      const T = getApi();
      if (T) hydrateDailyCloudMeta(T).catch(() => {
      });
      if (settings.open) renderShell(false);
      else updateFabAlert();
    });
    onEvent("daily-meta-ready", () => {
      if (settings.open) renderShell(true);
    });
    onEvent("open-tab", (d) => {
      if (!d) return;
      uiState.onHome = false;
      uiState.menuOpen = false;
      uiState.lastScrollTop = 0;
      const patch = { group: d.group || "monitor", tab: d.tab || "daily", onHome: false };
      if (d.raidMode) patch.raidMode = d.raidMode;
      updateSettings(patch);
      setOpen(true, { skipHome: true });
    });
    try {
      window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener?.("change", applyThemeAttr);
    } catch {
    }
    applyThemeAttr();
    if (settings.open) setOpen(true);
    else {
      updateFabAlert();
      scheduleFabPeek();
    }
    try {
      if (getNetCapability().canBypassCsp) {
        setTimeout(() => {
          checkPluginUpdate().then((r) => {
            if (r && r.ok) {
              uiState.updateInfo = {
                hasUpdate: !!r.hasUpdate,
                latest: r.latest,
                downloadUrl: r.downloadUrl,
                msg: r.hasUpdate ? `\u53D1\u73B0\u65B0\u7248\u672C V${r.latest}\uFF08\u5F53\u524D V${r.current}\uFF09` : `\u5DF2\u662F\u6700\u65B0\u7248\u672C V${r.current}`
              };
              updateFabAlert();
            }
          }).catch(() => {
          });
        }, 3e3);
      }
    } catch {
    }
  }

  // src/main.js
  var MY_BUILD_TAG = `${PLUGIN_VERSION}.release`;
  function claimCrossSandboxOwner() {
    try {
      const de = typeof document !== "undefined" && document.documentElement;
      if (!de) return true;
      const prevVer = de.dataset.pdOwnerVer || "";
      const prevTag = de.dataset.pdOwnerTag || "";
      if (prevVer) {
        const cmp = compareVersion(PLUGIN_VERSION, prevVer);
        if (cmp < 0 || cmp === 0 && prevTag === MY_BUILD_TAG) return false;
      }
      de.dataset.pdOwnerVer = PLUGIN_VERSION;
      de.dataset.pdOwnerTag = MY_BUILD_TAG;
    } catch {
    }
    return true;
  }
  var _isPrimaryOwner = claimCrossSandboxOwner();
  if (_isPrimaryOwner) installEarlyCapture();
  function injectStyles() {
    const oldSt = document.getElementById("pd3-style");
    if (oldSt && oldSt.dataset.ver !== PLUGIN_VERSION) oldSt.remove();
    let st = document.getElementById("pd33-style");
    if (!st) {
      st = document.createElement("style");
      st.id = "pd33-style";
      st.dataset.ver = PLUGIN_VERSION;
    } else {
      st.dataset.ver = PLUGIN_VERSION;
    }
    st.textContent = true ? '#pd-app,.pd-nw-root{--pd-font: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif;--pd-rotom: #dc1d34;--pd-rotom-2: #ef233c;--pd-rotom-dark: #a61428;--pd-rotom-glow: rgba(220, 29, 52, .28);--pd-ink: #121622;--pd-bg: #eef1f7;--pd-dot: rgba(18, 22, 34, .06);--pd-slash: rgba(220, 29, 52, .08);--pd-surface: #ffffff;--pd-surface-2: #f6f8fc;--pd-surface-3: #e3e8f2;--pd-bezel-bg: #141824;--pd-bezel-text: #f8fafc;--pd-border: #252d42;--pd-border-soft: #cfd7e6;--pd-text: #0f172a;--pd-text-sub: #334155;--pd-text-muted: #475569;--pd-accent: #dc1d34;--pd-accent-hover: #be123c;--pd-accent-soft: #fff1f2;--pd-on-accent: #ffffff;--pd-cyan: #0369a1;--pd-good: #15803d;--pd-good-bg: #f0fdf4;--pd-good-bd: #86efac;--pd-warn: #78350f;--pd-warn-strong: #b45309;--pd-warn-bg: #fef3c7;--pd-warn-bd: #f59e0b;--pd-danger: #dc2626;--pd-danger-bg: #fef2f2;--pd-danger-bd: #fca5a5;--pd-on-danger: #ffffff;--pd-tier-4: #7c3aed;--pd-tier-4-bg: #f5f3ff;--pd-tier-4-bd: #c4b5fd;--pd-tier-3: #b45309;--pd-tier-3-bg: #fffbeb;--pd-tier-3-bd: #fcd34d;--pd-tier-2: #1d4ed8;--pd-tier-2-bg: #eff6ff;--pd-tier-2-bd: #93c5fd;--pd-tier-1: #15803d;--pd-tier-1-bg: #f0fdf4;--pd-tier-1-bd: #86efac;--pd-tier-0: #475569;--pd-tier-0-bg: #f1f5f9;--pd-tier-0-bd: #cbd5e1;--pd-card-shadow: 2px 2px 0 rgba(18, 22, 34, .16);--pd-shadow: 0 18px 46px rgba(10, 14, 24, .34);--pd-radius: 16px;--pd-radius-sm: 8px}#pd-app[data-pd-theme=dark],.pd-nw-root[data-pd-theme=dark]{--pd-rotom: #e62438;--pd-rotom-2: #ff334b;--pd-rotom-dark: #9f1224;--pd-rotom-glow: rgba(230, 36, 56, .36);--pd-ink: #05070c;--pd-bg: #0d1017;--pd-dot: rgba(255, 255, 255, .045);--pd-slash: rgba(230, 36, 56, .14);--pd-surface: #151a26;--pd-surface-2: #1d2435;--pd-surface-3: #273047;--pd-bezel-bg: #090b11;--pd-bezel-text: #f8fafc;--pd-border: #333e57;--pd-border-soft: rgba(148, 163, 184, .2);--pd-text: #f4f7fb;--pd-text-sub: #d2dbe9;--pd-text-muted: #94a3b8;--pd-accent: #e62438;--pd-accent-hover: #ff334b;--pd-accent-soft: rgba(230, 36, 56, .18);--pd-on-accent: #ffffff;--pd-cyan: #38bdf8;--pd-good: #34d399;--pd-good-bg: rgba(16, 185, 129, .15);--pd-good-bd: rgba(52, 211, 153, .42);--pd-warn: #fde68a;--pd-warn-strong: #fbbf24;--pd-warn-bg: rgba(245, 158, 11, .16);--pd-warn-bd: rgba(251, 191, 36, .46);--pd-danger: #fb7185;--pd-danger-bg: rgba(244, 63, 94, .18);--pd-danger-bd: rgba(251, 113, 133, .46);--pd-on-danger: #ffffff;--pd-tier-4: #c4b5fd;--pd-tier-4-bg: rgba(167, 139, 250, .18);--pd-tier-4-bd: rgba(167, 139, 250, .46);--pd-tier-3: #fbbf24;--pd-tier-3-bg: rgba(251, 191, 36, .18);--pd-tier-3-bd: rgba(251, 191, 36, .46);--pd-tier-2: #60a5fa;--pd-tier-2-bg: rgba(96, 165, 250, .18);--pd-tier-2-bd: rgba(96, 165, 250, .46);--pd-tier-1: #4ade80;--pd-tier-1-bg: rgba(74, 222, 128, .16);--pd-tier-1-bd: rgba(74, 222, 128, .42);--pd-tier-0: #cbd5e1;--pd-tier-0-bg: rgba(148, 163, 184, .16);--pd-tier-0-bd: rgba(148, 163, 184, .34);--pd-card-shadow: 3px 3px 0 #05070c;--pd-shadow: 0 22px 54px rgba(0, 0, 0, .72), 0 0 24px rgba(230, 36, 56, .24)}:where(#pd-app,#pd-app *,.pd-nw-root,.pd-nw-root *){box-sizing:border-box;font-family:var(--pd-font);-webkit-tap-highlight-color:transparent}#pd-fab{position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(76px,calc(env(safe-area-inset-bottom) + 64px));z-index:99990;width:56px;height:56px;border-radius:50%;border:2.5px solid var(--pd-rotom);background:radial-gradient(circle at 32% 28%,#1d75f0,#0d47b5 62%,#081e4f);color:#fff;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;user-select:none;touch-action:none;box-shadow:0 6px 16px #0e47b57a,2px 2px #07080d;transition:transform .16s ease,opacity .2s ease,box-shadow .16s ease}#pd-fab.is-peek{opacity:.78;transform:translate(10px) scale(.92)}#pd-fab:hover{opacity:1;transform:scale(1.08) rotate(-3deg);box-shadow:0 8px 20px #e6243885,2px 2px #07080d}#pd-fab:active{transform:scale(.92)}#pd-fab .pd-fab-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;pointer-events:none}#pd-fab .pd-fab-sp{width:100%;height:100%;object-fit:contain;image-rendering:pixelated;transform:scale(1.62) translate(2%,-10%);filter:drop-shadow(1.5px 0 0 #ffffff) drop-shadow(-1.5px 0 0 #ffffff) drop-shadow(0 1.5px 0 #ffffff) drop-shadow(0 -1.5px 0 #ffffff);pointer-events:none}#pd-fab .pd-fab-fallback{width:44px;height:44px;pointer-events:none}#pd-fab .pd-rotom-svg{width:54px;height:54px;display:block;pointer-events:none}#pd-fab .pd-fab-dot{position:absolute;top:2px;right:2px;width:12px;height:12px;border-radius:50%;background:#facc15;border:2px solid #111319;box-shadow:0 0 8px #facc15e6;display:none}#pd-fab.has-alert .pd-fab-dot{display:block}#pd-app{position:fixed;top:22px;right:16px;width:424px;max-width:calc(100vw - 24px);height:min(88vh,800px);z-index:99995;display:none;background:var(--pd-bg);color:var(--pd-text);border:3px solid var(--pd-rotom);border-radius:var(--pd-radius);box-shadow:var(--pd-shadow);overflow:hidden;font-size:13px;line-height:1.45}#pd-app.is-open{display:flex;flex-direction:column}.pd-rail{display:none}.pd-main{position:relative;flex:1 1 0%;min-width:0;min-height:0;height:100%;overflow:hidden;display:flex;flex-direction:column;background:var(--pd-bg)}.pd-head{height:36px;flex:0 0 36px;display:flex;align-items:center;gap:6px;padding:0 10px;background:var(--pd-bezel-bg);color:var(--pd-bezel-text);border-bottom:1px solid rgba(255,255,255,.08);cursor:move;user-select:none}.pd-head-dot{width:8px;height:8px;border-radius:50%;background:#ef233c;box-shadow:0 0 8px #ef233c;flex-shrink:0}.pd-head-title{font-size:13px;font-weight:800;letter-spacing:.3px;color:#fff;white-space:nowrap}.pd-head-ver{font-size:10.5px;font-weight:800;padding:1px 6px;border-radius:4px;background:var(--pd-rotom);color:#fff;transform:skew(-10deg);font-variant-numeric:tabular-nums;white-space:nowrap}.pd-head-spacer{flex:1;min-width:4px}.pd-head-coin{font-size:11px;font-weight:800;color:#facc15;background:#facc1524;border:1px solid rgba(250,204,21,.36);border-radius:999px;padding:2px 8px;white-space:nowrap}.pd-icon-btn{width:26px;height:26px;border-radius:6px;border:1px solid transparent;background:#ffffff0f;color:#cbd5e1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex-shrink:0;transition:background .14s,color .14s}.pd-icon-btn:hover{background:#e6243840;color:#fff}.pd-icon-btn.is-active{background:var(--pd-rotom);color:#fff}.pd-icon-btn svg{width:15px;height:15px}.pd-head-gear{display:inline-flex}.pd-banner{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:7px 11px;background:linear-gradient(100deg,#161b29,#111420 70%,#1d121a);border-bottom:2px solid var(--pd-rotom);color:#fff;overflow:hidden}#pd-app[data-pd-theme=light] .pd-banner{background:linear-gradient(100deg,#181c28,#23293a 75%,#321620)}.pd-banner-left{display:flex;align-items:center;gap:7px;flex-shrink:0}.pd-banner-title{font-size:16px;font-weight:900;letter-spacing:.6px;color:#fff;text-shadow:2px 2px 0 rgba(0,0,0,.65);white-space:nowrap}.pd-banner-tag{font-size:10px;font-weight:900;letter-spacing:.9px;padding:2px 7px;border-radius:3px;background:var(--pd-rotom);color:#fff;transform:skew(-12deg);box-shadow:2px 2px #00000073;white-space:nowrap}.pd-banner-violet .pd-banner-tag{background:#7c3aed}.pd-banner-cyan .pd-banner-tag{background:#0284c7}.pd-banner-amber .pd-banner-tag{background:#d97706}.pd-banner-emerald .pd-banner-tag{background:#059669}.pd-banner-orange .pd-banner-tag{background:#ea580c}.pd-banner-indigo .pd-banner-tag{background:#4f46e5}.pd-banner-pink .pd-banner-tag{background:#db2777}.pd-banner-teal .pd-banner-tag{background:#0d9488}.pd-banner-sky .pd-banner-tag{background:#0284c7}.pd-banner-rose .pd-banner-tag{background:#e11d48}.pd-banner-gold .pd-banner-tag{background:#ca8a04}.pd-banner-lime .pd-banner-tag{background:#65a30d}.pd-banner-slate .pd-banner-tag{background:#475569}.pd-banner-stripes{flex:1 1 auto;height:11px;min-width:16px;opacity:.55;background:repeating-linear-gradient(-58deg,rgba(255,255,255,.68) 0 2.5px,transparent 2.5px 7px)}.pd-banner-emblem{width:28px;height:28px;border-radius:50%;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:#141926;border:2px solid var(--pd-rotom);color:#fff;box-shadow:0 0 10px #e6243859}.pd-banner-emblem svg{width:15px;height:15px}.pd-tabs{display:flex;align-items:center;gap:5px;padding:7px 10px;background:var(--pd-surface);border-bottom:1.5px solid var(--pd-border-soft);overflow-x:auto;scrollbar-width:none;flex:0 0 auto;touch-action:pan-x}.pd-tabs::-webkit-scrollbar{display:none}#pd-app .pd-tab{position:relative;border:1.5px solid var(--pd-border-soft);border-radius:6px;background:var(--pd-surface-2);color:var(--pd-text-sub);font-size:12px;font-weight:700;padding:5px 10px;white-space:nowrap;cursor:pointer;transition:background .14s,color .14s,border-color .14s,transform .12s}#pd-app .pd-tab:hover{border-color:var(--pd-rotom);color:var(--pd-text)}#pd-app .pd-tab.is-active{background:var(--pd-rotom);border-color:var(--pd-rotom);color:#fff;box-shadow:2px 2px 0 var(--pd-ink)}.pd-body{flex:1 1 0%;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:10px 10px 18px;display:flex;flex-direction:column;gap:9px;scrollbar-width:thin;scrollbar-color:rgba(230,36,56,.55) transparent;background-color:var(--pd-bg);background-image:linear-gradient(135deg,transparent 76%,var(--pd-slash) 76%,rgba(230,36,56,.03) 93%,transparent 93%),radial-gradient(var(--pd-dot) 1.2px,transparent 1.2px);background-size:100% 100%,9px 9px}.pd-body::-webkit-scrollbar,.pd-drawer::-webkit-scrollbar,.pd-modal-list::-webkit-scrollbar{width:5px;height:5px}.pd-body::-webkit-scrollbar-track,.pd-drawer::-webkit-scrollbar-track,.pd-modal-list::-webkit-scrollbar-track{background:transparent}.pd-body::-webkit-scrollbar-thumb,.pd-drawer::-webkit-scrollbar-thumb,.pd-modal-list::-webkit-scrollbar-thumb{background:#e624387a;border-radius:999px}.pd-body::-webkit-scrollbar-thumb:hover,.pd-drawer::-webkit-scrollbar-thumb:hover,.pd-modal-list::-webkit-scrollbar-thumb:hover{background:#e62438cc}.pd-body>*{flex-shrink:0}.pd-dock{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;background:var(--pd-bezel-bg);border-top:2px solid rgba(230,36,56,.65);padding:5px 6px 6px;flex:0 0 auto;position:relative;z-index:25}#pd-app .pd-dock-btn{border:1px solid transparent;background:transparent;color:#94a3b8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:44px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer;padding:4px 2px;transition:background .14s,color .14s,transform .12s}#pd-app .pd-dock-btn:hover{background:#ffffff12;color:#f8fafc}#pd-app .pd-dock-btn.is-active{background:var(--pd-rotom);color:#fff;box-shadow:0 2px 10px #e6243873}#pd-app .pd-dock-btn svg{width:18px;height:18px;flex-shrink:0}#pd-app .pd-dock-btn span{white-space:nowrap}.pd-drawer-mask{position:absolute;inset:36px 0 56px;z-index:22;background:#06080ed6;display:flex;flex-direction:column;justify-content:flex-end;padding:10px 8px 6px}.pd-main.is-home .pd-drawer-mask{inset:36px 0 0}.pd-drawer{background:#121622;color:#f8fafc;border:2px solid var(--pd-rotom);border-radius:16px;padding:8px 10px 12px;box-shadow:0 -10px 30px #000000a6;display:flex;flex-direction:column;gap:8px;max-height:100%;overflow-y:auto}.pd-drawer-handle{width:36px;height:4px;border-radius:999px;background:#ffffff40;margin:0 auto}.pd-drawer-head{display:flex;align-items:center;gap:7px;padding:0 2px}.pd-drawer-title{font-size:13.5px;font-weight:900;color:#fff}.pd-drawer-tag{font-size:9.5px;font-weight:800;letter-spacing:.7px;padding:1px 6px;border-radius:3px;background:var(--pd-rotom);color:#fff;transform:skew(-10deg)}.pd-drawer-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 6px}#pd-app .pd-app-tile{border:none;background:transparent;color:#e2e8f0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:4px 2px;border-radius:10px;cursor:pointer;transition:transform .14s,background .14s}#pd-app .pd-app-tile:hover{background:#ffffff0f;transform:translateY(-2px)}#pd-app .pd-app-tile.is-active .pd-app-lbl{color:#ff6b7d;font-weight:800}#pd-app .pd-app-tile.is-active .pd-app-orb{box-shadow:0 0 0 2.5px #fff,0 0 14px var(--pd-rotom);transform:scale(1.06)}.pd-app-orb{width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:radial-gradient(circle at 32% 28%,#273049,#121724 72%);border:2.5px solid #e62438;color:#fff;box-shadow:0 4px 10px #00000080;transition:transform .14s,box-shadow .14s}.pd-app-orb svg{width:21px;height:21px}.pd-app-lbl{font-size:11px;font-weight:700;color:#dbe4f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.pd-orb-crimson{border-color:#ef233c;color:#ff6b7d}.pd-orb-cyan{border-color:#38bdf8;color:#7dd3fc}.pd-orb-amber{border-color:#f59e0b;color:#fde047}.pd-orb-emerald{border-color:#10b981;color:#6ee7b7}.pd-orb-orange{border-color:#f97316;color:#fdba74}.pd-orb-violet{border-color:#a855f7;color:#d8b4fe}.pd-orb-indigo{border-color:#6366f1;color:#a5b4fc}.pd-orb-pink{border-color:#ec4899;color:#f9a8d4}.pd-orb-teal{border-color:#14b8a6;color:#5eead4}.pd-orb-sky{border-color:#0ea5e9;color:#7dd3fc}.pd-orb-rose{border-color:#f43f5e;color:#fda4af}.pd-orb-gold{border-color:#eab308;color:#fef08a}.pd-orb-lime{border-color:#84cc16;color:#bef264}.pd-orb-slate{border-color:#94a3b8;color:#e2e8f0}#pd-app .pd-team-panel{border-radius:10px;border:2px solid var(--pd-rotom);background:var(--pd-surface);overflow:hidden;box-shadow:var(--pd-card-shadow)}#pd-app .pd-team-head{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--pd-rotom);color:#fff}#pd-app .pd-team-head-title{font-size:12.5px;font-weight:900;letter-spacing:.4px}#pd-app .pd-team-head-cnt{font-size:11px;font-weight:800;padding:1px 7px;border-radius:999px;background:#00000047;color:#fff}#pd-app .pd-team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:8px;background:#141824}#pd-app[data-pd-theme=light] .pd-team-grid{background:#f1f5f9}#pd-app .pd-team-card{appearance:none;border:2px solid #141824;border-radius:8px;background:#fff;color:#0f172a;padding:6px 7px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;cursor:pointer;box-shadow:2px 2px #07090e;transition:transform .12s,border-color .12s;min-width:0}#pd-app .pd-team-card:hover{transform:translateY(-2px);border-color:var(--pd-rotom)}#pd-app .pd-team-card.is-shiny{background:linear-gradient(155deg,#fff 68%,#fef3c7)}#pd-app .pd-team-card.is-empty{background:#ffffff14;border:1.5px dashed #475569;color:#94a3b8;box-shadow:none;cursor:default;align-items:center;justify-content:center;min-height:60px}#pd-app[data-pd-theme=light] .pd-team-card.is-empty{background:#e2e8f0;color:#64748b}#pd-app .pd-team-top{width:100%;display:flex;align-items:center;gap:3px}#pd-app .pd-team-idx{font-size:10px;font-weight:800;color:#64748b}#pd-app .pd-team-star{font-size:11px;font-weight:900;color:#d97706}#pd-app .pd-team-rk{margin-left:auto;font-size:10px;font-weight:900;padding:0 5px;border-radius:4px;background:#141824;color:#fff}#pd-app .pd-team-name{width:100%;font-size:12px;font-weight:900;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pd-app .pd-team-lv{font-size:10.5px;font-weight:800;color:#dc1d34}#pd-app .pd-team-lv b{font-size:9.5px;padding:0 3px;border-radius:3px;background:#dc1d34;color:#fff;margin-left:2px}#pd-app .pd-team-empty-idx{font-size:10px;font-weight:700}#pd-app .pd-team-empty-lbl{font-size:11px}#pd-app .pd-shiny-hero{position:relative;overflow:hidden;border:2px solid var(--pd-rotom);border-left:5px solid var(--pd-rotom);background:linear-gradient(125deg,var(--pd-surface) 64%,var(--pd-accent-soft) 64%)}.pd-card{background:var(--pd-surface);border:1.5px solid var(--pd-border);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--pd-card-shadow)}.pd-card-accent{border-left:4px solid var(--pd-rotom)}.pd-card-warn{background:var(--pd-warn-bg);border:1.5px solid var(--pd-warn-bd);border-left:4px solid var(--pd-warn-strong);color:var(--pd-warn)}.pd-card-good{background:var(--pd-good-bg);border:1.5px solid var(--pd-good-bd);border-left:4px solid var(--pd-good);color:var(--pd-good)}.pd-card-title{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:800;color:var(--pd-text)}.pd-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.pd-row-wrap{display:flex;align-items:center;flex-wrap:wrap;gap:5px}.pd-scroll-row{display:flex;align-items:center;flex-wrap:nowrap;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.pd-scroll-row::-webkit-scrollbar{display:none}.pd-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:32px;padding:5px 11px;border-radius:7px;border:1.5px solid var(--pd-border);background:var(--pd-surface-2);color:var(--pd-text);font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer;transition:transform .1s,background .14s,border-color .14s}.pd-btn:hover{background:var(--pd-surface-3);border-color:var(--pd-rotom)}.pd-btn:active{transform:translateY(1px)}.pd-btn:disabled{opacity:.48;cursor:not-allowed}.pd-btn-pri{background:var(--pd-accent);border-color:var(--pd-accent);color:var(--pd-on-accent);box-shadow:2px 2px 0 var(--pd-ink)}.pd-btn-pri:hover{background:var(--pd-accent-hover);border-color:var(--pd-accent-hover)}.pd-btn-accent{background:#0284c7;border-color:#0369a1;color:#fff;box-shadow:2px 2px 0 var(--pd-ink)}.pd-btn-accent:hover{background:#0369a1;border-color:#075985}#pd-app[data-pd-theme=dark] .pd-btn-accent,.pd-nw-root[data-pd-theme=dark] .pd-btn-accent{background:#0284c7;border-color:#38bdf8;color:#fff}.pd-btn-danger{background:var(--pd-danger);border-color:var(--pd-danger);color:var(--pd-on-danger);box-shadow:2px 2px 0 var(--pd-ink)}#pd-app[data-pd-theme=dark] .pd-btn-danger,.pd-nw-root[data-pd-theme=dark] .pd-btn-danger{background:#dc2626;border-color:#dc2626;color:#fff}.pd-btn-sm{min-height:27px;padding:3px 9px;font-size:11.5px}.pd-btn-block{width:100%;min-height:37px;font-size:13px;font-weight:800}.pd-btn-link{border:none;background:transparent;color:var(--pd-cyan);padding:2px 4px;min-height:24px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}.pd-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:6px;border:1.5px solid var(--pd-border);background:var(--pd-surface-2);color:var(--pd-text-sub);font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer}.pd-chip:hover{border-color:var(--pd-rotom)}.pd-chip.is-active{background:var(--pd-accent);border-color:var(--pd-accent);color:var(--pd-on-accent);box-shadow:2px 2px 0 var(--pd-ink)}.pd-chip.is-muted{opacity:.5}.pd-badge{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:5px;font-size:11px;font-weight:700;white-space:nowrap;border:1px solid var(--pd-border-soft);background:var(--pd-surface-2);color:var(--pd-text-sub)}.pd-badge-good{background:var(--pd-good-bg);border-color:var(--pd-good-bd);color:var(--pd-good)}.pd-badge-warn{background:var(--pd-warn-bg);border-color:var(--pd-warn-bd);color:var(--pd-warn)}.pd-badge-danger{background:var(--pd-danger-bg);border-color:var(--pd-danger-bd);color:var(--pd-danger)}.pd-badge-accent{background:var(--pd-accent-soft);border-color:var(--pd-rotom);color:var(--pd-rotom)}#pd-app[data-pd-theme=dark] .pd-badge-accent{color:#ff6b7d}.pd-tier-4{background:var(--pd-tier-4-bg);border-color:var(--pd-tier-4-bd);color:var(--pd-tier-4)}.pd-tier-3{background:var(--pd-tier-3-bg);border-color:var(--pd-tier-3-bd);color:var(--pd-tier-3)}.pd-tier-2{background:var(--pd-tier-2-bg);border-color:var(--pd-tier-2-bd);color:var(--pd-tier-2)}.pd-tier-1{background:var(--pd-tier-1-bg);border-color:var(--pd-tier-1-bd);color:var(--pd-tier-1)}.pd-tier-0{background:var(--pd-tier-0-bg);border-color:var(--pd-tier-0-bd);color:var(--pd-tier-0)}.pd-kpi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.pd-kpi-grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}.pd-kpi{background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);border-top:2.5px solid var(--pd-rotom);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:2px}.pd-kpi-label{font-size:11px;color:var(--pd-text-muted);font-weight:700}.pd-kpi-val{font-size:14.5px;font-weight:900;color:var(--pd-text);font-variant-numeric:tabular-nums;white-space:nowrap}.pd-kpi-sub{font-size:10.5px;color:var(--pd-text-muted);font-variant-numeric:tabular-nums}.pd-bar{width:100%;height:7px;border-radius:4px;background:var(--pd-surface-3);border:1px solid var(--pd-border-soft);overflow:hidden}.pd-bar>i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,var(--pd-rotom) 0%,#ff5a36 100%);transition:width .2s ease}.pd-bar-good>i{background:var(--pd-good)}.pd-bar-warn>i{background:var(--pd-warn-strong)}.pd-seg{display:inline-flex;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);border-radius:7px;padding:2px;gap:2px}.pd-seg button{border:none;background:transparent;color:var(--pd-text-muted);font-size:12px;font-weight:700;padding:4px 10px;border-radius:5px;cursor:pointer;white-space:nowrap}.pd-seg button.is-active{background:var(--pd-accent);color:var(--pd-on-accent)}.pd-alert{padding:8px 10px;border-radius:8px;font-size:12px;border:1.5px solid var(--pd-border-soft);background:var(--pd-surface-2);color:var(--pd-text-sub);display:flex;flex-direction:column;gap:4px}.pd-alert-warn{background:var(--pd-warn-bg);border-color:var(--pd-warn-bd);color:var(--pd-warn)}.pd-alert-good{background:var(--pd-good-bg);border-color:var(--pd-good-bd);color:var(--pd-good)}.pd-alert-danger{background:var(--pd-danger-bg);border-color:var(--pd-danger-bd);color:var(--pd-danger)}.pd-input,.pd-select{width:100%;min-height:34px;padding:6px 10px;border-radius:7px;border:1.5px solid var(--pd-border);background:var(--pd-surface-2);color:var(--pd-text);font-size:13px}.pd-muted{color:var(--pd-text-muted);font-size:12px}.pd-num{font-variant-numeric:tabular-nums;white-space:nowrap}.pd-t-good{color:var(--pd-good);font-weight:700}.pd-t-warn{color:var(--pd-warn-strong);font-weight:700}.pd-t-danger{color:var(--pd-danger);font-weight:700}.pd-t-accent{color:var(--pd-cyan);font-weight:800}.pd-empty{text-align:center;padding:18px 12px;color:var(--pd-text-muted);font-size:12.5px;border:1.5px dashed var(--pd-border-soft);border-radius:9px;background:var(--pd-surface)}.pd-details{border:1.5px solid var(--pd-border);border-radius:9px;background:var(--pd-surface);overflow:hidden;box-shadow:var(--pd-card-shadow)}.pd-details>summary{list-style:none;cursor:pointer;padding:9px 11px;min-height:38px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;color:var(--pd-text);user-select:none}.pd-details>summary::-webkit-details-marker{display:none}.pd-details-body{padding:8px 11px 10px;display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--pd-border-soft)}.pd-modal-mask{position:fixed;inset:0;z-index:100020;background:#070a12c7;display:flex;align-items:center;justify-content:center;padding:16px}.pd-modal{width:min(420px,100%);max-height:84dvh;background:var(--pd-surface);color:var(--pd-text);border:3px solid var(--pd-rotom);border-radius:14px;box-shadow:var(--pd-shadow);padding:15px;display:flex;flex-direction:column;gap:11px;overflow:hidden}.pd-modal-list{overflow-y:auto;max-height:230px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);border-radius:8px;padding:7px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.pd-sell-item{background:var(--pd-surface);border:1.5px solid var(--pd-border-soft);border-radius:6px;padding:6px 8px;display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;color:var(--pd-text)}.pd-muted-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:7px;background:var(--pd-surface-2);border:1px solid var(--pd-border-soft);font-size:12px;color:var(--pd-text-sub)}.pd-mega-row{display:flex;flex-direction:column;gap:5px;padding:8px 10px;border-radius:8px;border:1.5px solid var(--pd-border-soft);background:var(--pd-surface-2);color:var(--pd-text)}.pd-mega-row.is-hot{background:var(--pd-warn-bg);border-color:var(--pd-warn-bd);border-left:4px solid var(--pd-warn-strong);color:var(--pd-warn)}.pd-nw-cmax{margin:8px 0;padding:10px 12px;border-radius:10px;background:var(--pd-surface);color:var(--pd-text);border:1.5px solid var(--pd-border);display:flex;flex-direction:column;gap:8px;font-size:12.5px}.pd-nw-slider-wrap{display:flex;align-items:center;gap:8px}.pd-nw-step-btn{width:32px;height:32px;border-radius:8px;border:1.5px solid var(--pd-border);background:var(--pd-surface-2);color:var(--pd-text);font-size:16px;font-weight:700;cursor:pointer;flex-shrink:0}.pd-nw-track-box{position:relative;flex:1;height:28px;display:flex;align-items:center}.pd-nw-track{position:absolute;left:0;right:0;height:8px;border-radius:999px;overflow:hidden;display:flex;background:var(--pd-surface-3);pointer-events:none}.pd-nw-seg-exp{background:#64748b;height:100%}.pd-nw-seg-green{background:#22c55e;height:100%}.pd-nw-seg-rare{background:#f59e0b;height:100%}.pd-nw-range{position:relative;width:100%;height:28px;margin:0;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer;z-index:2}.pd-nw-range::-webkit-slider-runnable-track{height:8px;background:transparent}.pd-nw-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;border-radius:50%;background:var(--pd-surface);border:2.5px solid var(--pd-rotom);box-shadow:0 2px 6px #0f172a59;margin-top:-7px}.pd-nw-toast{position:fixed;top:max(12px,env(safe-area-inset-top));left:50%;transform:translate(-50%);z-index:100050;background:var(--pd-bezel-bg);color:#fff;border:2px solid var(--pd-rotom);border-radius:999px;padding:7px 14px;box-shadow:var(--pd-shadow);display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;white-space:nowrap}#pd-app .pd-chip.is-active{background:var(--pd-accent);color:var(--pd-on-accent);border-color:var(--pd-accent)}#pd-app .pd-card-sss{border-color:var(--pd-tier-4);border-left:5px solid var(--pd-tier-4);box-shadow:inset 0 0 0 1px var(--pd-tier-4),var(--pd-card-shadow)}#pd-app .pd-card-danger{border-color:var(--pd-danger-bd);border-left:4px solid var(--pd-danger)}#pd-app .pd-summary-card{gap:7px;border-top:3px solid var(--pd-rotom)}#pd-app .pd-sum-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#pd-app .pd-sum-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}#pd-app .pd-sum-box{background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);border-radius:8px;padding:7px 8px;display:flex;flex-direction:column;gap:3px;cursor:pointer;transition:border-color .14s,transform .1s}#pd-app .pd-sum-box:hover{border-color:var(--pd-rotom);transform:translateY(-1px)}#pd-app .pd-sum-lbl{font-size:10.5px;color:var(--pd-text-muted);font-weight:700}#pd-app .pd-sum-val{font-size:12.5px;font-weight:800;color:var(--pd-text)}#pd-app .pd-sum-row{background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);border-radius:8px;padding:7px 9px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;cursor:pointer;transition:border-color .14s}#pd-app .pd-sum-row:hover{border-color:var(--pd-rotom)}#pd-app .pd-sum-row.is-highlight{background:var(--pd-accent-soft);border-color:var(--pd-rotom)}#pd-app .pd-train-card{gap:5px;padding:8px 10px}#pd-app .pd-train-row{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border-radius:7px;background:var(--pd-surface-2);border:1px solid var(--pd-border-soft)}#pd-app .pd-train-maxed{padding:5px 8px;border-radius:7px}#pd-app .pd-train-head-left{gap:4px;min-width:0}#pd-app .pd-train-head-right{gap:5px;flex-shrink:0}#pd-app .pd-train-eta{font-size:11px;font-weight:800;white-space:nowrap}#pd-app .pd-train-btn{min-height:24px;padding:2px 8px;font-size:11.5px}#pd-app .pd-train-bar{height:5px}#pd-app .pd-train-meta{display:flex;flex-direction:column;gap:1px;font-size:11px;line-height:1.32}#pd-app .pd-train-meta-line{white-space:normal;word-break:break-word}#pd-app .pd-ug-live-list{display:flex;flex-direction:column;gap:5px}#pd-app .pd-ug-live-item{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border-radius:7px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);border-left:3px solid var(--pd-rotom)}#pd-app .pd-ug-live-item.is-done{background:var(--pd-good-bg);border-color:var(--pd-good-bd);border-left:3px solid var(--pd-good)}#pd-app .pd-ug-live-title{font-size:12.5px;min-width:0}#pd-app .pd-ug-live-eta{font-size:12px;font-weight:800;white-space:nowrap;flex-shrink:0}#pd-app .pd-ug-live-sub{font-size:11px;line-height:1.25}#pd-app .pd-ug-live-geodes{gap:4px}#pd-app .pd-mega-compact{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border-radius:7px;border:1.5px solid var(--pd-border-soft);background:var(--pd-surface-2);font-size:12px;overflow:hidden}#pd-app .pd-mega-compact.is-hot{background:var(--pd-warn-bg);border-color:var(--pd-warn-bd);border-left:4px solid var(--pd-warn-strong);color:var(--pd-warn)}#pd-app .pd-mega-top{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}#pd-app .pd-mega-top-left{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0;flex:1 1 auto}#pd-app .pd-mega-top-left .pd-badge{max-width:100%;white-space:normal;overflow-wrap:anywhere}#pd-app .pd-mega-top-right{display:flex;align-items:center;gap:5px;flex-shrink:0}#pd-app .pd-mega-status{font-size:11px;font-weight:800;white-space:nowrap}#pd-app .pd-mega-desc{font-size:11px;line-height:1.38;color:var(--pd-text-sub);white-space:normal;overflow-wrap:anywhere}#pd-app .pd-mega-prog{font-size:11px;line-height:1.38;color:var(--pd-cyan);background:var(--pd-accent-soft);border:1px solid var(--pd-border-soft);border-radius:5px;padding:3px 6px;white-space:normal;overflow-wrap:anywhere}#pd-app .pd-offer-row{display:flex;flex-direction:column;gap:4px;padding:6px 8px;border-radius:7px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}#pd-app .pd-offer-sugs{display:flex;align-items:center;flex-wrap:wrap;gap:4px;font-size:11px}#pd-app .pd-offer-low{font-size:11px;line-height:1.35;white-space:normal;overflow-wrap:anywhere}.pd-mine-tag{display:inline-flex;align-items:center;font-style:normal;font-size:10px;font-weight:700;line-height:1;padding:2px 5px;border-radius:4px;margin-left:4px;vertical-align:middle}.pd-mine-tag.is-in{background:#0284c7;color:#fff}.pd-mine-tag.is-done{background:#d97706;color:#fff}.pd-nw-mine-tag{position:absolute;top:2px;right:2px;z-index:4;margin-left:0;pointer-events:none}.paoye-cm{margin:8px 0 4px;padding:10px 12px;border-radius:10px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);color:var(--pd-text);font-size:12px;display:flex;flex-direction:column;gap:8px}.paoye-cm[hidden]{display:none}.paoye-cm-h{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.paoye-cm-h b{font-size:12.5px;color:var(--pd-rotom)}.paoye-cm-presets button{font-size:11px;padding:2px 7px;min-height:24px}.paoye-cm-r{display:flex;align-items:center;gap:8px}.paoye-cm-step{width:28px;height:28px;border-radius:7px;border:1.5px solid var(--pd-border);background:var(--pd-surface);color:var(--pd-text);font-size:15px;font-weight:700;cursor:pointer;flex:0 0 auto}.paoye-cm-t{position:relative;flex:1 1 auto;height:28px;display:flex;align-items:center}.paoye-cm-bar{position:absolute;left:0;right:0;height:8px;border-radius:999px;background:var(--pd-surface-3);overflow:hidden;pointer-events:none}.paoye-cm-zone{position:absolute;top:0;bottom:0;left:var(--pm-lo, 40%);width:calc(var(--pm-hi, 75%) - var(--pm-lo, 40%));background:var(--pd-good);opacity:.55}.paoye-cm-rare{position:absolute;top:0;bottom:0;left:var(--pm-at, 60%);right:0;background:var(--pd-warn-strong);opacity:.72}.paoye-cm-best{position:absolute;top:-1px;bottom:-1px;left:var(--pm-best, 60%);width:2px;background:var(--pd-text)}.paoye-cm-range{position:relative;z-index:2;width:100%;height:28px;margin:0;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer;touch-action:none}.paoye-cm-range::-webkit-slider-runnable-track{height:8px;background:transparent}.paoye-cm-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;border-radius:50%;background:var(--pd-surface);border:2.5px solid var(--pd-rotom);box-shadow:0 2px 6px #0f172a59;margin-top:-8px}.paoye-cm-range::-moz-range-track{height:8px;background:transparent}.paoye-cm-range::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--pd-surface);border:2.5px solid var(--pd-rotom);box-shadow:0 2px 6px #0f172a59}.paoye-cm-note{font-size:11.5px;line-height:1.45;color:var(--pd-text-sub)}.paoye-cm-note img{width:14px;height:14px;vertical-align:-2px}.paoye-gt{margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);color:var(--pd-text);font-size:12px;display:flex;flex-direction:column;gap:7px}.paoye-gt-h{display:flex;justify-content:space-between;align-items:center;font-weight:800;color:var(--pd-rotom)}.paoye-gt-rec{display:flex;flex-direction:column;gap:3px;line-height:1.45}.paoye-gt-up{color:var(--pd-good);font-weight:700}.paoye-gt-dn{color:var(--pd-danger);font-weight:700}.paoye-gt-now{color:var(--pd-warn-strong);font-weight:700;font-size:11.5px}.paoye-gt-muted{color:var(--pd-text-muted);font-size:11px}.paoye-gt-ctl{display:grid;grid-template-columns:1fr 1fr;gap:6px}.paoye-gt-sel{border-radius:7px;border:1.5px solid var(--pd-border);background:var(--pd-surface);color:var(--pd-text);font-size:11.5px;padding:4px 6px}.paoye-gt-ds{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}.paoye-gt-d{padding:4px 3px;border-radius:6px;background:var(--pd-surface);border:1px solid var(--pd-border-soft);text-align:center;font-size:10.5px;display:flex;flex-direction:column;gap:1px}.paoye-gt-d .n{color:var(--pd-text-muted);font-size:10px}.paoye-gt-d.hate{border-color:var(--pd-good);background:var(--pd-good-bg)}.paoye-gt-d.both{border-color:var(--pd-warn-strong);background:var(--pd-warn-bg)}.paoye-gt-sum{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;flex-wrap:wrap}.paoye-wt-pred{margin-top:8px;padding:8px 10px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);border-left:4px solid var(--pd-rotom);color:var(--pd-text);font-size:12px;line-height:1.5}.paoye-wt-pred .pwp-hd{display:flex;justify-content:space-between;align-items:center;font-weight:800;color:var(--pd-rotom);margin-bottom:4px}.paoye-wt-pred .pwp-good{color:var(--pd-good);font-weight:700}.paoye-wt-pred .pwp-warn{color:var(--pd-warn);font-weight:700}.paoye-wt-pred .pwp-bad{color:var(--pd-danger);font-weight:700}.paoye-wt-pred .pwp-note{font-size:11px;color:var(--pd-text-muted);margin-top:2px}.paoye-wt-badge{margin-top:4px;padding:4px 8px;border-radius:6px;font-size:11.5px;font-weight:700;line-height:1.4;font-variant-numeric:tabular-nums;border:1px solid var(--pd-border-soft);background:var(--pd-surface-2);color:var(--pd-text-sub)}.paoye-wt-badge.ok{background:var(--pd-good-bg);border-color:var(--pd-good-bd);color:var(--pd-good)}.paoye-wt-badge.fail{background:var(--pd-danger-bg);border-color:var(--pd-danger-bd);color:var(--pd-danger)}.paoye-wt-badge.wait{background:var(--pd-accent-soft);border-color:var(--pd-rotom);color:var(--pd-cyan)}@media(max-width:1024px)and (pointer:coarse){#pd-app{left:50%;right:auto;top:50%;transform:translate(-50%,-50%);width:min(92vw,480px);height:min(86vh,780px);height:min(86dvh,780px)}.pd-btn,.pd-chip{min-height:36px}}@media(max-width:680px){#pd-fab.is-panel-open{display:none}#pd-app{top:var(--pd-mobile-top, calc(env(safe-area-inset-top) + 48px) );left:0;right:0;bottom:0;transform:none;width:100vw;max-width:100vw;height:auto;max-height:none;border-radius:14px 14px 0 0;border-left:none;border-right:none;border-bottom:none;border-top:3px solid var(--pd-rotom)}.pd-head{cursor:grab;height:42px;flex-basis:42px;touch-action:none}.pd-head-coin{display:none}.pd-dock{padding:5px 5px max(10px,env(safe-area-inset-bottom))}.pd-drawer-mask{inset:42px 0 60px}.pd-input,.pd-select{font-size:16px;min-height:40px}.pd-btn{min-height:36px;padding:6px 11px}.pd-chip{min-height:34px;padding:5px 10px}.pd-modal-list{grid-template-columns:1fr}.paoye-gt-sel{font-size:16px;min-height:38px;padding:6px 8px}.paoye-cm-step{width:34px;height:34px;font-size:16px}.paoye-cm-presets{flex-wrap:wrap}.paoye-cm-presets button{min-height:28px;padding:3px 8px;font-size:11.5px}.paoye-cm-range{height:34px}.paoye-cm-range::-webkit-slider-thumb{width:28px;height:28px;margin-top:-10px}.pd-train-head-left{gap:4px}.pd-train-name{font-size:12.5px}.pd-train-eta{font-size:10.5px}.pd-head-ctx{display:none}.pd-home-trainer{width:100%;align-self:stretch}.pd-home-stage{grid-template-columns:minmax(0,1fr) 156px;gap:4px;align-items:center}.pd-home-cards{gap:10px}.pd-home-card{padding:0 10px 9px}.pd-home-blastoise{width:196px;height:196px;margin-left:-26px}.pd-mini-roster.is-6{grid-template-columns:repeat(3,minmax(0,1fr))}}.pd-head-ctx{font-size:11px;color:#94a3b8;max-width:112px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pd-drawer-home{background:var(--pd-rotom);color:#fff;border-color:var(--pd-rotom);font-weight:800}.pd-sp-box{position:relative;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;vertical-align:middle}.pd-sp-img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block;transform-origin:center center}.pd-mon-ic{width:26px;height:26px}.pd-item-ic{width:22px;height:22px;object-fit:contain;image-rendering:pixelated;flex-shrink:0}.pd-item-ic-lg{width:30px;height:30px;object-fit:contain;image-rendering:pixelated;flex-shrink:0}.pd-inline-mon{display:inline-flex;align-items:center;gap:5px;min-width:0}.pd-body.is-home-body{padding:0;display:flex;flex-direction:column;background:#0a101d;color:#f8fafc}#pd-app[data-pd-theme=light] .pd-body.is-home-body{background:#0a101d;color:#f8fafc}.pd-home{position:relative;display:flex;flex-direction:column;justify-content:space-between;flex:1 0 auto;min-height:100%;gap:10px;padding:10px 10px max(14px,env(safe-area-inset-bottom));overflow:hidden;background:radial-gradient(rgba(255,255,255,.08) 1.3px,transparent 1.3px),linear-gradient(103deg,#0a101d 0% 47.5%,#f8fafc 47.7% 48.5%,#1262de 48.7%,#0c47b8);background-size:9px 9px,100% 100%}.pd-home-slash{position:absolute;inset:0;background:linear-gradient(103deg,transparent 48.5%,rgba(56,189,248,.12) 48.5%,rgba(56,189,248,.04) 70%,transparent 100%);pointer-events:none}.pd-home-bg-ball{position:absolute;right:-32px;top:72px;width:224px;height:224px;border-radius:50%;border:15px solid rgba(255,255,255,.16);pointer-events:none}.pd-home-bg-ball:before{content:"";position:absolute;left:-15px;right:-15px;top:50%;height:14px;margin-top:-7px;background:#ffffff29}.pd-home-bg-ball:after{content:"";position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:#1057cc;border:12px solid rgba(255,255,255,.22);box-sizing:border-box}.pd-home-trainer{position:relative;z-index:2;align-self:flex-end;width:min(232px,66%);background:#0b0f1af0;border:2px solid #2b3a55;border-radius:10px;padding:7px 10px;box-shadow:3px 3px #05070c;display:flex;flex-direction:column;gap:5px}.pd-home-tr-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.pd-home-tr-name{font-size:13px;font-weight:900;color:#fff}.pd-home-tr-sub{font-size:10.5px;color:#94a3b8}.pd-home-ring{width:40px;height:40px;border-radius:50%;border:3.5px solid #e62438;background:#121827;color:#fff;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0}.pd-home-rotom-tag{font-size:10px;font-weight:900;letter-spacing:.3px;background:var(--pd-rotom);color:#fff;padding:2px 8px;border-radius:4px;transform:skew(-10deg);align-self:flex-start;box-shadow:2px 2px #05070c}.pd-home-stage{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) 168px;gap:4px;flex:1;align-items:center;min-height:272px}.pd-home-cards{display:flex;flex-direction:column;gap:8px;position:relative;z-index:3}.pd-home-card{position:relative;text-align:left;background:#fff;color:#0f172a;border:2.5px solid #07080d;border-radius:8px;padding:0 8px 6px;box-shadow:4px 4px #07080d;cursor:pointer;transform:rotate(-1.5deg);transition:transform .12s ease;overflow:hidden}.pd-home-card:hover{transform:rotate(-1.5deg) translate(4px)}.pd-home-card:active{transform:rotate(-1.5deg) translate(1px,1px)}.pd-hc-no{display:block;margin:0 -8px 4px;font-size:9.5px;font-weight:900;letter-spacing:.6px;padding:2px 8px;color:#fff}.pd-hc-crimson .pd-hc-no{background:#e62438}.pd-hc-amber .pd-hc-no{background:#f59e0b;color:#07080d}.pd-hc-cyan .pd-hc-no{background:#0ea5e9}.pd-hc-emerald .pd-hc-no{background:#10b981}.pd-hc-body{display:flex;align-items:center;gap:7px}.pd-hc-ic{width:26px;height:26px;border-radius:6px;background:#0f172a;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}.pd-hc-ic svg{width:14px;height:14px}.pd-hc-copy{flex:1;min-width:0;display:flex;flex-direction:column}.pd-hc-copy b{font-size:14.5px;font-weight:900;line-height:1.15;color:#0f172a}.pd-hc-copy span{font-size:10px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pd-hc-stat{text-align:right;flex-shrink:0;display:flex;flex-direction:column}.pd-hc-stat small{font-size:8.5px;font-weight:900;color:#64748b}.pd-hc-stat b{font-size:12px;font-weight:900;color:#e62438;white-space:nowrap}.pd-hc-amber .pd-hc-stat b{color:#b45309}.pd-hc-cyan .pd-hc-stat b{color:#0369a1}.pd-hc-emerald .pd-hc-stat b{color:#15803d}.pd-home-hero{display:flex;align-items:flex-end;justify-content:center;pointer-events:none;position:relative;z-index:2;padding-bottom:2px}.pd-home-blastoise{width:214px;height:214px;margin-left:-34px;margin-bottom:-6px;overflow:visible;filter:drop-shadow(3px 0 0 #ffffff) drop-shadow(-3px 0 0 #ffffff) drop-shadow(0 3px 0 #ffffff) drop-shadow(0 -3px 0 #ffffff) drop-shadow(0 6px 0 rgba(5,7,12,.55))}.pd-home-brand-row{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:6px}.pd-home-tiles{display:flex;align-items:center;gap:4px}.pd-home-tile{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:5px;background:#fff;color:#07080d;border:2px solid #07080d;font-size:13.5px;font-weight:900;box-shadow:2px 2px #07080d}.pd-home-tile.is-cyan{background:#0ea5e9;color:#fff}.pd-home-tile.is-red{background:#e62438;color:#fff}.pd-home-tile.is-amber{background:#f59e0b;color:#07080d}.pd-home-hint{font-size:10.5px;font-weight:900;color:#fde047;background:#0a101deb;border:1.5px solid #f59e0b;border-radius:6px;padding:3px 8px;white-space:nowrap;box-shadow:2px 2px #05070c}.pd-home-quick{position:relative;z-index:2;background:#0a0f1bf0;border:2px solid #f59e0b;border-radius:10px;padding:8px 10px;box-shadow:3px 3px #05070c;display:flex;flex-direction:column;gap:6px}.pd-home-qhead{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:900;color:#fde047}.pd-home-qpill{font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;border:1.5px solid #38bdf8;background:#17253d;color:#e0f2fe;cursor:pointer}.pd-home-qpill.is-hot{border-color:#ef4444;background:#3b131e;color:#fecdd3}.pd-home-qpill.is-warn{border-color:#f59e0b;background:#38250b;color:#fde68a}.pd-home-qpill.is-good{border-color:#22c55e;background:#0f2f21;color:#bbf7d0}.pd-home-foot{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:7px}.pd-home-fbtn{display:flex;align-items:center;justify-content:center;gap:5px;padding:9px 6px;border-radius:8px;border:2px solid #334155;background:#101829f0;color:#f8fafc;font-size:11.5px;font-weight:800;cursor:pointer;box-shadow:2px 2px #05070c}.pd-home-fbtn svg{width:15px;height:15px;flex-shrink:0}.pd-home-fbtn:hover{border-color:var(--pd-rotom);background:#1e2942}.pd-team-sprite{display:flex;justify-content:center;align-items:center;height:58px;margin:2px 0}.pd-team-sp{width:56px;height:56px}.pd-train-top{flex-wrap:nowrap;gap:6px}.pd-train-head-left{display:inline-flex;align-items:center;gap:4px;min-width:0;flex:1 1 auto;overflow:hidden}.pd-train-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pd-train-head-right{display:inline-flex;align-items:center;gap:5px;flex-shrink:0}.pd-shiny-hero-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.pd-shiny-hero-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.pd-shiny-big{font-size:16px;font-weight:900;color:var(--pd-text)}.pd-shiny-big b{font-size:20px;color:var(--pd-warn-strong)}.pd-shiny-hero-art{width:84px;height:84px;border-radius:12px;background:var(--pd-surface-2);border:2px solid var(--pd-border);display:flex;align-items:center;justify-content:center;flex-shrink:0}.pd-shiny-art-img{width:74px;height:74px}.pd-berry-2col{display:grid;grid-template-columns:1fr 1fr;gap:7px}.pd-berry-tile{display:flex;align-items:center;gap:7px;padding:7px 8px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}.pd-berry-sub{font-size:10.5px;color:var(--pd-text-muted)}.pd-shiny-track{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.pd-shiny-node{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);text-align:center}.pd-shiny-node.is-first{border-color:var(--pd-warn-bd);background:var(--pd-warn-bg)}.pd-shiny-node.is-starf{border-color:var(--pd-cyan)}.pd-shiny-node b{font-size:13px;color:var(--pd-text)}.pd-shiny-node-sub{font-size:9.5px;color:var(--pd-text-muted);white-space:nowrap}.pd-berry-4col{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.pd-berry-mini{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}.pd-berry-mini-lbl{font-size:10px;font-weight:700;color:var(--pd-text-sub);white-space:nowrap}.pd-egg-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}.pd-egg-card{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 7px;border-radius:9px;background:var(--pd-surface-2);border:2px solid var(--pd-border);box-shadow:2px 2px 0 var(--pd-ink);text-align:center}.pd-egg-card.is-shiny{border-color:#f59e0b;background:var(--pd-warn-bg)}.pd-egg-card.is-empty{border-style:dashed;border-color:var(--pd-border-soft);box-shadow:none;justify-content:center;min-height:86px}.pd-egg-top{width:100%;display:flex;align-items:center;justify-content:space-between;gap:4px}.pd-egg-slot{font-size:10px;font-weight:800;color:var(--pd-text-muted)}.pd-egg-sprite{height:48px;display:flex;align-items:center;justify-content:center}.pd-egg-sp{width:46px;height:46px}.pd-egg-name{font-size:12px;color:var(--pd-text)}.pd-egg-eta{font-size:11px;color:var(--pd-text-sub)}.pd-mini-roster{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.pd-mini-roster.is-6{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}.pd-mini-mon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:48px;padding:3px 4px;border-radius:7px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft);text-align:center;min-width:0}.pd-mini-mon.is-lend{border-color:#38bdf8;background:#38bdf824}.pd-mini-sp{width:34px;height:34px}.pd-mini-nm{font-size:10px;font-weight:700;color:var(--pd-text);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pd-mini-rk{font-size:9.5px;font-weight:800;color:var(--pd-text-sub);white-space:nowrap}.pd-mini-mon.is-lend .pd-mini-rk{color:var(--pd-cyan)}.pd-mega-hot-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px}.pd-mega-hot-card{display:flex;flex-direction:column;gap:4px;min-width:0;overflow:hidden;padding:7px 8px;border-radius:9px;background:var(--pd-surface);border:2px solid var(--pd-border);box-shadow:2px 2px 0 var(--pd-ink)}.pd-mega-hot-head{display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0;flex-wrap:wrap}.pd-mega-hot-art{position:relative;height:56px;display:flex;align-items:center;justify-content:center}.pd-mega-hot-sp{width:52px;height:52px}.pd-mega-gem-badge{position:absolute;right:8px;bottom:0;width:24px;height:24px;object-fit:contain;image-rendering:pixelated;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);border-radius:50%;padding:2px}.pd-mega-hot-name{font-size:12.5px;text-align:center;color:var(--pd-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pd-mega-hot-sub{font-size:10.5px;line-height:1.32;text-align:center;color:var(--pd-text-muted);white-space:normal;overflow-wrap:anywhere}.pd-hub-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}.pd-hub-tile{text-align:left;display:flex;flex-direction:column;gap:3px;padding:8px 9px;border-radius:9px;background:var(--pd-surface);color:var(--pd-text);border:2px solid var(--pd-border);box-shadow:2px 2px 0 var(--pd-ink);cursor:pointer}.pd-hub-tile:hover{border-color:var(--pd-rotom)}.pd-hub-top{display:flex;align-items:center;justify-content:space-between;gap:4px}.pd-hub-sp{width:34px;height:34px}.pd-hub-title{font-size:12.5px;font-weight:900;color:var(--pd-text)}.pd-hub-sub{font-size:10.5px;color:var(--pd-text-muted)}.pd-raid-boss{display:flex;align-items:center;gap:7px;min-width:0;flex:1}.pd-boss-sp{width:44px;height:44px}.pd-raid-rate{font-size:15px;font-weight:900}.pd-lg-card{position:relative;overflow:hidden;border-left:4px solid var(--pd-lg-accent, var(--pd-rotom))}.pd-lg-kanto{--pd-lg-accent: #e62438}.pd-lg-johto{--pd-lg-accent: #eab308}.pd-lg-hoenn{--pd-lg-accent: #0ea5e9}.pd-lg-sinnoh{--pd-lg-accent: #8b5cf6}.pd-lg-unova{--pd-lg-accent: #14b8a6}.pd-lg-kalos{--pd-lg-accent: #ec4899}.pd-lg-aces{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}.pd-lg-ace{position:relative;flex:1 1 0%;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:3px 2px;border-radius:6px;background:var(--pd-surface);border:1px solid var(--pd-border-soft)}.pd-lg-ace.is-champ{border-color:var(--pd-lg-accent, #f59e0b);background:var(--pd-warn-bg)}.pd-lg-ace-sp{width:38px;height:38px}.pd-lg-ace-tag{font-size:9px;font-weight:800;color:var(--pd-text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.pd-lg-ace.is-champ .pd-lg-ace-tag{color:var(--pd-warn-strong)}.pd-mp-adv-card{border-color:#f59e0b}.pd-mp-adv-list{display:flex;flex-direction:column;gap:6px}.pd-mp-adv-row{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}.pd-mp-adv-sp{width:40px;height:40px}.pd-mp-adv-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.pd-mp-adv-delta{text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:2px}.pd-bloc-queue{display:flex;flex-direction:column;gap:4px}.pd-bloc-row{display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:7px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border-soft)}.pd-bloc-row.is-burst{background:var(--pd-surface);border:2px solid var(--pd-rotom);box-shadow:2px 2px 0 var(--pd-ink)}.pd-bloc-idx{font-size:11px;font-weight:900;color:var(--pd-text-muted);min-width:24px}.pd-bloc-row.is-burst .pd-bloc-idx{color:var(--pd-rotom)}.pd-bloc-name{flex:1;min-width:0;font-size:12px;color:var(--pd-text);white-space:nowrap}.pd-bloc-sec{flex-shrink:0}.pd-top2-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}.pd-pick-card{display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:9px;background:var(--pd-surface-2);border:2px solid var(--pd-border);box-shadow:2px 2px 0 var(--pd-ink)}.pd-pick-card.is-t0{border-color:#f59e0b}.pd-pick-art,.pd-trade-mini-art{height:50px;display:flex;align-items:center;justify-content:center}.pd-pick-sp{width:48px;height:48px}.pd-pick-name,.pd-trade-mini-nm{font-size:12px;text-align:center;color:var(--pd-text)}.pd-pick-sub{font-size:10.5px;text-align:center;color:var(--pd-text-sub)}.pd-pick-reason{font-size:10.5px;text-align:center;color:var(--pd-text-muted);min-height:28px}.pd-top3-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.pd-trade-mini{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;border-radius:8px;background:var(--pd-surface-2);border:1.5px solid var(--pd-border);box-shadow:2px 2px 0 var(--pd-ink)}.pd-sell-matrix{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.pd-sell-tile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 3px;border-radius:7px;text-align:center;border:1.5px solid var(--pd-border)}.pd-sell-tile.is-sell{background:var(--pd-surface);color:var(--pd-text);box-shadow:2px 2px 0 var(--pd-ink)}.pd-sell-tile.is-shield{background:var(--pd-surface-2);color:var(--pd-text-muted);border-style:dashed}.pd-sell-tile-nm{font-size:10px;font-weight:800;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pd-sell-tile-sub{font-size:9.5px;color:var(--pd-text-muted);white-space:nowrap}.pd-nw-ug-pill{display:inline-flex;align-items:center;gap:4px;margin:0 0 6px;padding:3px 9px;border-radius:6px;border:2px solid #07080d;font-size:11px;font-weight:900;cursor:pointer;box-shadow:2px 2px #07080d}.pd-nw-ug-pill.is-accent{background:#e62438;color:#fff}.pd-nw-ug-pill.is-good{background:#15803d;color:#fff}.pd-nw-ug-pill.is-warn{background:#f59e0b;color:#07080d}.pd-nw-ug-pill.is-danger{background:#dc2626;color:#fff}.pd-nw-rotom-strip{display:flex;align-items:center;gap:7px;width:100%;margin:0 0 8px;padding:6px 10px;border-radius:8px;border:2px solid #e62438;background:var(--pd-surface);color:var(--pd-text);font-size:12px;font-weight:800;cursor:pointer;box-shadow:2px 2px 0 var(--pd-ink);text-align:left}.pd-nw-strip-tag{font-size:10px;font-weight:900;padding:1px 6px;border-radius:4px;background:#e62438;color:#fff;transform:skew(-10deg);flex-shrink:0}.pd-nw-adv-hud{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:0 0 8px;padding:5px 8px;border-radius:8px;border:2px solid #e62438;background:var(--pd-bezel-bg);color:#f8fafc;box-shadow:2px 2px #05070c}.pd-nw-hud-pill{font-size:11px;font-weight:800;padding:2px 7px;border-radius:5px;border:1.5px solid #334155;background:#161d2e;color:#e2e8f0;cursor:pointer}.pd-nw-hud-pill.is-hot{border-color:#ef4444;background:#3b131e;color:#fecdd3}.pd-nw-hud-pill.is-warn{border-color:#f59e0b;background:#38250b;color:#fde68a}.pd-nw-hud-pill.is-good{border-color:#22c55e;background:#0f2f21;color:#bbf7d0}.pd-raid-draw-lane{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px}.pd-raid-draw-tile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:8px;border:1.5px solid var(--pd-border);background:var(--pd-surface-2);text-align:center}.pd-raid-draw-tile.is-drawn{border-color:var(--pd-rotom);background:var(--pd-danger-bg)}.pd-raid-draw-tile.is-next{border-color:var(--pd-good);background:var(--pd-good-bg)}.pd-draw-sp{width:42px;height:42px}.pd-raid-draw-name{font-size:11.5px;font-weight:800;color:var(--pd-text);line-height:1.2}.pd-raid-draw-sub{font-size:10px;color:var(--pd-text-sub);line-height:1.2}@media(max-width:680px){.pd-home{gap:10px;padding:8px 10px max(14px,env(safe-area-inset-bottom))}.pd-home-trainer{width:100%;align-self:stretch}.pd-home-stage{grid-template-columns:minmax(0,1fr) 156px;gap:4px;align-items:center;flex:1;min-height:296px}.pd-home-cards{gap:10px}.pd-home-card{padding:0 10px 9px}.pd-home-blastoise{width:196px;height:196px;margin-left:-26px}}' : "";
    (document.head || document.documentElement).appendChild(st);
  }
  function bootUI() {
    if (!_isPrimaryOwner || window.__pd33Mounted) return;
    try {
      const de = document.documentElement;
      if (de && de.dataset.pdOwnerTag && de.dataset.pdOwnerTag !== MY_BUILD_TAG) return;
    } catch {
    }
    window.__pd33Mounted = true;
    injectStyles();
    setTimeout(injectStyles, 350);
    installUgLaunchGuard();
    mountShell(true ? "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAQDAwQDAwQEAwQFBAQFBgoHBgYGBg0JCggKDw0QEA8NDw4RExgUERIXEg4PFRwVFxkZGxsbEBQdHx0aHxgaGxr/2wBDAQQFBQYFBgwHBwwaEQ8RGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhr/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD0F7RuBnsKjNo3v+ddI9mMjjsKjNn6Cvf5z5h0jm3s296gazf1JrpmtPamNZ57VamQ6RyzWjd9w/GomtGHrXUtZA9qiax9qrnM3SOWNoT3NQtZt2JrqjYA9VqNtP64FWpkOkcm1m3vULWbHua61rD1GKifT/QVSqGbpHHyWT+9Vns2HrXYPYH0qrJYeq1oqhk6RyT2jAHk1A9q31rq5LDjpVSSyx2/KrUzJ0l2OXe2PqRULW7dMkjBrpJLM+lVjZ8nKkcGrUzF0j6EeyGeB2H8qhaywOldG9ouenYfyqF7UjpyK+e5z7FwOce09qha29q6N7b1GDUDWntWikZumYBth6Uw2vtmtx7M9qhNqR2q+YzcDI+yj0pptAe1bItweoxQYQByKfMQ4GGbHPbNRtYZ7VuhVJ44pxgBFVzEciOZfTj6VXk031FdUbf2pDag9RTUyHTRxcumg9qpyabjOBXcvYBugqnLp3WtFMzdI4aTTv8AZqq1hyRjHBrt5dOPPy1UfTuT8vY1opmEqR7O9tyOOw/lUbW3tWw0IOCOhUHI+lRtDjtXh3PqOVGK9t7VC1t7VuGEelQvBiqUjNxMNrb0GageEDrxW1JCBzXKeNvEEXhLw5qWtXMD3MNjEJXhRwrONwGATxnnvWsXcykrFH/hJdFOrPpR1G3XUEnW38hmwzSmPzNij+IhPmOOgIzjNYvxQ8QXnhHwdfalpNqbq/GI4F2FlVjn52A7AAmvCvgNrk2sfFzVru703fc6sLm4Nz5Zma3GQdm/PyKehOOSFXgYr6d8VaLDq/hy/s7+5a1tJbeRZWC53AowxgfXtz6VopW1Zk43dj490aL4r36XPiWPX79Wtykpt2mLF0YnDeUPlCZUrg856gcV9HfDvx7D408OG+uIfst9aDZfQp821x1YAc4PUDrj6V8j+I/ipfXNvpcHh67uIJNNkkVL1GKGWM4GCnfO0ZDDHJGKg+HfxM1LwJr+oa3C6ajLe2zw3FpPKY4XPVXYgYBXnAx3PrW0qlO3ItXffyMVRq83M3pbbz/rufesYSVQ8bB0boynINVLa8W41m608eWTBCsnBO7kkH24NeE/C/8AaX02+SWz8d20Hh5LWJBbzxM8yS84I2quV7HPIPtW/Z/Eew1nXrKe2n/tHazRW80Y4Ybs8gjPAz156VGhXK/uPaDa/wCzTTZbuq0alrkGnKsqn7VHNAs0IAK7xuAfBxycEHFad1cQ22nPfqRJAsfmA5xlfWpuyuRGNJp/+zVZtOGenY/yrP8AB/j3/hJdeu9Lmtoo1SBriCVGJLIDzketdlaPa6jC81nIs0abgxUjggU+ZoTppnnumfE6/wBNm0wahu2pN5E8RzllMakcHvnJz2HavS/AGur4g8M21xLOJLhQRLk8jnIz+Bxn2r5KvdcndI42u5pIY2EqoWICPhQT78AD8uK9E+CfxC07w/c39tqM6rHeKoUkEskinAGOmDuJrnmk9EdUG1q2fSrKm3cWXbjOc8YrNn1axhhu5WmBS1VWlwDkBuhHrk5HHcGvEvF3xRbQUmsba5L/AGUmzmEeCkgV2G7rweMH169DXLeIfibcw+Exqwu7fztXb+z5bfaC7RpgCTHXhlb0zv471CiurNHJu1kfTcsJOeP0r59/aA1xpvButWmnPHc28hg3BXIdFDqXbHcDC8HHUntXWeA/jFpWt6M9ld3Ev22NGjEsy4yBGAD1PO7t2zXgmu6/Hq02raLbm4mNyJIkEfUFVI5AzwSEz2xyTVx90mS5rl79l28Sy8R6rh1MtwLeAxNgbkYvzn2YJ+de567qWoweHLm1uIRNdW2oCDzM4G5jlDz/AN8gZ5yPXFfGfh7XdS8Fa7HqNkq+bb5yu4EH8R3Hr2NN8b/FTxJ4yiWG71C4jsInV0txMWzIpO2Qt1LDI68cDGK2kmYwa3Ol+LPw98Ot4hMvh/U9F8MST2zTXlhdzkrHIueYmRWHz7eE/vZHBrxe3gt4Y8y759pwBtxgepFaK3U13ZIPOmdVZuGJIVict+Zyfqa0Y/DN7d6KdWkjjtdOEvlLPK+wTSYyURerkdyOBxk1FKnyqy19SpzvvoZH2JLpgbRk2sMAeh7fnWl4Z1B7G6glS6WKZj5RilH7uV8gbWOflyOjdjjPBJFNNO8tRJbOVkTnGeo+lQXGlXYSfWoFU2aTKLhM/Mrkc8eh65reV4rUyi03oe8WXjmfXNOuElvTNDBAwjWY4IHGY2I5PIXOCAQvejQ/jHrVvpVzok98kttOjWJnlfhIQTjbk8YBwCe2PSvD9L1F4LvahXyLkFOTgDcOD7V2fh7wRfeK79re1vY7Kcwh43mjPluwOGG7sQRjp1rCfO3aJvBwSvIWLxXPpGr2dzJdzyRxuGYQylSEBOUyhBB6Zx616V4O+Lo8MeIbZ7mWeLTppy1xGGLCWNhjB6k4z168V53418EappWpwW05W8luEVkNnbYWSQA71XgAsU5wueUrqfCPgC78T6TYX2o2d48MKyW6wFQoSRTtfJ6hcqeOxJ6cmlGNS/KOVSnbm6Ci0vNVdbaztzLO/wAiqRgsQobqeOldnoPwi8SX0LTT2klsrcfKVY7cjcTtJ7V9djQNEnIh0y0aMRKDGYoQsaYHABK89eBz14rCuNPsrKCeC4a9luotzMDCyxxq33WAUbm64HXBGT0qIzi3sEoSS3Pn2f4K6vql1fNJbtb2dxMrxrbo+IgG5wCpySB64ySavw/s/wBvc2FrZar/AGs5gZiZIkxuBJI4YHaQD269a9win06O3U6faajEQgXcqSp82Pfjn1xSRapqUk4+yWGqRR5ALy3DFR9OMVpv0I2t733Hn3hb4WWXhCN5ms44GSEm4ubsAqAF+Z/m4TjOa+Y/iH4m0qfU7+w8CRNaaG0pMtxvbzL988uxPIj/ALidB1PJ49Y+MX7Qs88Go+FvDDl4C0kF7eykMG7MsQA575c/gO9fNylZvlRgcfpWkfMiXkME+9HBPK9RVW2ksLS9im1S0a8s1fMsUcvll19jggH8DXqXgv4L6n438LanrmmXUIvbS6WJNOchTcJsViQ5OMjPTvk15z4h0C80W6ubbULaW2uLZiJo5YyhUZ7g+lU3cSSWxq+KPEPgHUYba3+HGjaxo02WN3aXoWdJumHWXcSjDnjGGyBxW/8AF7W4ppNC0CxIeLQ9NhhuHBU/6QyAugK8YjAVPchieTXGxWFz4KubK8vbN4tVljivbOOZcCOMndFI69TnG4KcZGCeDg5U11Lc3M090xklnkaSVj1Z2OS34kmnBWQpu7HRTlI1kADmJt2D3A5wfwr1L4IjTNS8YtoPiGzE+ma3A0DjCndJ83lrzzg+3ciuSfT7Ky0C1Gbe5u5gbqedM5jVhtWDnuAGZuOpHOBWFaeIJPCmoaXqVo5SSzuIZckdFWZGOT24GPxq5aLUiKu9C/8AFj4bap8NvE91p11bGPTZpHk065JyrQnlR/vAEAg19e/BZNO8afD3QNZ/sqKa8t4XtZpsKv71Xw7A9fmKqx9Sa88/aq0OLVmsNSOn392YrJ1tpYXRbeIb9zmRz8xOCCFGBUP7L3jOOTwfqeiyQLH/AGddrNH5n8SSj+77FD+dZK70RcrWuz6Lm0WAFWNnbB1OQ0mwMp6ZySecHtjqauW/hqMkhJIIUCnn7x/JVrIiuLjU0f7JaSuq5PyQttK+ucf1q9b6P4glGItOkVcEhnAUDj35pNNbuxKae0bnXR+GJF8u4h1m6uNo4VztVuPfp+Vcp8Sfi5b/AA30iKWS2+23UrhIY/OZsjOCzHAAAJ9eamtZdXkmktbe9eO7tcebFnLFCPvqDwRWD46+GafEhrL/AISG8ug1tGQklm4VWVjzvRgQ3PGeOlcTWvvHu/VrQUoNa+ev4/5mb4K+Nml+NPtGnajqkvhvVJ5Qxt5ZkVZWbgrCxwduR93g/N3rM+KXjvR/DPgbXBputJr+vzbraNWmRmgz8rNhSSNo5wa4bxZ+ypq0089zpfiS0uQ5+WK+tmiKjsNylh+grkJ/gj8QNNij83S476KKNVP2CdJd20nnGQxPPcZrSM4N2TscM6FWK5pRf9fgeGtIHHynIx1rpvBPhpdc1K3k1G9g0nR0kH2zULk4iiX0PqT6Dnmmad8OPFera7/Zg0K+024kMkpN9bvBHDEuWZ2dgAFUZJ/SvcvFOreFrHw1beGNCvYDpmmWSKWiUJ9uu2YCQsMZI5JGfQ49aTk1qKMFLQ948KWGiJ4b0628G6rp9xo5DmCWJQxnYcuxbqW7n0HsK5/x7pPhaC4i1TxLBaX2paXEt25YhY2iBwomLDBUkcL944Pavkjwf4xu/Cs1utvey2p0u+Mhh3ny3bBxuTODkFlz6HrTviH40uviBC8MkkVpCt20qRWpKxCZlX922eSoCqF7DFaXb2Y/ZRVL2j72t8jjPGPiO58W+KdV1jWbpL67vbgyvKv3cHoq+gAwAPassQMsbNa5LqN6qeQw9MVizTm2meOcGKSNirBxjmuq8F3IfX9DBtxeiS/t4zCBnzN0ijbjvnNdEXFnJJM09T1qxggtrKFyzRKDKDjPmY5H4dKzfBPg3UPil4qstCjV9P0+a5VtT1G4Xy4bW3B3OSzYGSBtA7nFfdmpfBPwxcaek2gWlodQjl2XFxPMGRWHX7o5Pt2xWbafBueyu5bm3tIPEq5KwAqiRwL1+4xwPqKnnjUWsrCanTekbmL8dJ7K+8JWvh3wSdN1e1uka2vJIpmnktdoGyYBSd2ACu3jrXmP7PWmeIPhF431u58TWyR2F1Z/ZfNt2S48xgwcOEYqduMjPXn0ya+g7j4Z6xcOrXl9o9lhdzQwEloxjgbsYz06V51qfgXWmvJoDAdSlAPEb5BGfVsFuvQVrTp0p6ORzVa1enqoHq1v+0DoHzpf2t8qKQEZYlJf1+UN8v5mpI/jx4buwGmtb+FnOFOArLnIJPoAPrXg194Y1rT1Y3mlXNgqjmR4H/mRiti1vdH/ALE8qe2L3ysdhU42jHr3HsTW7wlDdJv5nKsdidpNL1R9BrZXUpspNO06S2ubWLy1uZblZmkXqVfHU5zz2qzdatLYKXFk+1RvkcMPkbuCO6n1FbEdlY+FbFnRdo+UuqOTk46jJrnPFBTVNNmt45FVp1K7u/PQD2Arxk+Zn1VOXIlBk9t4nhvRHJMqNYzfIGYZaJ+hRvp6+mKuWsVsbmSAI0Lg5AByK8Rsvh7qv9tj+wvErwWbRF5oZRuSYKMsMdnHb2zUI+LepaZPBbajpU6/ZyBHcA7iydg2O4rlq058t3G9vmfS0cPRxMuTC1NX3dvTfTyZ7ff6RLcF5LC7ZSR8yBiAT9K4nWvhxpGtKx1zw7pd+7jBZ7UK3/faYP61u+H/AIg6JrtrFdwTos2cSIGwwPrjuK6yK7jLrJGwe3l4z6GuBQi5Xpza9H+hhVdfD/u8TSvb+Zdul/yPnPUv2cfBV7cXE1nBqGj3UkPklra9MgC+ySA8/jXFXX7LEltbX0eh+KLa4E+1okvrVoSjL0+ZNw7DsK+u7xbJ3ZLyDZ6SL/Osu58NqUMtjP5iHkZP9aHXxdH4WpJff92hkqOX4jWcXC/3fqfDXiX9mjxfq2sWMDpZWyXUginvo7pZYLdOSZGAIY8DgYyTgV6p8BP2aND8GeL5dSuvEDeKtXsl3WNoLZ7SCF+hmJJcsQDgDjGSeuMez6ppVx5h86JgQDnC5B/Gq+n28EMb7/k3jDEscj8fSnTzP2krSj+P6f8ABOyeQ05U1KlU+Vr/AI3/AEOmW78F+D5Vt9RvbK2vmy74lZVZgeRgseRnq1SH4gaZqFzcWum6nYW9gLckTSblUMTjrjB79K87vfhr4euzI401Y55AS0sbFCw9MqcH8qwpfhlY2LvJbS3WEYH95iUDHbsQK9BY3BRV60pL1V1+Fzw62T5lF2oqMl5Oz/Gx6Rp+t6D4Z1NpI/Ej3UF0M3Eawh0LL0IwSV/ImtW3+KHh8SXEge7jhA3s32cELgdFHXJ9SK8Q1PQ9VMjy6fFaXIbkrHIYm/JuP1rjtRvtVsHjivbK4tppDgo6kD8+h/CvVw6wmNV6VRS9GvyPnMU8dlztWouK807ffsfUdr488Oav5LX99d5jYMEuItinjjIXII+tWmfwPrUX2uaCxLMWyFQCQ9eoHr718evrt7NdGBVeN4z868g+4+leneDbywmtv9DkBuDCxIY7iCe1dFTBqmrps5KWYSqu0oo7/WtauNUka6tPtskOVV3ELMgcjgf4DnpW5Z+HdQvdHW4e+hRzCHMJ4YMeise2R+VUYfFGp+K54baF9r7x5PkZjYZGCMg/dx1qzrtxPpay6Bp8LLk5mnkyzTt257CuN8ytFaM9eNpe9e5yOo6Jd2l8gkcWgHK+TN5hPbK7fxqKPQdpElujyE/fJU7h+PauuttNaaLffu/m7du4HDKAMDB7Vr2tylha+Tb25kjQZZj/ADPrW31iSWhtGTicH/wgVrfxSTy2ZSfdkTQjym/Fh1/Kqsl34l8EJMYJv7U0rGXhnX94gHcHv+H5V3N/rN9YtlYdiMu4BVDYz3xWFf6pfaqiIlkZJGXdgDble5/OuKrhYYp3krPutH/Xqe1hc2r0Pcl78P5Zar5dvlYn8N/EzTPEsa2t65tbpfuMxyD7Guv025ks5cZWW1l/iRtwHvXnNl4A0cX0V5q1tFDKreaUiZgWbr857/SqPiOWfw9PFeeFLkxDLebbSsTFNzn/AICR2I/GvLeCq0pc1+e21tH6dn+Hqb1sbg6yapJwvunrFPye6+49bmkaObapDIx4zUE1nZXGfOiEUndk4z9a8u8PeNNe8TK32LTJomgUNKt1GY9gPTkjnPUYzkc12V+Nefwuuq2EB/tBIy8lm4yr4JBUN1BIHBrwnQqSnOdGDa3109UvQujWUFFSmk9tP1Nb+xY4zm1m2g849aDp5RDhULd8cA1zel63qb6NbajqWk3djDOnmFHGXi/3lHI/Wnw+KYrgf6NcLKCOCrZrKpiJUoL2kHG/c9ulGrWvyTUrGnF4ejG/MeQ38JxiqF/4XE6sqquw9Y3+ZT+BqeLW5WwRnPtT5NWmIIKk++Oa8apXo8vuqzXVf5nT/tSbUrNM838WfDdLGFtX02CINEMXcIJIeI/eIHYgc8V5G2vrpGrvLpJDRI37th0I9/WvpDUdVuY7Sd4I/OkEbFI24DHHAz79K+dL+3s7TVXmaBVsryIXMKn+AMMlPwOR+FffcM5vLFqWHrttrZvdrs/6/I/OOJMo+r2xVFKKb1S0Sfdfqf/Z" : "");
    installNativeWidgets();
    ensureApiReady().catch(() => {
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootUI, { once: true });
  } else {
    bootUI();
  }
})();
