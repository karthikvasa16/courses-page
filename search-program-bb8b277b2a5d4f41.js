!function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}
          , t = (new e.Error).stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {},
        e._sentryDebugIds[t] = "7148adc5-fb85-4174-a95c-2053aa286d2f",
        e._sentryDebugIdIdentifier = "sentry-dbid-7148adc5-fb85-4174-a95c-2053aa286d2f")
    } catch (e) {}
}(),
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[157, 1199, 3629], {
    722: e => {
        e.exports = {
            compareDialog: "CompareProgramsModal_compareDialog__aXour",
            header: "CompareProgramsModal_header__eFJxm",
            tableWrapper: "CompareProgramsModal_tableWrapper__fKWG3",
            comparisonTable: "CompareProgramsModal_comparisonTable__dgqQg",
            valueCell: "CompareProgramsModal_valueCell__ovNTT",
            attributeCell: "CompareProgramsModal_attributeCell__2wAhi",
            headerCell: "CompareProgramsModal_headerCell__hoNFQ",
            programHeaderCell: "CompareProgramsModal_programHeaderCell__8NdtT",
            programHeaderContent: "CompareProgramsModal_programHeaderContent__p600P",
            programNameCell: "CompareProgramsModal_programNameCell__V63ZH",
            universityCell: "CompareProgramsModal_universityCell__YTdpF",
            logoImg: "CompareProgramsModal_logoImg__0A_zO",
            placeholderLogo: "CompareProgramsModal_placeholderLogo__YFN_h",
            urlLink: "CompareProgramsModal_urlLink__f6nrY",
            footer: "CompareProgramsModal_footer__CQDB9",
            primaryBtn: "CompareProgramsModal_primaryBtn__xg_np",
            loaderWrapper: "CompareProgramsModal_loaderWrapper__5rPk_",
            noData: "CompareProgramsModal_noData__JjOkS",
            modalHeaderWrapper: "CompareProgramsModal_modalHeaderWrapper__DHPSL",
            closeButton: "CompareProgramsModal_closeButton__LxO3P",
            hiddenCloseButton: "CompareProgramsModal_hiddenCloseButton__hUJR9",
            testList: "CompareProgramsModal_testList__N_yCt",
            testItem: "CompareProgramsModal_testItem__KEq4E",
            testItemLabel: "CompareProgramsModal_testItemLabel__JEOU3",
            testSubItem: "CompareProgramsModal_testSubItem__7aqrj"
        }
    }
    ,
    1142: e => {
        e.exports = {
            walletStaff: "MyWallet_walletStaff__oowJP",
            mainContent: "MyWallet_mainContent__gvGcu",
            myWalletText: "MyWallet_myWalletText__izTHS",
            closeButton: "MyWallet_closeButton__A_e5x",
            sendContainer: "MyWallet_sendContainer__LciFh",
            highlight: "MyWallet_highlight__sSwex",
            addMoneyBtn: "MyWallet_addMoneyBtn__v8WIu",
            sendButton: "MyWallet_sendButton__OYfxP",
            subHeader: "MyWallet_subHeader__KCKrk",
            searchPartner: "MyWallet_searchPartner__lsVSH",
            walletPartner: "MyWallet_walletPartner__3kuhy",
            rightSection: "MyWallet_rightSection__NU97h",
            addMnyBtn: "MyWallet_addMnyBtn__PnFO2",
            settleBalance: "MyWallet_settleBalance__fLz9q",
            balance: "MyWallet_balance__ZHN7_",
            spaceRight: "MyWallet_spaceRight__PEczg",
            blnceAmnt: "MyWallet_blnceAmnt___07SK",
            modalBackdrop: "MyWallet_modalBackdrop__qUgkV",
            modalDialog: "MyWallet_modalDialog__88J2f",
            modalClass: "MyWallet_modalClass__E9ilJ",
            modalHeader: "MyWallet_modalHeader__raKAJ",
            modalBody: "MyWallet_modalBody__iGEEn",
            modalTitle: "MyWallet_modalTitle__tNuRy",
            modalButton: "MyWallet_modalButton__F1_lo",
            crossIcon: "MyWallet_crossIcon__jVzE3",
            otpText: "MyWallet_otpText__uBf2i",
            resendOtpClass: "MyWallet_resendOtpClass__cr_Z0",
            labelClass: "MyWallet_labelClass___dJU0",
            modalInputGroup: "MyWallet_modalInputGroup__dzKQQ",
            bottomActions: "MyWallet_bottomActions__ncn1x",
            noteClass: "MyWallet_noteClass__ih0Fd",
            operatorClass: "MyWallet_operatorClass__o55pO",
            feeCalClass: "MyWallet_feeCalClass__EM035",
            successMsg: "MyWallet_successMsg__eUB4V",
            viewComments: "MyWallet_viewComments__fCXfn",
            requestRef: "MyWallet_requestRef__ioD8c",
            filterClass: "MyWallet_filterClass__NLAeC",
            filterDiv: "MyWallet_filterDiv__00J9M",
            selectClass: "MyWallet_selectClass__DO_ob",
            transactionType: "MyWallet_transactionType__RSB3v",
            "react-datepicker-wrapper": "MyWallet_react-datepicker-wrapper__xb1j_",
            searchBtn: "MyWallet_searchBtn__Orabs",
            datepicker: "MyWallet_datepicker__DLw2a",
            cross: "MyWallet_cross__2BtRf",
            partnercodewitdh: "MyWallet_partnercodewitdh__Bzn3V",
            clearFilter: "MyWallet_clearFilter__XkjKk",
            dropdownClass: "MyWallet_dropdownClass__zUEon",
            tableSpinner: "MyWallet_tableSpinner__dyUaP",
            partnerName: "MyWallet_partnerName__LFk_7",
            partnerCompany: "MyWallet_partnerCompany__Q2v79",
            partnerAddress: "MyWallet_partnerAddress__03KAv",
            refundBtn: "MyWallet_refundBtn__u_Esx",
            exportButton: "MyWallet_exportButton__1aEys",
            termsContent: "MyWallet_termsContent__SgOmQ"
        }
    }
    ,
    3629: (e, t, r) => {
        "use strict";
        r.r(t),
        r.d(t, {
            default: () => s
        });
        var l = r(37876);
        r(14232);
        var a = r(70697)
          , n = r.n(a)
          , o = r(35244)
          , i = r.n(o);
        let s = e => {
            let {isOpen: t, confirmAction: r, actionState: a, message: o, title: s="Failed!"} = e;
            return (0,
            l.jsx)("div", {
                id: "alert-popup",
                children: ( () => {
                    if (!t)
                        return "";
                    switch (a) {
                    case "success":
                        return (0,
                        l.jsx)(n(), {
                            success: !0,
                            title: "Success!",
                            onConfirm: r,
                            confirmBtnCssClass: i().sweetAlert,
                            children: (0,
                            l.jsx)("span", {
                                id: "alert-message",
                                children: o
                            })
                        });
                    case "error":
                        return (0,
                        l.jsx)(n(), {
                            danger: !0,
                            title: s,
                            onConfirm: r,
                            confirmBtnCssClass: i().sweetAlert,
                            children: (0,
                            l.jsx)("span", {
                                id: "alert-message",
                                children: o
                            })
                        });
                    case "invalid":
                        return (0,
                        l.jsx)(n(), {
                            danger: !0,
                            title: "",
                            onConfirm: r,
                            confirmBtnCssClass: i().sweetAlert,
                            children: (0,
                            l.jsx)("span", {
                                id: "alert-message",
                                children: o
                            })
                        });
                    default:
                        return null
                    }
                }
                )()
            })
        }
    }
    ,
    11770: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => s
        });
        var l = r(37876);
        r(14232);
        var a = r(30006)
          , n = r(1142)
          , o = r.n(n)
          , i = r(66558);
        let s = e => {
            let {show: t, onHide: r, children: n, modalTitle: s, modalFooter: d, titleId: c, stylesForModalDialog: u, modalTitleClass: h, stylesForModalTitle: m, stylesModalFooter: p, stylesForModalClass: _, stylesForModalBody: v, stylesForModalBackdrop: g, stylesForCrossIcon: x} = e
              , f = _ || o().modalClass
              , S = g || o().modalBackdrop
              , k = u || o().modalDialog;
            m || o().modalClass,
            v || o().modalClass,
            h || o().modalClass;
            let C = x || o().modalClass;
            return (0,
            l.jsx)(l.Fragment, {
                children: (0,
                l.jsxs)(a.A, {
                    show: t,
                    onHide: r,
                    backdrop: "static",
                    className: f,
                    centered: !0,
                    backdropClassName: S,
                    dialogClassName: k,
                    children: [s && (0,
                    l.jsxs)(a.A.Header, {
                        className: m || o().modalClass,
                        children: [(0,
                        l.jsx)(a.A.Title, {
                            id: c || "",
                            className: h || o().modalClass,
                            children: s
                        }), (0,
                        l.jsx)("div", {
                            id: "btclse",
                            className: C,
                            onClick: r,
                            children: (0,
                            l.jsx)(i.A, {
                                src: "/images/cross.svg",
                                width: 12,
                                height: 12,
                                alt: ""
                            })
                        })]
                    }), (0,
                    l.jsx)(a.A.Body, {
                        className: v || o().modalClass,
                        children: n
                    }), d && (0,
                    l.jsx)(a.A.Footer, {
                        className: p || "",
                        children: d
                    })]
                })
            })
        }
    }
    ,
    12146: e => {
        e.exports = {
            modalBackdrop: "StoryBook_modalBackdrop__mnVwV",
            modalDialog: "StoryBook_modalDialog__rSzBE",
            modalHeader: "StoryBook_modalHeader__Z74d3",
            modalTitle: "StoryBook_modalTitle__WYs8Q",
            modalBody: "StoryBook_modalBody__TjQTo",
            crossIcon: "StoryBook_crossIcon__W6orZ",
            nonColorButton: "StoryBook_nonColorButton__qeQL1",
            coloredButton: "StoryBook_coloredButton__lQs3h",
            basicModalHeader: "StoryBook_basicModalHeader__BfpEv",
            basicModalTitle: "StoryBook_basicModalTitle__YjpoA",
            basicModalFooter: "StoryBook_basicModalFooter___a8c9",
            twoBtnFooter: "StoryBook_twoBtnFooter__CaptA",
            twoCloseBtnFooter: "StoryBook_twoCloseBtnFooter__xFZrk",
            oneBtnFooter: "StoryBook_oneBtnFooter__HwjC5",
            errMsg: "StoryBook_errMsg__YmMsS",
            inputField: "StoryBook_inputField__tiPft",
            resendText: "StoryBook_resendText__6FiVe",
            iconWrapper: "StoryBook_iconWrapper__rLFyU",
            headingWrapper: "StoryBook_headingWrapper__9vC2d",
            msgWrapper: "StoryBook_msgWrapper__Vn_Jn",
            errModalClass: "StoryBook_errModalClass__lt_mt",
            errModalColseBtn: "StoryBook_errModalColseBtn__zy3hP",
            datePickerInput: "StoryBook_datePickerInput__hFOtl",
            warning2Background: "StoryBook_warning2Background__1ho7u",
            modalContent: "StoryBook_modalContent__hlAdq",
            noteText: "StoryBook_noteText__79c5R",
            selectClass: "StoryBook_selectClass__x_cyH"
        }
    }
    ,
    14199: (e, t, r) => {
        "use strict";
        r.d(t, {
            b: () => m,
            A: () => p
        });
        var l = r(37876)
          , a = r(14232)
          , n = r(55663)
          , o = r(35803)
          , i = r(2827)
          , s = r(70698)
          , d = r.n(s);
        let c = (0,
        l.jsxs)("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0,
            l.jsx)("path", {
                d: "M15 5L5 15",
                stroke: "#3B3B3B",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }), (0,
            l.jsx)("path", {
                d: "M5 5L15 15",
                stroke: "#3B3B3B",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })]
        })
          , u = e => {
            let {selectProps: t} = e
              , {menuIsOpen: r} = t;
            return (0,
            l.jsx)(o.c.DropdownIndicator, {
                ...e,
                children: (0,
                l.jsx)("div", {
                    style: {
                        transition: "transform 0.2s ease",
                        transform: r ? "rotate(180deg)" : "rotate(0deg)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    },
                    children: (0,
                    l.jsx)("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "20",
                        height: "20",
                        viewBox: "0 0 20 20",
                        fill: "none",
                        children: (0,
                        l.jsx)("path", {
                            d: "M5 7.5L10 12.5L15 7.5",
                            stroke: "#939393",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                })
            })
        }
          , h = e => {
            var t, r;
            let a = (null == (t = e.data) ? void 0 : t.label) || (null == (r = e.data) ? void 0 : r.name) || "";
            return (0,
            l.jsx)(o.c.SingleValue, {
                ...e,
                children: (0,
                l.jsx)("span", {
                    title: a || void 0,
                    style: {
                        display: "inline-block",
                        width: "100%"
                    },
                    children: (e => e ? e.includes("High to Low") ? e.replace(" - High to Low", " ↓").replace("High to Low", "↓") : e.includes("Low to High") ? e.replace(" - Low to High", " ↑").replace("Low to High", "↑") : e : e)(a)
                })
            })
        }
          , m = {
            control: (e, t) => ({
                ...e,
                fontSize: "16px",
                minHeight: "42px",
                backgroundColor: t.isDisabled ? "#EBEBEB" : "white",
                border: "none",
                borderColor: "transparent",
                boxShadow: "none",
                outline: "none",
                cursor: t.isDisabled ? "not-allowed" : "pointer",
                "&:hover": {
                    border: "none",
                    borderColor: "transparent",
                    boxShadow: "none"
                }
            }),
            menuPortal: e => ({
                ...e,
                zIndex: 998
            }),
            menu: e => ({
                ...e,
                boxShadow: "none",
                marginTop: "1px",
                marginBottom: "1px"
            }),
            menuList: e => ({
                ...e,
                fontSize: "16px",
                padding: "0px 12px",
                border: "1px solid #ebebeb",
                borderRadius: "4px",
                "&::-webkit-scrollbar": {
                    width: "10px",
                    height: "8px"
                },
                "&::-webkit-scrollbar-track": {
                    background: "transparent"
                },
                "&::-webkit-scrollbar-thumb": {
                    background: "#d9d9d9",
                    borderRadius: "10px"
                }
            }),
            option: (e, t) => ({
                ...e,
                fontSize: 16,
                color: t.isSelected ? "#226CF5" : t.isDisabled ? "#CCCCCC" : "#3B3B3B",
                backgroundColor: "white",
                borderBottom: t.isLast ? "none" : "1px solid #ebebeb",
                padding: "12px 0px",
                cursor: t.isDisabled ? "not-allowed" : "pointer"
            }),
            singleValue: e => ({
                ...e,
                color: "#3B3B3B"
            })
        }
          , p = e => {
            let {className: t, options: r=[], placeholder: o, value: s, setSelectedValue: p, labelKey: _="Name", valueKey: v="Id", customStyles: g={}, hideCrossIcon: x=!1, isMulti: f=!1, isDisabled: S, onWrapperClick: k, bottomAllowedSpace: C, isClearable: y=!0, closeMenuOnSelect: b=!0, isSearchable: j=!1, customOptionComponent: w, showSortArrows: N=!1, error: M=""} = e
              , [I,F] = (0,
            a.useState)("bottom")
              , L = (0,
            a.useRef)(null);
            return (0,
            l.jsxs)("div", {
                ref: L,
                className: "".concat(d().customSelectV2, " ").concat(t, " ").concat(S ? d().disabled : ""),
                onClick: k,
                style: S ? {
                    cursor: "not-allowed"
                } : {},
                children: [(0,
                l.jsx)(i.Ay, {
                    styles: {
                        ...m,
                        ...g
                    },
                    onMenuOpen: () => {
                        let e = L.current.getBoundingClientRect()
                          , t = window.innerHeight - e.bottom
                          , l = r.length > 3 ? 350 : 250;
                        t < (C || l) ? F("top") : F("bottom")
                    }
                    ,
                    menuPlacement: I,
                    isClearable: y,
                    isMulti: f,
                    isSearchable: j,
                    name: o,
                    placeholder: o,
                    menuPortalTarget: document.body,
                    options: r.map(e => ({
                        ...e,
                        value: e[v],
                        label: e[_],
                        isDisabled: e.isDisabled,
                        tooltipMessage: e.tooltipMessage
                    })),
                    value: s,
                    onChange: e => {
                        p(e)
                    }
                    ,
                    isDisabled: S,
                    closeMenuOnSelect: b,
                    components: {
                        DropdownIndicator: u,
                        IndicatorSeparator: () => null,
                        ClearIndicator: e => (0,
                        l.jsx)(l.Fragment, {
                            children: !x && (0,
                            l.jsx)(n.A.Text, {
                                ...null == e ? void 0 : e.innerProps,
                                className: d().cross,
                                onClick: () => {
                                    p(null)
                                }
                                ,
                                children: c
                            })
                        }),
                        ...w && {
                            Option: w
                        },
                        ...N && {
                            SingleValue: h
                        }
                    }
                }), M && (0,
                l.jsx)("div", {
                    className: d().error,
                    children: M
                })]
            })
        }
    }
    ,
    19919: e => {
        e.exports = {
            modalDialog: "SelectIntakeYearModal_modalDialog__iNLul",
            modalHeader: "SelectIntakeYearModal_modalHeader__09JqC",
            modalTitle: "SelectIntakeYearModal_modalTitle__9k82C",
            modalBody: "SelectIntakeYearModal_modalBody__A_8t0",
            modalContent: "SelectIntakeYearModal_modalContent__88PJQ",
            tableContainer: "SelectIntakeYearModal_tableContainer__tBoPr",
            tableHeader: "SelectIntakeYearModal_tableHeader__VvP_o",
            headerCell: "SelectIntakeYearModal_headerCell__uunO9",
            tableBody: "SelectIntakeYearModal_tableBody__0_ggx",
            tableRow: "SelectIntakeYearModal_tableRow__Rr6nI",
            programDetailsHeaderContainer: "SelectIntakeYearModal_programDetailsHeaderContainer__VK926",
            programDetailsCell: "SelectIntakeYearModal_programDetailsCell__SugkF",
            programTitle: "SelectIntakeYearModal_programTitle__WUmK6",
            programDetailsContainer: "SelectIntakeYearModal_programDetailsContainer__bJoB_",
            programInfo: "SelectIntakeYearModal_programInfo__7vBk3",
            infoItem: "SelectIntakeYearModal_infoItem__MITQV",
            intakeCell: "SelectIntakeYearModal_intakeCell__wO9Bq",
            programDetails: "SelectIntakeYearModal_programDetails__KViuv",
            customStyleForSelect: "SelectIntakeYearModal_customStyleForSelect__89LY3",
            customSelectForModal: "SelectIntakeYearModal_customSelectForModal__XnGZz",
            intakeHeaderCell: "SelectIntakeYearModal_intakeHeaderCell___BEfY",
            yearCell: "SelectIntakeYearModal_yearCell__1I0tO",
            yearHeaderCell: "SelectIntakeYearModal_yearHeaderCell__7vs9N",
            removeButton: "SelectIntakeYearModal_removeButton__8o1qM",
            modalFooter: "SelectIntakeYearModal_modalFooter__mqmuz",
            footerContent: "SelectIntakeYearModal_footerContent__fT9_L",
            submitButton: "SelectIntakeYearModal_submitButton__bQKoi",
            loaderOverlay: "SelectIntakeYearModal_loaderOverlay__aKs5H",
            errorItemIntake: "SelectIntakeYearModal_errorItemIntake__ZW6Bx",
            errorSelectIntake: "SelectIntakeYearModal_errorSelectIntake__172eZ",
            toggleControl: "SelectIntakeYearModal_toggleControl__Qt7mj",
            formCheck: "SelectIntakeYearModal_formCheck__4LOiY",
            formSwitch: "SelectIntakeYearModal_formSwitch__Wprl5",
            formCheckInput: "SelectIntakeYearModal_formCheckInput__ln4Bx",
            formCheckLabel: "SelectIntakeYearModal_formCheckLabel__Ygq2i",
            commentsSection: "SelectIntakeYearModal_commentsSection__QFMu2",
            commentsHeading: "SelectIntakeYearModal_commentsHeading__FfYZf",
            commentsInputContainer: "SelectIntakeYearModal_commentsInputContainer__EGHKo",
            commentsInput: "SelectIntakeYearModal_commentsInput__S8TC0",
            infoIcon: "SelectIntakeYearModal_infoIcon__sp_eh",
            confirmActionModalBackdrop: "SelectIntakeYearModal_confirmActionModalBackdrop__oP4P_",
            confirmActionModal: "SelectIntakeYearModal_confirmActionModal__kZQun",
            modalContentWrapper: "SelectIntakeYearModal_modalContentWrapper__kQpHj",
            confirmationModalTitle: "SelectIntakeYearModal_confirmationModalTitle__zOuJL",
            confirmationTitle: "SelectIntakeYearModal_confirmationTitle__cT8OP",
            confirmationText: "SelectIntakeYearModal_confirmationText__aYtow",
            modalFooterButtons: "SelectIntakeYearModal_modalFooterButtons__Ii41h",
            cancelBtn: "SelectIntakeYearModal_cancelBtn__x_Wx0",
            okBtn: "SelectIntakeYearModal_okBtn__9Kag2"
        }
    }
    ,
    22386: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => o
        });
        var l = r(37876)
          , a = r(14232)
          , n = r(84161);
        let o = e => {
            let t = (0,
            n.KH)("Enable_Paid_Plans_Chatbot");
            (0,
            a.useEffect)( () => {
                let e = document.createElement("script");
                return e.src = "".concat("https://widgets.coursefinder.ai", "/chatbot.iife.js"),
                e.type = "text/javascript",
                e.async = !0,
                document.body.appendChild(e),
                () => {
                    document.body.removeChild(e)
                }
            }
            , []);
            let {accessToken: r, roleInfo: o, userId: i, nodebaseurl: s, reactbaseurl: d, themeSettingsData: c, username: u, gpsBaseUrl: h, userType: m, isCounsellor: p} = e
              , _ = o ? (e => {
                for (let t of ["Partner", "Staff"]) {
                    let r = e.find(e => (null == e ? void 0 : e.name) === t);
                    if (r)
                        return null == r ? void 0 : r.name
                }
            }
            )(o) : void 0;
            return (0,
            l.jsx)("div", {
                children: (0,
                l.jsx)("cf-chatbot-component", {
                    token: r,
                    userid: i,
                    roleinfo: _,
                    nodebaseurl: s,
                    reactbaseurl: d,
                    themesettingsdata: JSON.stringify(c),
                    username: u,
                    gpsbaseurl: h,
                    gpsapiurl: "https://api-payment-platform.coursefinder.ai",
                    usertype: m,
                    paidplansenabled: t,
                    iscounsellor: p
                })
            })
        }
    }
    ,
    25365: e => {
        e.exports = {
            paddingBottom16: "SearchResults_paddingBottom16__i5f3c",
            paddingBottom12: "SearchResults_paddingBottom12__ZAek8",
            searchResultsContainer: "SearchResults_searchResultsContainer__XfUb4",
            searchSection: "SearchResults_searchSection__H8hZ5",
            searchContainer: "SearchResults_searchContainer__9IFQy",
            mainContent: "SearchResults_mainContent__gTkQD",
            resultsGridContainer: "SearchResults_resultsGridContainer___tcEB",
            tabletFilterButtons: "SearchResults_tabletFilterButtons__i9eGC",
            searchResultsMain: "SearchResults_searchResultsMain__hUOcv",
            resultsHeader: "SearchResults_resultsHeader__9Joc8",
            resultsInfo: "SearchResults_resultsInfo__RcO11",
            resultsCount: "SearchResults_resultsCount__oe3_z",
            pageInfo: "SearchResults_pageInfo__bIsek",
            resultsControls: "SearchResults_resultsControls__Wuazb",
            viewTabs: "SearchResults_viewTabs__1yZgG",
            tabBtn: "SearchResults_tabBtn__cwm2c",
            active: "SearchResults_active__Z5Tp8",
            universitiesTab: "SearchResults_universitiesTab__o_oSa",
            sortControls: "SearchResults_sortControls__O8Ll_",
            sortSelect: "SearchResults_sortSelect__IFhoC",
            selectionControls: "SearchResults_selectionControls__O0Ieb",
            selectionControlsLeft: "SearchResults_selectionControlsLeft__a8PVx",
            selectionControlsPanel: "SearchResults_selectionControlsPanel__I_AFC",
            toggleControl: "SearchResults_toggleControl__PPzLd",
            formCheck: "SearchResults_formCheck__qz8Mb",
            formSwitch: "SearchResults_formSwitch__QEHSK",
            formCheckInput: "SearchResults_formCheckInput__AHYs_",
            formCheckLabel: "SearchResults_formCheckLabel__LvljM",
            selectAllCheckbox: "SearchResults_selectAllCheckbox__sSfYT",
            checkmark: "SearchResults_checkmark__tV110",
            selectAllLabel: "SearchResults_selectAllLabel__oCoHA",
            eligibilityTabs: "SearchResults_eligibilityTabs__6ynaU",
            eligibilityTab: "SearchResults_eligibilityTab__Yn47D",
            viewSelectedLink: "SearchResults_viewSelectedLink__GoGV3",
            pagination: "SearchResults_pagination__rGXUX",
            pageBtn: "SearchResults_pageBtn__2AmBk",
            arrowBtn: "SearchResults_arrowBtn__jAJGj",
            pageDots: "SearchResults_pageDots__KRO6s",
            searchResults: "SearchResults_searchResults__Erk5y",
            loadingState: "SearchResults_loadingState__FSohy",
            resultsGrid: "SearchResults_resultsGrid__acmCo",
            resultCard: "SearchResults_resultCard__msYrJ",
            deadlinePassed: "SearchResults_deadlinePassed__KRrox",
            programName: "SearchResults_programName__kMWPL",
            cardHeader: "SearchResults_cardHeader__MVTZq",
            cardHeaderRight: "SearchResults_cardHeaderRight__o_lIM",
            checkboxCustom: "SearchResults_checkboxCustom__BXTXO",
            containCheck: "SearchResults_containCheck__K82z4",
            cardApplyButton: "SearchResults_cardApplyButton__EeM1s",
            disabled: "SearchResults_disabled__AwDki",
            deadlinePassedBadge: "SearchResults_deadlinePassedBadge__Vsv5h",
            nonEligibleBadge: "SearchResults_nonEligibleBadge__FFVG_",
            nonEligibleTooltipTrigger: "SearchResults_nonEligibleTooltipTrigger__ortcb",
            highlightBadgeWrap: "SearchResults_highlightBadgeWrap__Q0s3k",
            highlightBadge: "SearchResults_highlightBadge__Dljz0",
            materialSymbolsRounded: "SearchResults_materialSymbolsRounded__PVeHs",
            badgeTooltip: "SearchResults_badgeTooltip__5ol_F",
            uniCountryPanel: "SearchResults_uniCountryPanel__icPOP",
            universityProgram: "SearchResults_universityProgram__3uduc",
            countryDiv: "SearchResults_countryDiv__fTKwq",
            iconBlue: "SearchResults_iconBlue__V_YaQ",
            conText: "SearchResults_conText__4B99K",
            fontSize16: "SearchResults_fontSize16__p1oSk",
            searchResultItems: "SearchResults_searchResultItems__Tq92K",
            greyLabel: "SearchResults_greyLabel__4Z8wS",
            tutionDiv: "SearchResults_tutionDiv___c2wl",
            applicationDiv: "SearchResults_applicationDiv__SV16i",
            commissionDiv: "SearchResults_commissionDiv__APJAy",
            dFlexCommission: "SearchResults_dFlexCommission__4cCnE",
            concentrationAndSomethingNotRight: "SearchResults_concentrationAndSomethingNotRight__Pmfdm",
            comtxt: "SearchResults_comtxt__Rqq6u",
            commissionTooltipTrigger: "SearchResults_commissionTooltipTrigger__nCOXP",
            divintake: "SearchResults_divintake__7As58",
            intakeIconDiv: "SearchResults_intakeIconDiv__4CTPW",
            openCloseIntakeWrapper: "SearchResults_openCloseIntakeWrapper__he9Ea",
            openIntakeDiv: "SearchResults_openIntakeDiv__uiEHf",
            closedIntakeDiv: "SearchResults_closedIntakeDiv__2EFFH",
            intakeCard: "SearchResults_intakeCard__c6Ya1",
            closedIntake: "SearchResults_closedIntake__54Err",
            openIntakeCard: "SearchResults_openIntakeCard__1GUYi",
            closedIntakeCard: "SearchResults_closedIntakeCard__DbMKG",
            closedIntakeInfo: "SearchResults_closedIntakeInfo__ydbuc",
            closedIntakeInfoTooltip: "SearchResults_closedIntakeInfoTooltip__Y0KQO",
            modalCourseCorrectionsRequestLink: "SearchResults_modalCourseCorrectionsRequestLink__v7PbW",
            rankBorder: "SearchResults_rankBorder__fleY4",
            rank: "SearchResults_rank__z6Nfp",
            ranking: "SearchResults_ranking____bxo",
            noResults: "SearchResults_noResults__CW8y1",
            backToSearchBtn: "SearchResults_backToSearchBtn__Cw3iX",
            bottomPagination: "SearchResults_bottomPagination__IgNf9",
            resultsSummary: "SearchResults_resultsSummary__tYirO",
            errorMessage: "SearchResults_errorMessage__18zTD",
            loadingMessage: "SearchResults_loadingMessage__7y4Sj",
            clearfix: "SearchResults_clearfix__a2n4_",
            gridRow: "SearchResults_gridRow__t96P1",
            gridColHalf: "SearchResults_gridColHalf__xAx7U",
            durationAndSomethingNotRight: "SearchResults_durationAndSomethingNotRight__EcsQm",
            staffCardContent: "SearchResults_staffCardContent__cHYj5",
            gridColFull: "SearchResults_gridColFull__jgV2f",
            flexDisplay: "SearchResults_flexDisplay__NaW4H",
            leftBorder: "SearchResults_leftBorder__K2XQN",
            marginBottom: "SearchResults_marginBottom__fTktN",
            courseDescription: "SearchResults_courseDescription__NX4OD",
            courseDescriptionContent: "SearchResults_courseDescriptionContent__VHvxj",
            courseDescriptionText: "SearchResults_courseDescriptionText__eM79K",
            readMoreLink: "SearchResults_readMoreLink__t244N",
            rankingSection: "SearchResults_rankingSection__H_Anu",
            linkPrimary: "SearchResults_linkPrimary__xBye6",
            textDark: "SearchResults_textDark__JETJJ",
            underlinedLink: "SearchResults_underlinedLink__6UJ3N",
            rankingItem: "SearchResults_rankingItem__R_4oA",
            closedIntakes: "SearchResults_closedIntakes__qBeme",
            exceededLimitModal: "SearchResults_exceededLimitModal__HDPHe",
            exceededLimitModalHeader: "SearchResults_exceededLimitModalHeader__t5LpU",
            exceededLimitModalBody: "SearchResults_exceededLimitModalBody__vJSy_",
            exceededLimitContent: "SearchResults_exceededLimitContent__bqt5g",
            exceededLimitIconWrapper: "SearchResults_exceededLimitIconWrapper__Liru6",
            exceededLimitIcon: "SearchResults_exceededLimitIcon__wb199",
            exceededLimitTitle: "SearchResults_exceededLimitTitle__atNMW",
            exceededLimitMessage: "SearchResults_exceededLimitMessage__1TLFh",
            exceededLimitButton: "SearchResults_exceededLimitButton__G_1pa",
            gap0: "SearchResults_gap0__jOwHx"
        }
    }
    ,
    29225: e => {
        e.exports = {
            quickFilters: "QuickFiltersGrid_quickFilters__BHkq7",
            quickFiltersHead: "QuickFiltersGrid_quickFiltersHead__m5_uq",
            quickFiltersColon: "QuickFiltersGrid_quickFiltersColon__YTN2D",
            searchOccurred: "QuickFiltersGrid_searchOccurred__L4_9o",
            quickFiltersList: "QuickFiltersGrid_quickFiltersList___Tvid",
            quickFiltersLabel: "QuickFiltersGrid_quickFiltersLabel__mpwfh",
            filterItem: "QuickFiltersGrid_filterItem__6x1_s",
            active: "QuickFiltersGrid_active__hBAx7",
            "material-symbols-rounded": "QuickFiltersGrid_material-symbols-rounded__ShhWz",
            quickFilterCount: "QuickFiltersGrid_quickFilterCount__NJea3",
            removeFilter: "QuickFiltersGrid_removeFilter__olmm_",
            inactive: "QuickFiltersGrid_inactive__wIZ3H",
            iconSkeleton: "QuickFiltersGrid_iconSkeleton__sGBfG",
            iconWrapper: "QuickFiltersGrid_iconWrapper__jrOmE",
            shimmer: "QuickFiltersGrid_shimmer__30_MB",
            viewMoreLink: "QuickFiltersGrid_viewMoreLink__relY_",
            skeletonWrapper: "QuickFiltersGrid_skeletonWrapper__PHbAj",
            skeletonItem: "QuickFiltersGrid_skeletonItem__6OTLp",
            skeleton1: "QuickFiltersGrid_skeleton1__TvQjB",
            skeleton2: "QuickFiltersGrid_skeleton2__QL0zk",
            skeleton3: "QuickFiltersGrid_skeleton3__RFZcq",
            skeleton4: "QuickFiltersGrid_skeleton4__5aN_y",
            skeleton5: "QuickFiltersGrid_skeleton5__UxRM7",
            skeleton6: "QuickFiltersGrid_skeleton6__XFk_x",
            skeletonSearchOccurred: "QuickFiltersGrid_skeletonSearchOccurred__Pvnv_",
            skeletonLabel: "QuickFiltersGrid_skeletonLabel__4z5Gt"
        }
    }
    ,
    35113: e => {
        e.exports = {
            bottomActionBarContainer: "BottomActionBar_bottomActionBarContainer__erv_i",
            bottomActionBarContainerHidden: "BottomActionBar_bottomActionBarContainerHidden__8QnTZ",
            bottomActionBarWrapper: "BottomActionBar_bottomActionBarWrapper__0_Zwt",
            bottomActionBar: "BottomActionBar_bottomActionBar__g9J7e",
            positioofcoursescomp: "BottomActionBar_positioofcoursescomp__xszag",
            "disable-control": "BottomActionBar_disable-control__BNo7l",
            leftSection: "BottomActionBar_leftSection__BGLJh",
            selectedCount: "BottomActionBar_selectedCount__pARwl",
            spnTotalCourses: "BottomActionBar_spnTotalCourses__W7BPr",
            linkBtn: "BottomActionBar_linkBtn__2DNpU",
            "deselectall-btn": "BottomActionBar_deselectall-btn__ZSiwe",
            actionBtn: "BottomActionBar_actionBtn__e9Jlf",
            "downloadtop25-btn": "BottomActionBar_downloadtop25-btn__8felX",
            primaryBtn: "BottomActionBar_primaryBtn__gGHMG",
            disabledBtn: "BottomActionBar_disabledBtn__WWaO8",
            tooltipWrapper: "BottomActionBar_tooltipWrapper__91n1L"
        }
    }
    ,
    38890: e => {
        e.exports = {
            landingPage: "SelectedProgram_landingPage__3BV6m",
            heroContent: "SelectedProgram_heroContent__C_gYM",
            heroTitle: "SelectedProgram_heroTitle__BNLGz",
            heroSubtitle: "SelectedProgram_heroSubtitle__nVQQ2",
            searchSection: "SelectedProgram_searchSection__8iB5P",
            searchContainer: "SelectedProgram_searchContainer__Wmt_O",
            selectedProgramsContainer: "SelectedProgram_selectedProgramsContainer__LqOsc",
            selectedProgramsHeader: "SelectedProgram_selectedProgramsHeader__9rF4Z",
            selectedProgramsTitle: "SelectedProgram_selectedProgramsTitle__Q5ruB",
            backToSearchLink: "SelectedProgram_backToSearchLink__zu_f3",
            searchResultsSection: "SelectedProgram_searchResultsSection__KCghS",
            searchResultsContainer: "SelectedProgram_searchResultsContainer__KyxvO",
            searchResultsHeader: "SelectedProgram_searchResultsHeader__4TUYl",
            searchResultsTitle: "SelectedProgram_searchResultsTitle__QSYHy",
            mainContent: "SelectedProgram_mainContent__mmgCA",
            resultsGrid: "SelectedProgram_resultsGrid__JMU8v",
            errorMessage: "SelectedProgram_errorMessage__EgmI5",
            loadingMessage: "SelectedProgram_loadingMessage__hepW9",
            noResultsSection: "SelectedProgram_noResultsSection__0570_",
            noResultsContainer: "SelectedProgram_noResultsContainer__aPVfc",
            noResultsContent: "SelectedProgram_noResultsContent__ei_Vu",
            noResultsTitle: "SelectedProgram_noResultsTitle__D2VB6",
            noResultsMessage: "SelectedProgram_noResultsMessage__CDdwF",
            noResultsSuggestions: "SelectedProgram_noResultsSuggestions__su2_m"
        }
    }
    ,
    41601: e => {
        e.exports = {
            dropdown: "StudentDropdown_dropdown__1FYhG",
            searchContainer: "StudentDropdown_searchContainer__CtTy3",
            searchInput: "StudentDropdown_searchInput__wsmQR",
            studentList: "StudentDropdown_studentList__Pq3DL",
            studentItem: "StudentDropdown_studentItem__I_dK4",
            subText: "StudentDropdown_subText__nQ6Y4",
            noResults: "StudentDropdown_noResults__SxJm_",
            loadingText: "StudentDropdown_loadingText__6_mLM",
            loadingMore: "StudentDropdown_loadingMore__X2L4D",
            endMessage: "StudentDropdown_endMessage___KjvO",
            loaderDots: "StudentDropdown_loaderDots__qRCpX",
            dotFlashing: "StudentDropdown_dotFlashing__w_HIY"
        }
    }
    ,
    43473: (e, t, r) => {
        (window.__NEXT_P = window.__NEXT_P || []).push(["/search-program", function() {
            return r(80700)
        }
        ])
    }
    ,
    51044: e => {
        e.exports = {
            dialog: "DownloadSelectedProgramsModal_dialog__rl0Th",
            modalHeader: "DownloadSelectedProgramsModal_modalHeader__jGe8Y",
            modalHeaderWrapper: "DownloadSelectedProgramsModal_modalHeaderWrapper__RvxWk",
            headerActions: "DownloadSelectedProgramsModal_headerActions__pykvi",
            modalTitle: "DownloadSelectedProgramsModal_modalTitle__KZXUe",
            downloadAllLink: "DownloadSelectedProgramsModal_downloadAllLink__seE_n",
            closeButton: "DownloadSelectedProgramsModal_closeButton__qMFcb",
            hiddenCloseButton: "DownloadSelectedProgramsModal_hiddenCloseButton__spGkW",
            modalBody: "DownloadSelectedProgramsModal_modalBody__Pg2iC",
            programList: "DownloadSelectedProgramsModal_programList__bVHtU",
            programRow: "DownloadSelectedProgramsModal_programRow__jf0dc",
            leftSide: "DownloadSelectedProgramsModal_leftSide__tL3_I",
            rightSide: "DownloadSelectedProgramsModal_rightSide__IdP28",
            programInfo: "DownloadSelectedProgramsModal_programInfo__fUXOc",
            index: "DownloadSelectedProgramsModal_index__nU5Zf",
            programName: "DownloadSelectedProgramsModal_programName__sGO0Q",
            programDetails: "DownloadSelectedProgramsModal_programDetails__8qo50",
            detailItem: "DownloadSelectedProgramsModal_detailItem__ohyfP",
            iconWrapper: "DownloadSelectedProgramsModal_iconWrapper__Hyl9W",
            detailText: "DownloadSelectedProgramsModal_detailText__i4YKF",
            deleteBtn: "DownloadSelectedProgramsModal_deleteBtn__Zsp9Q",
            removeButton: "DownloadSelectedProgramsModal_removeButton__xhbKD",
            footer: "DownloadSelectedProgramsModal_footer__rXbhe",
            modalFooterClass: "DownloadSelectedProgramsModal_modalFooterClass__smHFp",
            clearBtn: "DownloadSelectedProgramsModal_clearBtn___loAV",
            primaryBtn: "DownloadSelectedProgramsModal_primaryBtn__gOMft",
            compareBtn: "DownloadSelectedProgramsModal_compareBtn__wr7ko",
            emptyText: "DownloadSelectedProgramsModal_emptyText__juzdA",
            compareFooter: "DownloadSelectedProgramsModal_compareFooter__tRqRe",
            errorModal: "DownloadSelectedProgramsModal_errorModal__JXEh5",
            errorPopupWrapper: "DownloadSelectedProgramsModal_errorPopupWrapper__f5Dzh",
            errorPopupBackdrop: "DownloadSelectedProgramsModal_errorPopupBackdrop__SQLR2",
            errorModalHeader: "DownloadSelectedProgramsModal_errorModalHeader__iAKNy",
            errorModalBody: "DownloadSelectedProgramsModal_errorModalBody__F4j2T",
            errorContent: "DownloadSelectedProgramsModal_errorContent__7f_Xi",
            errorIconWrapper: "DownloadSelectedProgramsModal_errorIconWrapper__65aFJ",
            errorIcon: "DownloadSelectedProgramsModal_errorIcon__3wZMu",
            errorTitle: "DownloadSelectedProgramsModal_errorTitle__K7RXt",
            errorMessage: "DownloadSelectedProgramsModal_errorMessage__J_le9",
            errorButton: "DownloadSelectedProgramsModal_errorButton__oGvgF"
        }
    }
    ,
    52262: e => {
        e.exports = {
            sliderWrapper: "QuickFiltersSlider_sliderWrapper__FPynW",
            sliderTitle: "QuickFiltersSlider_sliderTitle__92Y7n",
            sliderBlock: "QuickFiltersSlider_sliderBlock__xtCpg",
            swiperContainer: "QuickFiltersSlider_swiperContainer__QNEUZ",
            slide: "QuickFiltersSlider_slide__GQmrr",
            slideHeader: "QuickFiltersSlider_slideHeader__SEI67",
            imgWrap: "QuickFiltersSlider_imgWrap__ZNnkt",
            icon: "QuickFiltersSlider_icon__3O4tb",
            viewProg: "QuickFiltersSlider_viewProg__KOKEN",
            arrowIcon: "QuickFiltersSlider_arrowIcon__rb2_u",
            heading: "QuickFiltersSlider_heading__bQ4fy",
            desc: "QuickFiltersSlider_desc__7jgWi",
            arrow: "QuickFiltersSlider_arrow__dSMgz",
            arrowWrapper: "QuickFiltersSlider_arrowWrapper__Mkib7",
            left: "QuickFiltersSlider_left__UXgWY",
            leftArrow: "QuickFiltersSlider_leftArrow__r_CIc",
            right: "QuickFiltersSlider_right__rDPgA",
            rightArrow: "QuickFiltersSlider_rightArrow___Al7x",
            dots: "QuickFiltersSlider_dots__oQoiC",
            dot: "QuickFiltersSlider_dot__EC_pw",
            "swiper-pagination-bullet-active": "QuickFiltersSlider_swiper-pagination-bullet-active__PE8oz",
            dotsContainer: "QuickFiltersSlider_dotsContainer__NgWQj",
            "material-symbols-rounded": "QuickFiltersSlider_material-symbols-rounded__phmCG"
        }
    }
    ,
    52415: e => {
        e.exports = {
            inputContainer: "CustomTextInput_inputContainer__SquTr",
            labelRow: "CustomTextInput_labelRow__w0cw_",
            label: "CustomTextInput_label__tiboV",
            required: "CustomTextInput_required__Iejgw",
            infoIcon: "CustomTextInput_infoIcon__qAq4G",
            inputWrapper: "CustomTextInput_inputWrapper__uELYp",
            disabled: "CustomTextInput_disabled__G_FKH",
            input: "CustomTextInput_input__UsZ74",
            inputWithClear: "CustomTextInput_inputWithClear__idig3",
            textarea: "CustomTextInput_textarea__2XvAu",
            leftIcon: "CustomTextInput_leftIcon__1zFOV",
            rightIcon: "CustomTextInput_rightIcon__3JR_G",
            clearIcon: "CustomTextInput_clearIcon__Q_cx2",
            error: "CustomTextInput_error__O4ueA"
        }
    }
    ,
    53110: e => {
        e.exports = {
            componentLayout: "SearchPage_componentLayout__3iJwS"
        }
    }
    ,
    56188: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => n
        });
        var l = r(14232)
          , a = r(65266);
        let n = e => {
            let {isCustomTheme: t=!1, themeSettingsData: r={}, isThemeV2: n=!1} = e;
            (0,
            l.useEffect)( () => {
                let e = document.documentElement.style;
                if (e)
                    if (t) {
                        var l, o, i, s, d, c, u, h;
                        e.setProperty("--button-color", (null == r || null == (o = r.settings) || null == (l = o.button) ? void 0 : l.colour) || a.M7h),
                        e.setProperty("--button-color-1", (null == r || null == (s = r.settings) || null == (i = s.button) ? void 0 : i.colour) || a.M7h),
                        e.setProperty("--text-color-1", (null == r || null == (c = r.settings) || null == (d = c.text) ? void 0 : d.colour) || a.M7h),
                        e.setProperty("--icon-color-1", (null == r || null == (h = r.settings) || null == (u = h.icon) ? void 0 : u.colour) || a.M7h)
                    } else
                        n && (e.setProperty("--button-color", a.gZ$),
                        e.setProperty("--button-color-1", a.gZ$),
                        e.setProperty("--text-color-1", a.gZ$),
                        e.setProperty("--icon-color-1", a.gZ$))
            }
            , [t, r, n])
        }
    }
    ,
    66364: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => s
        });
        var l = r(37876);
        r(14232);
        var a = r(30006)
          , n = r(12146)
          , o = r.n(n)
          , i = r(66558);
        let s = e => {
            let {show: t, onHide: r, children: n, modalTitle: s, modalFooter: d, titleId: c, stylesForModalDialog: u, modalTitleClass: h, stylesForModalTitle: m, stylesModalFooter: p, isCrossBtnPresent: _, modalBodyClass: v, customCrossIcon: g, className: x, backdropClassName: f} = e;
            return (0,
            l.jsx)(l.Fragment, {
                children: (0,
                l.jsxs)(a.A, {
                    show: t,
                    onHide: r,
                    backdrop: "static",
                    centered: !0,
                    backdropClassName: f || o().modalBackdrop,
                    dialogClassName: u || o().modalDialog,
                    className: x,
                    children: [(0,
                    l.jsxs)(a.A.Header, {
                        className: m || o().basicModalHeader,
                        children: [s && (0,
                        l.jsx)(a.A.Title, {
                            id: c || "",
                            className: h || o().basicModalTitle,
                            children: s
                        }), _ && (0,
                        l.jsx)("div", {
                            id: "btclse",
                            className: o().crossIcon,
                            onClick: r,
                            children: g || (0,
                            l.jsx)(i.A, {
                                src: "/images/cross.svg",
                                width: 12,
                                height: 12,
                                alt: ""
                            })
                        })]
                    }), (0,
                    l.jsx)(a.A.Body, {
                        className: v || o().modalBody,
                        children: n
                    }), d && (0,
                    l.jsx)(a.A.Footer, {
                        className: p || o().basicModalFooter,
                        children: d
                    })]
                })
            })
        }
    }
    ,
    68971: e => {
        e.exports = {
            searchProgramContainer: "SearchProgram_searchProgramContainer__72F44",
            searchSection: "SearchProgram_searchSection__aUR91",
            searchContainer: "SearchProgram_searchContainer__8sHp7",
            enquirySearchContainer: "SearchProgram_enquirySearchContainer__wo_pi",
            link: "SearchProgram_link__UX1Lf"
        }
    }
    ,
    70698: e => {
        e.exports = {
            customSelectV2: "CustomSelectV2_customSelectV2__eVb1B",
            cross: "CustomSelectV2_cross__pU9md",
            disabled: "CustomSelectV2_disabled__wHokC"
        }
    }
    ,
    73928: e => {
        e.exports = {
            filtersSidebar: "FiltersSidebar_filtersSidebar__A5RhZ",
            filterSection: "FiltersSidebar_filterSection__TYnex",
            filterHeader: "FiltersSidebar_filterHeader__KJ9Rx",
            filterIcon: "FiltersSidebar_filterIcon__HuuaI",
            filterGroup: "FiltersSidebar_filterGroup__bUCId",
            sectionTitle: "FiltersSidebar_sectionTitle__ivgCu",
            inputGroup: "FiltersSidebar_inputGroup__8AZZJ",
            inputLabel: "FiltersSidebar_inputLabel__GSi2n",
            required: "FiltersSidebar_required__AIGnP",
            infoIcon: "FiltersSidebar_infoIcon__FVN1g",
            filterSelect: "FiltersSidebar_filterSelect__cMEsi",
            filterInput: "FiltersSidebar_filterInput__q41nC",
            scoreInputGroup: "FiltersSidebar_scoreInputGroup__C3nyw",
            scoreInput: "FiltersSidebar_scoreInput__NX0BX",
            filterButtons: "FiltersSidebar_filterButtons__ajbLR",
            resetBtn: "FiltersSidebar_resetBtn__an6un",
            resetIcon: "FiltersSidebar_resetIcon__d_zCr",
            applyBtn: "FiltersSidebar_applyBtn__nzg6z",
            searchIcon: "FiltersSidebar_searchIcon__83AQD",
            universitySearch: "FiltersSidebar_universitySearch__y2jrX",
            searchInputWrapper: "FiltersSidebar_searchInputWrapper__XbfZP",
            clearSearchBtn: "FiltersSidebar_clearSearchBtn__ieB8h",
            universitySearchInput: "FiltersSidebar_universitySearchInput__lTx0X",
            universityList: "FiltersSidebar_universityList__hB2GA",
            filterTabPanel: "FiltersSidebar_filterTabPanel__kWqr_",
            loadingText: "FiltersSidebar_loadingText__WlaGF",
            noDataText: "FiltersSidebar_noDataText__ENeRj",
            errorMessage: "FiltersSidebar_errorMessage__x7J0d",
            universityText: "FiltersSidebar_universityText__FzrlR",
            programLevelList: "FiltersSidebar_programLevelList__v8XL6",
            programText: "FiltersSidebar_programText__51KxK",
            feeSlider: "FiltersSidebar_feeSlider__KnjCQ",
            sliderContainer: "FiltersSidebar_sliderContainer__lr9SA",
            sliderTrack: "FiltersSidebar_sliderTrack__YxgRw",
            sliderRange: "FiltersSidebar_sliderRange__KAC2r",
            sliderHandle: "FiltersSidebar_sliderHandle__BIN_b",
            left: "FiltersSidebar_left__FAi03",
            right: "FiltersSidebar_right__88FL2",
            sliderLabels: "FiltersSidebar_sliderLabels__Fvriv",
            feeSliderFilterGroup: "FiltersSidebar_feeSliderFilterGroup__2YdE_",
            checkboxItem: "FiltersSidebar_checkboxItem__LKsLB",
            checkmark: "FiltersSidebar_checkmark__gw4Fu",
            checkboxText: "FiltersSidebar_checkboxText__nNK7D",
            formControl: "FiltersSidebar_formControl____HQd",
            spCheckDifferentCountry: "FiltersSidebar_spCheckDifferentCountry__vHgRl",
            universitiesFilterGroup: "FiltersSidebar_universitiesFilterGroup__Ngxg6",
            programLevelFilterGroup: "FiltersSidebar_programLevelFilterGroup__2j08q",
            filterInputs: "FiltersSidebar_filterInputs__hX1lg",
            formGroup: "FiltersSidebar_formGroup__hex9o",
            marginBottom18: "FiltersSidebar_marginBottom18__WegVN",
            waiverOptionsContainer: "FiltersSidebar_waiverOptionsContainer__3I_5j",
            waiverNote: "FiltersSidebar_waiverNote___WqWA",
            waiverNoteText: "FiltersSidebar_waiverNoteText__T28Ea",
            truncatedText: "FiltersSidebar_truncatedText__OFMPu",
            tooltip: "FiltersSidebar_tooltip__5IOIS",
            fadeIn: "FiltersSidebar_fadeIn__GPGwL",
            tooltipContent: "FiltersSidebar_tooltipContent__KhYW7",
            tooltipArrow: "FiltersSidebar_tooltipArrow__hmwQk",
            waiverCheckboxes: "FiltersSidebar_waiverCheckboxes__x8nGx",
            waiverCheckboxRow: "FiltersSidebar_waiverCheckboxRow__PdUj5",
            waiverCheckboxGroup: "FiltersSidebar_waiverCheckboxGroup__Creu1",
            waiverCheckboxLabel: "FiltersSidebar_waiverCheckboxLabel__N2gjw",
            marksInputContainer: "FiltersSidebar_marksInputContainer__yNeG6",
            marksInput: "FiltersSidebar_marksInput__6JZ0J",
            ieltsScoreRow: "FiltersSidebar_ieltsScoreRow__s_2Fz",
            pteScoreRow: "FiltersSidebar_pteScoreRow__6B2G2",
            toeflScoreRow: "FiltersSidebar_toeflScoreRow__SVcn4",
            ieltsOverallField: "FiltersSidebar_ieltsOverallField__SyOxQ",
            pteOverallField: "FiltersSidebar_pteOverallField__cmO_4",
            toeflOverallField: "FiltersSidebar_toeflOverallField__S5cXO",
            studentDropdownContainer: "FiltersSidebar_studentDropdownContainer__1LlbY",
            studentDropdown: "FiltersSidebar_studentDropdown__WZWyX",
            errorText: "FiltersSidebar_errorText__CfkM7",
            studentDropdownTrigger: "FiltersSidebar_studentDropdownTrigger__D_qna",
            clearIcon: "FiltersSidebar_clearIcon__2jv3g",
            studentSearchInput: "FiltersSidebar_studentSearchInput__5ei_6",
            noArrowBg: "FiltersSidebar_noArrowBg__rJW0F",
            dropdownIcon: "FiltersSidebar_dropdownIcon__2L8yo",
            studentDropdownList: "FiltersSidebar_studentDropdownList__F8ELc",
            studentOption: "FiltersSidebar_studentOption__IsInk",
            selected: "FiltersSidebar_selected__LvF0R",
            noStudentsText: "FiltersSidebar_noStudentsText__xQbMB",
            applyFiltersModalBody: "FiltersSidebar_applyFiltersModalBody__KAy6f",
            "irs--flat": "FiltersSidebar_irs--flat__uMT7l",
            "irs-handle": "FiltersSidebar_irs-handle__kBgTs",
            applyFiltersModalDialog: "FiltersSidebar_applyFiltersModalDialog__TFewB",
            applyFiltersModalHeader: "FiltersSidebar_applyFiltersModalHeader__fXDBX",
            applyFiltersModalTitle: "FiltersSidebar_applyFiltersModalTitle__ktlnZ",
            applyFiltersModalContent: "FiltersSidebar_applyFiltersModalContent__KFYER",
            applyFiltersModalFooter: "FiltersSidebar_applyFiltersModalFooter__0MNOr",
            applyFiltersModalFooterContent: "FiltersSidebar_applyFiltersModalFooterContent__tF1oB",
            filterTabs: "FiltersSidebar_filterTabs__JmhvJ",
            filterTab: "FiltersSidebar_filterTab__ekLR7",
            active: "FiltersSidebar_active__kn5Sg",
            filterTabContent: "FiltersSidebar_filterTabContent__oJwLk",
            eligibilityModalDialog: "FiltersSidebar_eligibilityModalDialog__dhyj_",
            eligibilityModalHeader: "FiltersSidebar_eligibilityModalHeader__TEQ4Y",
            eligibilityModalTitle: "FiltersSidebar_eligibilityModalTitle__tyZRZ",
            eligibilityModalBody: "FiltersSidebar_eligibilityModalBody__JWk2w",
            eligibilityModalContent: "FiltersSidebar_eligibilityModalContent__uIKUM",
            error: "FiltersSidebar_error__XKvqR",
            label: "FiltersSidebar_label___3jap",
            eligibilityModalFooter: "FiltersSidebar_eligibilityModalFooter__z5g7Z",
            eligibilityModalFooterContent: "FiltersSidebar_eligibilityModalFooterContent__CNj58",
            StateOfResidence: "FiltersSidebar_StateOfResidence__DfP3i",
            HighestQualificationId: "FiltersSidebar_HighestQualificationId__wJkUc",
            twoColumnRow: "FiltersSidebar_twoColumnRow__Ztnhu",
            tabletFilterButtons: "FiltersSidebar_tabletFilterButtons__pPQMu",
            filtersBtn: "FiltersSidebar_filtersBtn__3KVcj",
            checkEligibilityBtn: "FiltersSidebar_checkEligibilityBtn__b2ZKc",
            checkEligibilityIcon: "FiltersSidebar_checkEligibilityIcon__Xv_UL",
            applyConfirmationModal: "FiltersSidebar_applyConfirmationModal__3Fs4i",
            errorPopup: "FiltersSidebar_errorPopup__Nm54a",
            errorPopupHeader: "FiltersSidebar_errorPopupHeader__DWT_o",
            errorPopupTitle: "FiltersSidebar_errorPopupTitle__et_Yk",
            errorPopupBody: "FiltersSidebar_errorPopupBody__2Meru",
            errorPopupFooter: "FiltersSidebar_errorPopupFooter__ZHosU",
            partnerOption: "FiltersSidebar_partnerOption__CHNKz",
            studentSearchDropdownContainer: "FiltersSidebar_studentSearchDropdownContainer__oIOcA",
            studentSearchDropdownTrigger: "FiltersSidebar_studentSearchDropdownTrigger__5e8N7",
            open: "FiltersSidebar_open__kgWye",
            selectedText: "FiltersSidebar_selectedText__WP9mp",
            placeholderText: "FiltersSidebar_placeholderText__lCUWB",
            clearIconBtn: "FiltersSidebar_clearIconBtn__Qd6Zk",
            dropdownArrow: "FiltersSidebar_dropdownArrow__J4yCP",
            rotated: "FiltersSidebar_rotated__B6qXW",
            studentSearchDropdownPanel: "FiltersSidebar_studentSearchDropdownPanel__RPuE8",
            dropdownSearchWrapper: "FiltersSidebar_dropdownSearchWrapper__77_R9",
            dropdownSearchInput: "FiltersSidebar_dropdownSearchInput__8w0z9",
            searchClearBtn: "FiltersSidebar_searchClearBtn__H1zWd",
            dropdownOptionsList: "FiltersSidebar_dropdownOptionsList__25NqL",
            dropdownOption: "FiltersSidebar_dropdownOption__9yjJu",
            studentName: "FiltersSidebar_studentName__QuzaG",
            partnerOptionContent: "FiltersSidebar_partnerOptionContent__0CEPK",
            studentOptionContent: "FiltersSidebar_studentOptionContent__SZ5Bc",
            studentEmail: "FiltersSidebar_studentEmail__IAzW_",
            partnerDetails: "FiltersSidebar_partnerDetails__3m2ke",
            dropdownLoadingText: "FiltersSidebar_dropdownLoadingText__riebc",
            dropdownNoResults: "FiltersSidebar_dropdownNoResults__5TICt",
            dropdownHint: "FiltersSidebar_dropdownHint__yLLDH",
            stylesForModalBody: "FiltersSidebar_stylesForModalBody__I4JZV",
            disabled: "FiltersSidebar_disabled__zTSg2",
            waiverCheckboxError: "FiltersSidebar_waiverCheckboxError__9giP3"
        }
    }
    ,
    76307: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => l.default
        });
        var l = r(3629)
    }
    ,
    79604: e => {
        e.exports = {
            searchBarContainer: "SearchBar_searchBarContainer__Cs4N1",
            searchBarHeader: "SearchBar_searchBarHeader__dd5xD",
            searchBarTitle: "SearchBar_searchBarTitle__mgMOS",
            searchBarSubtitle: "SearchBar_searchBarSubtitle__oWV34",
            searchBarHeaderBottom: "SearchBar_searchBarHeaderBottom__3520r",
            mainSearchBar: "SearchBar_mainSearchBar__yAmwI",
            inputGroupAddon: "SearchBar_inputGroupAddon__jVDwe",
            filterTitle: "SearchBar_filterTitle__uM6T9",
            searchInputGroup: "SearchBar_searchInputGroup___wFl_",
            searchInputContainer: "SearchBar_searchInputContainer__v_YfY",
            searchInput: "SearchBar_searchInput__6Xhw7",
            provinceStateSelect: "SearchBar_provinceStateSelect__WDJfQ",
            clearSearchBtn: "SearchBar_clearSearchBtn__20FdF",
            intakeFilterContainer: "SearchBar_intakeFilterContainer__fqYk8",
            intakeFilter: "SearchBar_intakeFilter__ifBMx",
            multiSelectDropdown: "SearchBar_multiSelectDropdown__RvaTY",
            selectedItems: "SearchBar_selectedItems__2c_UY",
            selectedItem: "SearchBar_selectedItem__iYlvU",
            removeItem: "SearchBar_removeItem__yaliB",
            moreIndicator: "SearchBar_moreIndicator__sttAf",
            dropdownArrow: "SearchBar_dropdownArrow__5sACN",
            yearFilterContainer: "SearchBar_yearFilterContainer__KXuZQ",
            yearFilter: "SearchBar_yearFilter__Icp5Z",
            yearSelect: "SearchBar_yearSelect__a8Fbo",
            nationalityInputGroup: "SearchBar_nationalityInputGroup__S4_K2",
            locationInputGroup: "SearchBar_locationInputGroup__veavA",
            locationInputContainer: "SearchBar_locationInputContainer__bH_Nr",
            otherInput: "SearchBar_otherInput__BjprB",
            nationalitySelect: "SearchBar_nationalitySelect__VmezM",
            stateSelect: "SearchBar_stateSelect___BRW2",
            searchBtn: "SearchBar_searchBtn__IWRC1",
            advancedSearchToggle: "SearchBar_advancedSearchToggle__RCY8u",
            advancedSearchButtonContainer: "SearchBar_advancedSearchButtonContainer__SYNPj",
            advancedSearchButtonWrapper: "SearchBar_advancedSearchButtonWrapper__vxdg_",
            advancedSearchBtn: "SearchBar_advancedSearchBtn__8b64H",
            active: "SearchBar_active__n3JSV",
            toggleIcon: "SearchBar_toggleIcon__3lTkq",
            rotated: "SearchBar_rotated__ceigH",
            marginBottom12: "SearchBar_marginBottom12__WGmYG",
            marginBottom16: "SearchBar_marginBottom16__G1bgu",
            marginBottom20: "SearchBar_marginBottom20__BSaZ4",
            suggestionList: "SearchBar_suggestionList__dXFHl",
            suggestOption: "SearchBar_suggestOption__NDhs3",
            suggestionText: "SearchBar_suggestionText__t7sv_",
            suggestionTag: "SearchBar_suggestionTag__8SFXH",
            suggestionTagPROGRAM: "SearchBar_suggestionTagPROGRAM__LnYlP",
            suggestionTagUNIVERSITY: "SearchBar_suggestionTagUNIVERSITY__NqvwU"
        }
    }
    ,
    80700: (e, t, r) => {
        "use strict";
        let l;
        r.r(t),
        r.d(t, {
            __N_SSP: () => tT,
            default: () => tR
        });
        var a = r(37876)
          , n = r(77328)
          , o = r.n(n)
          , i = r(14232)
          , s = r(53110)
          , d = r.n(s)
          , c = r(98477)
          , u = r(54587)
          , h = r.n(u)
          , m = r(25365)
          , p = r.n(m);
        let _ = () => (0,
        a.jsxs)("div", {
            className: p().noResults,
            children: [(0,
            a.jsx)(h(), {
                src: "/images/no-results.svg",
                alt: "No results",
                width: 202,
                height: 202
            }), (0,
            a.jsx)("p", {
                children: "No Programs Found."
            })]
        });
        var v = r(73928)
          , g = r.n(v)
          , x = r(94108);
        let f = e => {
            var t;
            let {sliderRef: l, filterConfig: a, refineFilters: n, setRefineFilters: o, currentFeesRange: s, shouldInitialize: d=!0, currencySymbol: c} = e
              , u = (0,
            i.useRef)(!1)
              , h = (0,
            i.useRef)(s)
              , m = (0,
            i.useRef)(o)
              , p = (0,
            i.useRef)(n);
            return (0,
            i.useEffect)( () => {
                m.current = o,
                p.current = n
            }
            , [o, n]),
            (0,
            i.useEffect)( () => {
                u.current || (h.current = s)
            }
            , [s]),
            (0,
            i.useEffect)( () => {
                if (d && l.current)
                    return (async () => {
                        try {
                            var e;
                            let t = (await Promise.resolve().then(r.t.bind(r, 92054, 23))).default;
                            await r.e(2930).then(r.t.bind(r, 12930, 23));
                            let n = t(l.current)
                              , o = a["refine-tuition-fee-min-max-values"] || {
                                "min-value": 0,
                                "max-value": 1e5,
                                "step-value": 25e3
                            }
                              , i = n.data("ionRangeSlider");
                            i && i.destroy();
                            let s = (null == (e = p.current["refine-tuition-fee-min-max-values"]) ? void 0 : e.aboveMaxValue) || !1;
                            n.ionRangeSlider({
                                type: "double",
                                min: o["min-value"],
                                max: o["max-value"],
                                from: h.current.from,
                                to: h.current.to,
                                step: 1e3,
                                grid: !0,
                                grid_num: o["max-value"] / o["step-value"],
                                prefix: "",
                                postfix: "",
                                disable: s,
                                prettify: function(e) {
                                    return 0 === e ? "0" : (e / 1e3).toFixed(0) + "k"
                                },
                                onFinish: function(e) {
                                    var t;
                                    if (null == (t = p.current["refine-tuition-fee-min-max-values"]) ? void 0 : t.aboveMaxValue)
                                        return;
                                    let r = {
                                        "min-value": e.from,
                                        "max-value": e.to
                                    };
                                    m.current(e => ({
                                        ...e,
                                        "refine-tuition-fee-min-max-values": r
                                    })),
                                    l.current && (l.current.value = "".concat(e.from, ";").concat(e.to))
                                }
                            }),
                            u.current = !0
                        } catch (e) {
                            console.error("Failed to initialize Ion Range Slider:", e)
                        }
                    }
                    )(),
                    () => {
                        if (l.current && 1)
                            try {
                                let e = r(92054)(l.current).data("ionRangeSlider");
                                e && e.destroy(),
                                u.current = !1
                            } catch (e) {
                                console.error("Failed to destroy Ion Range Slider:", e)
                            }
                    }
            }
            , [d, a, c]),
            (0,
            i.useEffect)( () => {
                if (l.current)
                    try {
                        let t = r(92054)(l.current).data("ionRangeSlider");
                        if (t) {
                            var e;
                            let r = (null == (e = n["refine-tuition-fee-min-max-values"]) ? void 0 : e.aboveMaxValue) || !1;
                            t.update({
                                disable: r
                            })
                        }
                    } catch (e) {
                        console.error("Failed to update slider disable state:", e)
                    }
            }
            , [null == (t = n["refine-tuition-fee-min-max-values"]) ? void 0 : t.aboveMaxValue]),
            null
        }
        ;
        var S = r(66364)
          , k = r(83581)
          , C = r(8145)
          , y = r.n(C)
          , b = r(19850)
          , j = r.n(b)
          , w = r(14e3)
          , N = r(79067)
          , M = r(61279)
          , I = r(43683)
          , F = r(39091);
        let L = e => {
            let {id: t, checked: r, onChange: l, label: n, containerClassName: o="", labelClassName: i="", dataFieldName: s, children: d, disabled: c=!1} = e;
            return (0,
            a.jsxs)("div", {
                className: o,
                children: [(0,
                a.jsx)("input", {
                    type: "checkbox",
                    id: t,
                    checked: r,
                    onChange: l,
                    disabled: c,
                    ...s && {
                        "data-fieldname": s
                    }
                }), (0,
                a.jsx)("label", {
                    htmlFor: t,
                    className: i,
                    children: n
                }), d]
            })
        }
        ;
        var B = r(70510);
        let E = {
            GET_SEARCH_CONFIG: "".concat("https://api.coursefinder.ai/cf/v1", "/search-program/config"),
            POST_SEARCH_FILTERS: "".concat("https://api.coursefinder.ai/cf/v1", "/search-program/filters-data"),
            GET_PARTNER_STUDENTS: function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
                  , r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20
                  , l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
                return "".concat("https://api.coursefinder.ai/cf/v1", "/search-program/partners/").concat(e, "/students?page=").concat(t, "&page-size=").concat(r).concat(l ? "&keyword=".concat(encodeURIComponent(l)) : "")
            }
        }
          , P = async e => {
            var t;
            let r = await y().get("".concat(E.GET_SEARCH_CONFIG), {
                headers: e
            });
            return null == r || null == (t = r.data) ? void 0 : t.data
        }
          , T = async function(e, t, r) {
            var l;
            let a, n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (n) {
                a = new URLSearchParams;
                let e = t.split("&")
                  , r = e[0];
                a.append("filters", r);
                for (let t = 1; t < e.length; t++) {
                    let[r,l] = e[t].split("=");
                    r && l && a.append(r, l)
                }
            } else
                (a = new URLSearchParams).append("filters", t),
                (null == r ? void 0 : r.userId) && a.append("userId", r.userId);
            let o = "".concat(E.POST_SEARCH_FILTERS)
              , i = "".concat(o, "?").concat(a.toString())
              , s = await y().post(i, r, {
                headers: e
            });
            return null == s || null == (l = s.data) ? void 0 : l.data
        }
          , R = async function(e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1
              , l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 20
              , a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ""
              , n = arguments.length > 5 ? arguments[5] : void 0
              , o = E.GET_PARTNER_STUDENTS(t, r, l, a)
              , i = await y().get(o, {
                headers: e,
                cancelToken: n
            });
            return null == i ? void 0 : i.data
        }
          , A = async function(e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            try {
                var l;
                let a = "".concat("https://api.coursefinder.ai/cf", "/v3/search-program/courses")
                  , n = t;
                if (r) {
                    a = "".concat("https://api.coursefinder.ai/cf", "/v1/search-program/staff/courses");
                    let {filters: {"student-nationality-id": e, ...r}, ...l} = t;
                    n = {
                        ...l,
                        filters: r
                    }
                }
                let o = await y().post(a, n, {
                    headers: e
                });
                return null == o || null == (l = o.data) ? void 0 : l.data
            } catch (e) {
                throw console.error("❌ Error fetching search results:", e),
                Error("Failed to fetch search results")
            }
        }
          , D = async (e, t) => {
            try {
                let r = await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/download-selected-courses"), t, {
                    headers: e,
                    responseType: "blob"
                });
                return URL.createObjectURL(r.data)
            } catch (e) {
                throw console.error("❌ Error downloading selected programs:", e),
                Error("Failed to download selected programs")
            }
        }
          , O = async (e, t) => {
            try {
                return (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/download-compare-courses"), t, {
                    headers: e,
                    responseType: "blob"
                })).data
            } catch (e) {
                throw console.error("❌ Error downloading compare programs:", e),
                Error("Failed to download compare programs")
            }
        }
          , W = async (e, t) => {
            try {
                let r = await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/compare-courses-data"), t, {
                    headers: e
                });
                return null == r ? void 0 : r.data
            } catch (e) {
                throw console.error("❌ Error fetching compare courses data:", e),
                Error("Failed to fetch compare courses data")
            }
        }
          , H = async e => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/highlights"), {
            headers: e
        })).data.data
          , V = async e => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/featured-universities"), {
            headers: e
        })).data.data
          , G = async e => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/default-featured-universities"), {
            headers: e
        })).data.data
          , q = async (e, t) => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/state-lookup-values/").concat(t), {
            headers: e
        })).data.data
          , U = async (e, t) => (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/course-feedback"), t, {
            headers: e
        })).data.data
          , Q = async (e, t) => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/universities/states?keyword=").concat(t), {
            headers: e
        })).data.data
          , Y = async (e, t) => (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/apply-programs"), t, {
            headers: e
        })).data.data
          , Z = async (e, t) => (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/enquiry/submit-course-recommendation"), t, {
            headers: e
        })).data.data
          , z = async (e, t) => (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/students/login-email-check"), t, {
            headers: e
        })).data.data
          , K = async (e, t) => await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/student-register"), t, {
            headers: e
        })
          , X = async (e, t, r) => (await y().get("".concat("https://api.coursefinder.ai/cf", "/v3/search-program/partners/").concat(t, "/students/").concat(r), {
            headers: e
        })).data.data
          , J = async (e, t, r, l, a) => {
            let n = new URLSearchParams;
            return n.append("filters", r),
            l && n.append("student-country-id", l),
            a && n.append("student-education-country-id", a),
            (await y().post("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/filters-data?").concat(n.toString()), t, {
                headers: e
            })).data.data
        }
          , $ = async (e, t, r) => (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/course-auto-suggestions?keyword=").concat(t), {
            headers: e,
            cancelToken: r
        })).data.data
          , ee = async function(e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            return (await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/partner-list?searchText=").concat(t, "&page=").concat(r), {
                headers: e
            })).data.data
        }
          , et = async (e, t) => {
            var r;
            let l = await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/").concat(t, "/partner-relevant-data"), {
                headers: e
            });
            return null == l || null == (r = l.data) ? void 0 : r.data
        }
          , er = async (e, t) => {
            var r;
            let l = await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/partner-data/student/").concat(t), {
                headers: e
            });
            return null == l || null == (r = l.data) ? void 0 : r.data
        }
          , el = async (e, t) => {
            var r;
            let l = await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/enquiry-details/").concat(t), {
                headers: e
            });
            return null == l || null == (r = l.data) ? void 0 : r.data
        }
          , ea = async e => {
            var t;
            let r = await y().get("".concat("https://api.coursefinder.ai/cf/v1", "/search-program/courses-count"), {
                headers: e
            });
            return null == r || null == (t = r.data) ? void 0 : t.data
        }
        ;
        var en = r(96798)
          , eo = r(55663)
          , ei = r(52415)
          , es = r.n(ei);
        let ed = e => {
            let {label: t, value: r, placeholder: l, isMandatory: n=!1, disabled: o=!1, multiline: i=!1, error: s="", leftIcon: d, rightIcon: c, showInfoIcon: u=!1, maxLength: h, onChange: m, onRightIconClick: p, onInfoClick: _, customStyles: v={}, inputType: g="text", allowDecimal: x=!1, showClearIcon: f=!1, onClear: S, id: k, name: C} = e;
            return (0,
            a.jsxs)("div", {
                className: "".concat(es().inputContainer, " ").concat(null == v ? void 0 : v.container),
                children: [t && (0,
                a.jsxs)("div", {
                    className: es().labelRow,
                    children: [(0,
                    a.jsxs)("label", {
                        className: es().label,
                        children: [t, " ", n && (0,
                        a.jsx)("span", {
                            className: es().required,
                            children: "*"
                        })]
                    }), u && (0,
                    a.jsx)("span", {
                        className: es().infoIcon,
                        onClick: _,
                        children: "ℹ️"
                    })]
                }), (0,
                a.jsxs)(en.A, {
                    className: "".concat(es().inputWrapper, " ").concat(o ? es().disabled : ""),
                    children: [d && (0,
                    a.jsx)("span", {
                        className: es().leftIcon,
                        children: d
                    }), i ? (0,
                    a.jsx)(eo.A.Control, {
                        as: "textarea",
                        rows: 3,
                        value: r,
                        disabled: o,
                        placeholder: l,
                        maxLength: h,
                        autoComplete: "off",
                        id: k,
                        name: C,
                        onChange: e => m(e.target.value),
                        className: "".concat(es().input, " ").concat(es().textarea)
                    }) : (0,
                    a.jsx)(eo.A.Control, {
                        type: g,
                        value: r,
                        placeholder: l,
                        disabled: o,
                        maxLength: h,
                        autoComplete: "off",
                        id: k,
                        name: C,
                        onKeyDown: e => {
                            "number" === g && ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
                        }
                        ,
                        onChange: e => {
                            let t = e.target.value;
                            "number" === g && (t = x ? (t = t.replace(/[^0-9.]/g, "")).replace(/(\..*)\./g, "$1") : t.replace(/[^0-9]/g, "")),
                            m(t)
                        }
                        ,
                        className: "".concat(es().input, " ").concat(f && r && !o ? es().inputWithClear : ""),
                        inputMode: "number" === g ? x ? "decimal" : "numeric" : void 0
                    }), c && (0,
                    a.jsx)("span", {
                        className: es().rightIcon,
                        onClick: p,
                        children: c
                    }), f && r && !o && (0,
                    a.jsx)("button", {
                        type: "button",
                        className: es().clearIcon,
                        onClick: e => {
                            e.stopPropagation(),
                            S ? S() : m("")
                        }
                        ,
                        "aria-label": "Clear input",
                        children: (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "14",
                            height: "14",
                            viewBox: "0 0 14 14",
                            fill: "none",
                            children: [(0,
                            a.jsx)("path", {
                                d: "M10.5 3.5L3.5 10.5",
                                stroke: "#3B3B3B",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M3.5 3.5L10.5 10.5",
                                stroke: "#3B3B3B",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })
                    })]
                }), !!s && (0,
                a.jsx)("div", {
                    className: es().error,
                    children: s
                })]
            })
        }
        ;
        var ec = r(33274);
        let eu = e => {
            let {content: t, children: r, placement: l="top", className: n="", tooltipStyle: o={}, contentStyle: s={}, tooltipClassName: d="", offset: c=[0, 8]} = e
              , [u,h] = (0,
            i.useState)(!1)
              , m = (0,
            i.useRef)(null)
              , p = (0,
            i.useRef)(null)
              , _ = (0,
            i.useRef)(null)
              , v = (0,
            i.useRef)(!0);
            (0,
            i.useEffect)( () => (v.current = !0,
            m.current && p.current && (_.current = (0,
            ec.n4)(m.current, p.current, {
                placement: l,
                modifiers: [{
                    name: "offset",
                    options: {
                        offset: c
                    }
                }, {
                    name: "preventOverflow",
                    options: {
                        padding: 8
                    }
                }, {
                    name: "flip",
                    options: {
                        fallbackPlacements: ["top", "bottom", "left", "right"]
                    }
                }]
            })),
            () => {
                _.current && (_.current.destroy(),
                _.current = null)
            }
            ), [l]),
            (0,
            i.useLayoutEffect)( () => () => {
                v.current = !1,
                p.current && (p.current.style.visibility = "hidden",
                p.current.style.opacity = "0",
                p.current.style.pointerEvents = "none"),
                _.current && (_.current.destroy(),
                _.current = null)
            }
            , []),
            (0,
            i.useEffect)( () => {
                _.current && u && _.current.update()
            }
            , [u]);
            let g = () => {
                v.current && h(!0)
            }
              , x = () => {
                v.current && h(!1)
            }
            ;
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsx)("div", {
                    ref: m,
                    onMouseEnter: g,
                    onMouseLeave: x,
                    onMouseDown: x,
                    onFocus: g,
                    onBlur: x,
                    className: n,
                    style: {
                        cursor: "pointer"
                    },
                    children: r
                }), (0,
                a.jsx)("div", {
                    ref: p,
                    className: "tooltip ".concat(u ? "tooltip-visible" : "", " ").concat(d),
                    role: "tooltip",
                    style: {
                        visibility: u ? "visible" : "hidden",
                        opacity: +!!u,
                        pointerEvents: "none",
                        ...o
                    },
                    children: (0,
                    a.jsxs)("div", {
                        className: "tooltip-content",
                        style: s,
                        children: [(0,
                        a.jsx)("div", {
                            className: "text-content",
                            children: t
                        }), (0,
                        a.jsx)("i", {
                            className: "tooltip-arrow"
                        })]
                    })
                })]
            })
        }
          , eh = e => {
            let {label: t, placeholder: r="Select", options: l, selectedValue: n, onSelectionChange: o, isLoading: s=!1, required: d=!1, className: c="", id: u, name: h, disabled: m=!1, showTooltip: p=!1, tooltipContent: _="", error: v, showClearIcon: x=!1, onClear: f} = e
              , [S,k] = (0,
            i.useState)(!1)
              , C = (0,
            i.useRef)(null)
              , [y,b] = (0,
            i.useState)("");
            (0,
            i.useEffect)( () => {
                let e = e => {
                    C.current && !C.current.contains(e.target) && k(!1)
                }
                ;
                return document.addEventListener("mousedown", e),
                () => {
                    document.removeEventListener("mousedown", e)
                }
            }
            , []);
            let j = l.filter(e => e.label.toLowerCase().includes(y.toLowerCase()));
            return (0,
            a.jsxs)("div", {
                className: g().inputGroup,
                children: [(0,
                a.jsxs)("label", {
                    className: "".concat(g().inputLabel, " ").concat(d ? g().required : ""),
                    children: [t, p && (0,
                    a.jsx)("div", {
                        style: {
                            display: "inline-block"
                        },
                        children: (0,
                        a.jsx)(eu, {
                            content: _,
                            tooltipStyle: {
                                maxWidth: "185px"
                            },
                            children: (0,
                            a.jsx)("svg", {
                                width: "16",
                                height: "16",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                className: g().infoIcon,
                                children: (0,
                                a.jsx)("path", {
                                    d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 5v4M8 11h.01",
                                    style: {
                                        stroke: "var(--button-color-1)"
                                    },
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })
                            })
                        })
                    })]
                }), (0,
                a.jsx)("div", {
                    className: g().studentDropdownContainer,
                    ref: C,
                    children: (0,
                    a.jsxs)("div", {
                        className: g().studentDropdown,
                        children: [(0,
                        a.jsxs)("div", {
                            className: g().studentDropdownTrigger,
                            onClick: () => {
                                !m && (S ? (k(!1),
                                b("")) : (k(!0),
                                n || b("")))
                            }
                            ,
                            children: [(0,
                            a.jsx)("input", {
                                type: "text",
                                className: "".concat(g().formControl, " ").concat(g().studentSearchInput, " ").concat(g().noArrowBg, " ").concat(c),
                                placeholder: r,
                                value: S ? y : ( () => {
                                    if (n) {
                                        let e = l.find(e => e.value === n || e.value === n.toString() || e.value.toString() === n.toString());
                                        return e ? e.label : ""
                                    }
                                    return ""
                                }
                                )() || "",
                                onChange: e => {
                                    !m && (b(e.target.value),
                                    S || k(!0))
                                }
                                ,
                                disabled: m,
                                id: u,
                                name: h,
                                autoComplete: "off"
                            }), x && n && !m && (0,
                            a.jsx)("button", {
                                type: "button",
                                className: g().clearIcon,
                                onClick: e => {
                                    e.stopPropagation(),
                                    b(""),
                                    f && f()
                                }
                                ,
                                "aria-label": "Clear selection",
                                children: (0,
                                a.jsxs)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 14 14",
                                    fill: "none",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M10.5 3.5L3.5 10.5",
                                        stroke: "#3B3B3B",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M3.5 3.5L10.5 10.5",
                                        stroke: "#3B3B3B",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })
                            }), (0,
                            a.jsx)("svg", {
                                className: "".concat(g().dropdownArrow, " ").concat(S ? g().rotated : ""),
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: (0,
                                a.jsx)("path", {
                                    d: "M5 7.5L10 12.5L15 7.5",
                                    stroke: "#939393",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })
                            })]
                        }), S && (0,
                        a.jsx)("div", {
                            className: g().studentDropdownList,
                            children: s ? (0,
                            a.jsx)("div", {
                                className: g().loadingText,
                                children: "Loading..."
                            }) : j.length > 0 ? j.map( (e, t) => (0,
                            a.jsxs)("div", {
                                className: "".concat(g().studentOption, " ").concat(n === e.value || String(n) === String(e.value) ? g().selected : ""),
                                onClick: () => {
                                    o(e.value),
                                    k(!1),
                                    b("")
                                }
                                ,
                                style: {
                                    borderTop: t > 0 ? "solid 1px #EBEBEB" : "none",
                                    color: "#3B3B3B",
                                    fontSize: "14px",
                                    fontWeight: "400",
                                    lineHeight: "150%",
                                    padding: "12px 0",
                                    overflow: "hidden",
                                    marginInline: "0.75rem 13px"
                                },
                                children: [e.label, " ", e.count && "(".concat(e.count, ")")]
                            }, e.value)) : 0 === l.length ? (0,
                            a.jsx)("div", {
                                className: g().noStudentsText,
                                children: "No options available"
                            }) : (0,
                            a.jsx)("div", {
                                className: g().noStudentsText,
                                children: "No options found"
                            })
                        }), v && (0,
                        a.jsx)("div", {
                            className: g().errorText,
                            children: v
                        })]
                    })
                })]
            })
        }
          , em = e => {
            let {label: t, placeholder: r="Select", searchPlaceholder: l="Search...", options: n=[], selectedValue: o, selectedId: s, onSelect: d, onSearch: c, isStaff: u=!1, error: h="", showClearIcon: m=!1, onClear: p, disabled: _=!1, enableInfiniteScroll: v=!1, hasMore: x=!1, isLoading: f=!1} = e
              , [S,k] = (0,
            i.useState)("")
              , [C,y] = (0,
            i.useState)(!1)
              , [b,j] = (0,
            i.useState)(1)
              , w = (0,
            i.useRef)(null)
              , N = (0,
            i.useRef)(null)
              , M = (0,
            i.useRef)(null)
              , I = (0,
            i.useRef)(c);
            return I.current = c,
            (0,
            i.useEffect)( () => {
                let e = e => {
                    w.current && !w.current.contains(e.target) && (y(!1),
                    k(""),
                    j(1))
                }
                ;
                return document.addEventListener("mousedown", e),
                () => {
                    document.removeEventListener("mousedown", e)
                }
            }
            , []),
            (0,
            i.useEffect)( () => {
                if (S.length < 2 || _)
                    return;
                let e = setTimeout( () => {
                    j(1),
                    I.current && I.current(S, 1)
                }
                , 300);
                return () => clearTimeout(e)
            }
            , [S, _]),
            (0,
            i.useEffect)( () => {
                C && N.current && setTimeout( () => {
                    var e;
                    null == (e = N.current) || e.focus()
                }
                , 100)
            }
            , [C]),
            (0,
            i.useEffect)( () => {
                if (!v || !I.current || !C)
                    return;
                let e = M.current;
                if (!e)
                    return;
                let t = () => {
                    let {scrollTop: t, scrollHeight: r, clientHeight: l} = e;
                    if (t + l >= .8 * r && x && !f) {
                        var a;
                        let e = b + 1;
                        j(e),
                        null == (a = I.current) || a.call(I, S, e)
                    }
                }
                ;
                return e.addEventListener("scroll", t),
                () => e.removeEventListener("scroll", t)
            }
            , [v, C, x, f, b, S]),
            (0,
            a.jsxs)("div", {
                className: g().inputGroup,
                ref: w,
                children: [t && (0,
                a.jsx)("label", {
                    className: g().inputLabel,
                    children: t
                }), (0,
                a.jsxs)("div", {
                    className: g().studentSearchDropdownContainer,
                    children: [(0,
                    a.jsxs)("div", {
                        className: "".concat(g().studentSearchDropdownTrigger, " ").concat(C ? g().open : "", " ").concat(_ ? g().disabled : ""),
                        onClick: () => {
                            if (_)
                                return;
                            let e = !C;
                            y(e),
                            e && I.current && (j(1),
                            v ? I.current("", 1) : I.current(""))
                        }
                        ,
                        children: [(0,
                        a.jsx)("span", {
                            className: o ? g().selectedText : g().placeholderText,
                            children: o || r
                        }), !_ && m && o && (0,
                        a.jsx)("button", {
                            type: "button",
                            className: g().clearIconBtn,
                            onClick: e => {
                                !_ && (e.stopPropagation(),
                                k(""),
                                j(1),
                                p && p())
                            }
                            ,
                            "aria-label": "Clear selection",
                            children: (0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "14",
                                height: "14",
                                viewBox: "0 0 14 14",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M10.5 3.5L3.5 10.5",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M3.5 3.5L10.5 10.5",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        }), (0,
                        a.jsx)("svg", {
                            className: "".concat(g().dropdownArrow, " ").concat(C ? g().rotated : ""),
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            children: (0,
                            a.jsx)("path", {
                                d: "M5 7.5L10 12.5L15 7.5",
                                stroke: "#939393",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    }), C && (0,
                    a.jsxs)("div", {
                        className: g().studentSearchDropdownPanel,
                        children: [(0,
                        a.jsxs)("div", {
                            className: g().dropdownSearchWrapper,
                            children: [(0,
                            a.jsxs)("svg", {
                                className: g().searchIcon,
                                width: "16",
                                height: "16",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z",
                                    stroke: "#9CA3AF",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M14 14L11.1 11.1",
                                    stroke: "#9CA3AF",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), (0,
                            a.jsx)("input", {
                                ref: N,
                                type: "text",
                                className: g().dropdownSearchInput,
                                placeholder: l,
                                value: S,
                                onChange: e => {
                                    k(e.target.value)
                                }
                                ,
                                onClick: e => e.stopPropagation(),
                                disabled: _,
                                autoComplete: "off"
                            }), S && (0,
                            a.jsx)("button", {
                                type: "button",
                                className: g().searchClearBtn,
                                onClick: e => {
                                    e.stopPropagation(),
                                    k(""),
                                    j(1),
                                    I.current && (v ? I.current("", 1) : I.current(""))
                                }
                                ,
                                "aria-label": "Clear search",
                                children: (0,
                                a.jsxs)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 14 14",
                                    fill: "none",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M10.5 3.5L3.5 10.5",
                                        stroke: "#9CA3AF",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M3.5 3.5L10.5 10.5",
                                        stroke: "#9CA3AF",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })
                            })]
                        }), (0,
                        a.jsx)("div", {
                            className: g().dropdownOptionsList,
                            ref: M,
                            children: n.length > 0 ? (0,
                            a.jsxs)(a.Fragment, {
                                children: [n.map( (e, t) => {
                                    let r = u ? (0,
                                    a.jsxs)("div", {
                                        className: g().partnerOptionContent,
                                        children: [(0,
                                        a.jsx)("strong", {
                                            children: (e.PartnerCompany || "").trim()
                                        }), (0,
                                        a.jsxs)("span", {
                                            className: g().partnerDetails,
                                            children: ["Code: ", (e.PartnerCode || "").trim(), ", ", (e.PartnerName || "").trim()]
                                        }), (0,
                                        a.jsx)("span", {
                                            className: g().partnerDetails,
                                            children: (e.PartnerEmail || "").trim()
                                        }), (0,
                                        a.jsxs)("span", {
                                            className: g().partnerDetails,
                                            children: [(e.PartnerCity || "").trim(), ", ", (e.PartnerState || "").trim(), ", ", (e.PartnerCountry || "").trim()]
                                        })]
                                    }) : (0,
                                    a.jsxs)("div", {
                                        className: g().studentOptionContent,
                                        children: [(0,
                                        a.jsx)("span", {
                                            className: g().studentName,
                                            children: e.name
                                        }), (0,
                                        a.jsx)("span", {
                                            className: g().studentEmail,
                                            children: e.email
                                        })]
                                    })
                                      , l = u ? e.PartnerId : e.id;
                                    return (0,
                                    a.jsx)("div", {
                                        className: "".concat(g().dropdownOption, " ").concat(s === l ? g().selected : ""),
                                        onClick: () => {
                                            !_ && (d(e),
                                            y(!1),
                                            k(""),
                                            j(1))
                                        }
                                        ,
                                        children: r
                                    }, "".concat(l, "-").concat(t))
                                }
                                ), v && f && (0,
                                a.jsx)("div", {
                                    style: {
                                        padding: "12px",
                                        textAlign: "center",
                                        color: "#939393",
                                        fontSize: "14px"
                                    },
                                    children: "Loading more..."
                                })]
                            }) : S.length >= 2 ? (0,
                            a.jsx)("div", {
                                className: g().dropdownNoResults,
                                children: "No results found"
                            }) : (0,
                            a.jsx)("div", {
                                className: g().dropdownHint,
                                children: "Type at least 2 characters to search"
                            })
                        })]
                    })]
                }), h && (0,
                a.jsx)("div", {
                    className: g().error,
                    children: h
                })]
            })
        }
          , ep = {
            CountryOfResidence: null,
            StateOfResidence: null,
            HighestQualificationId: null,
            IsEducationCountryDifferent: !1,
            CountryOfEducation: null,
            GradingPattern12th: null,
            Score12th: "",
            IsSecondaryCountryDifferent: !1,
            CountryOfSecondaryEducation: null,
            SSEGrade: null,
            GradingPatternUg: null,
            ScoreUg: "",
            Backlogs: "",
            WorkExperience: "",
            EnglishProficiencyExams: null,
            OtherExams: null,
            OtherExamScore: null,
            ListeningScore: null,
            SpeakingScore: null,
            WritingScore: null,
            ReadingScore: null,
            OverallScore: null,
            MOIChecked: !1,
            EnglishMarks12Checked: !1,
            EnglishMarks12: null
        }
          , e_ = (0,
        i.forwardRef)( (e, t) => {
            var r, l, n, o, s, d, c, u, h, m, p, _, v, f, S, C, b, E, P, T, A, D, O, W, H, q, U, Q, Y, Z, z, K, $, el, ea, en, eo, ei, es, ec, e_, ev, eg, ex, ef, eS, ek, eC, ey, eb, ej, ew, eN, eM, eI, eF, eL, eB, eE, eP, eT, eR, eA, eD, eO, eW, eH, eV, eG, eq, eU, eQ, eY, eZ, ez, eK, eX, eJ, e$, e0, e1, e2, e3, e6, e5, e8, e4, e7, e9, te, tt, tr, tl, ta, tn, to, ti, ts, td, tc, tu, th, tm, tp, t_, tv, tg, tx, tf, tS, tk, tC, ty, tb, tj, tw, tN;
            let {token: tM, user: tI, partnerId: tF, isLoadingFilters: tL, onApply: tB, onReset: tE, className: tP="", containerClassName: tT="", showButtons: tR=!0, roleInfo: tA} = e
              , {searchConfig: tD, baseFilterData: tO, filterConfig: tW, setFilterConfig: tH, advancedFilterData: tV, eligibilityTab: tG, eligibilityData: tq, isResettingEligibilityData: tU, setIsResettingEligibilityData: tQ, setEligibilityData: tY, setEligibilityTab: tZ, setModelMessage: tz, setShowApplyConfirmationModal: tK, setPartnerRelevantData: tX, setFeaturedUniversities: tJ, enquiryData: t$, setShowSelectedPrograms: t0, setSelectedPrograms: t1, setSelectedProgramDetails: t2} = (0,
            x.$)()
              , t3 = (0,
            w.useSearchParams)()
              , {sid: t6, isNew: t5, eid: t8} = (0,
            i.useMemo)( () => {
                let e = null == t3 ? void 0 : t3.get("sid");
                return {
                    sid: e,
                    isNew: (null == t3 ? void 0 : t3.get("isnew")) || !1,
                    eid: null == t3 ? void 0 : t3.get("eid")
                }
            }
            , [t3])
              , [t4,t7] = (0,
            i.useState)(!1)
              , [t9,re] = (0,
            i.useState)([])
              , [rt,rr] = (0,
            i.useState)({})
              , [rl,ra] = (0,
            i.useState)(!1)
              , rn = (0,
            i.useRef)(!1)
              , ro = (0,
            i.useRef)(null)
              , [ri,rs] = (0,
            i.useState)(null == tD ? void 0 : tD["refine-student-eligibility-filters"])
              , [rd,rc] = (0,
            i.useState)([])
              , [ru,rh] = (0,
            i.useState)(new Set)
              , [rm,rp] = (0,
            i.useState)(null)
              , [r_,rv] = (0,
            i.useState)([])
              , [rg,rx] = (0,
            i.useState)({})
              , [rf,rS] = (0,
            i.useState)(!1)
              , [rk,rC] = (0,
            i.useState)(!0)
              , [ry,rb] = (0,
            i.useState)(!0)
              , [rj,rw] = (0,
            i.useState)(ep);
            (0,
            i.useEffect)( () => {
                tq && Object.keys(tq).length > 0 && (rw(tq),
                rA.setValues(tq),
                rA.values.CountryOfResidence !== tq.CountryOfResidence && rq(tq.CountryOfResidence, !0),
                tq.selectedStudent && Object.keys(tq.selectedStudent).length > 0 && rr(tq.selectedStudent),
                tq.selectedPartner && Object.keys(tq.selectedPartner).length > 0 && rx(tq.selectedPartner))
            }
            , [tq]),
            (0,
            i.useEffect)( () => {
                if (rM && t8 && Object.keys(t$).length > 0) {
                    var e, t, r, l, a, n, o, i, s, d, c, u, h, m, p;
                    rx({
                        PartnerId: (null == t$ ? void 0 : t$.PartnerId) ? null == t$ ? void 0 : t$.PartnerId : "",
                        PartnerCompany: (null == t$ ? void 0 : t$.PartnerCompanyName) ? null == t$ ? void 0 : t$.PartnerCompanyName : "",
                        PartnerName: (null == t$ ? void 0 : t$.PartnerName) ? null == t$ ? void 0 : t$.PartnerName : "",
                        PartnerEmail: (null == t$ ? void 0 : t$.PartnerEmail) ? null == t$ ? void 0 : t$.PartnerEmail : ""
                    }),
                    rr({
                        id: null == t$ ? void 0 : t$.StudentId,
                        name: "".concat(null == t$ ? void 0 : t$.FirstName).concat((null == t$ ? void 0 : t$.MiddleName) ? " " + (null == t$ ? void 0 : t$.MiddleName) : "", " ").concat(null == t$ ? void 0 : t$.LastName).trim()
                    });
                    let _ = {
                        CountryOfResidence: (null == t$ ? void 0 : t$.CountryId) ? null == t$ ? void 0 : t$.StudyCountryId : "",
                        CountryOfEducation: (null == t$ ? void 0 : t$.StudyCountryId) ? null == t$ ? void 0 : t$.StudyCountryId : "",
                        HighestQualificationId: (null == t$ ? void 0 : t$.HighestStudyLevelId) ? M.EO[null == t$ ? void 0 : t$.HighestStudyLevelId] : ""
                    };
                    (null == _ ? void 0 : _.CountryOfResidence) && rH("".concat(null == ri || null == (e = ri["state-of-residence"]) ? void 0 : e["filter-key"], ",").concat(null == ri || null == (t = ri["highest-qualification-studied"]) ? void 0 : t["filter-key"]), null == _ ? void 0 : _.CountryOfResidence);
                    let v = {}
                      , g = {}
                      , x = {};
                    if (null == t$ ? void 0 : t$.TestInformations) {
                        v = (0,
                        I.i0)(null == t$ ? void 0 : t$.TestInformations),
                        g = (0,
                        I.BF)(null == v ? void 0 : v["english-proficiency-exams"], "student-english-proficiency-exam"),
                        x = (0,
                        I.BF)(null == v ? void 0 : v["other-exams"], "student-other-exam");
                        let e = null == v || null == (r = v["english-proficiency-exams"]) ? void 0 : r[0]
                          , t = null == v || null == (l = v["other-exams"]) ? void 0 : l[0]
                          , f = (null == rd ? void 0 : rd.includes(null == _ ? void 0 : _.CountryOfResidence)) ? "dont-have" : null == e ? void 0 : e[null == ri || null == (a = ri["english-proficiency-exam"]) ? void 0 : a["filter-key"]];
                        _.EnglishProficiencyExams = f,
                        _.ListeningScore = (null == e ? void 0 : e[null == ri || null == (n = ri["listening-score"]) ? void 0 : n["filter-key"]]) || "",
                        _.ReadingScore = (null == e ? void 0 : e[null == ri || null == (o = ri["reading-score"]) ? void 0 : o["filter-key"]]) || "",
                        _.WritingScore = (null == e ? void 0 : e[null == ri || null == (i = ri["writing-score"]) ? void 0 : i["filter-key"]]) || "",
                        _.SpeakingScore = (null == e ? void 0 : e[null == ri || null == (s = ri["speaking-score"]) ? void 0 : s["filter-key"]]) || "",
                        _.OverallScore = (null == e ? void 0 : e[null == ri || null == (d = ri["overall-score"]) ? void 0 : d["filter-key"]]) || "",
                        _.OtherExams = (null == t ? void 0 : t[null == ri || null == (c = ri["other-exam"]) ? void 0 : c["filter-key"]]) || "",
                        _.OtherExamScore = (null == t ? void 0 : t[null == ri || null == (u = ri["other-exam-score"]) ? void 0 : u["filter-key"]]) || "",
                        _.MOIChecked = !rX() && ((null == e ? void 0 : e[null == ri || null == (h = ri["medium-of-instruction"]) ? void 0 : h["filter-key"]]) || !1),
                        _.EnglishMarks12Checked = !rX() && !!(null == e ? void 0 : e[null == ri || null == (m = ri["12th-english-marks"]) ? void 0 : m["filter-key"]]),
                        _.EnglishMarks12 = rX() ? "" : (null == e ? void 0 : e[null == ri || null == (p = ri["12th-english-marks"]) ? void 0 : p["filter-key"]]) || ""
                    }
                    (null == t$ ? void 0 : t$.AcademicsInformations) && JSON.parse(null == t$ ? void 0 : t$.AcademicsInformations).forEach(e => {
                        switch (M.EO[e.ApplyNowStudyLevelId]) {
                        case M.WZ.GRADE_12_OR_EQUIVALENT:
                            _.GradingPattern12th = null == e ? void 0 : e.GradingPattern,
                            _.Score12th = null == e ? void 0 : e.Score;
                            break;
                        case M.WZ.UNDERGRADUATE:
                            _.GradingPatternUg = null == e ? void 0 : e.GradingPattern,
                            _.ScoreUg = null == e ? void 0 : e.Score,
                            _.Backlogs = (null == e ? void 0 : e.Backlog) || ep.Backlogs;
                            break;
                        case M.WZ.POSTGRADUATE:
                            _.GradingPatternPg = null == e ? void 0 : e.GradingPattern,
                            _.ScorePg = null == e ? void 0 : e.Score;
                            break;
                        case M.WZ.SSE:
                            _.SSEGrade = null == e ? void 0 : e.Score
                        }
                    }
                    );
                    let f = {
                        id: null == t$ ? void 0 : t$.StudentId,
                        name: "".concat(null == t$ ? void 0 : t$.FirstName).concat((null == t$ ? void 0 : t$.MiddleName) ? " " + (null == t$ ? void 0 : t$.MiddleName) : "", " ").concat(null == t$ ? void 0 : t$.LastName).trim(),
                        "student-country": (null == _ ? void 0 : _.CountryOfResidence) || null,
                        "student-highest-qualification": (null == _ ? void 0 : _.HighestQualificationId) || ep.HighestQualificationId,
                        "student-education-country": (null == _ ? void 0 : _.CountryOfEducation) || ep.CountryOfEducation,
                        "student-sse-grade": (null == _ ? void 0 : _.SSEGrade) || ep.SSEGrade,
                        "student-12-grading-system": (null == _ ? void 0 : _.GradingPattern12th) || ep.GradingPattern12th,
                        "student-12-score": (null == _ ? void 0 : _.Score12th) || ep.Score12th,
                        "student-secondary-education-country": (null == _ ? void 0 : _.CountryOfSecondaryEducation) || ep.CountryOfSecondaryEducation,
                        "student-ug-grading-system": (null == _ ? void 0 : _.GradingPatternUg) || ep.GradingPatternUg,
                        "student-ug-score": (null == _ ? void 0 : _.ScoreUg) || ep.ScoreUg,
                        "student-backlogs": (null == _ ? void 0 : _.Backlogs) || ep.Backlogs,
                        "student-work-experience-years": (null == _ ? void 0 : _.WorkExperience) || ep.WorkExperience,
                        ...v,
                        ...g,
                        ...x
                    };
                    rp(e => ({
                        ...e,
                        ...f
                    })),
                    rA.setValues(e => ({
                        ...e,
                        ..._
                    }));
                    let S = setTimeout( () => {
                        rA.handleSubmit(),
                        clearTimeout(S)
                    }
                    , 200)
                }
            }
            , [t8, t$]);
            let rN = (0,
            i.useMemo)( () => (0,
            B.F6)(tI), [tI])
              , rM = (0,
            i.useMemo)( () => (0,
            B.Xl)(tA), [tA])
              , rI = {
                Authorization: "Bearer ".concat(tM),
                "x-userid": rM && (null == rg ? void 0 : rg.PartnerId) ? null == rg ? void 0 : rg.PartnerId : rN
            }
              , rF = async () => {
                try {
                    let {eligibilityFilters: e} = (0,
                    I.Uo)(tD);
                    rs(e)
                } catch (e) {
                    console.error(e)
                }
            }
              , rL = () => {
                var e;
                return new Set((null == tD || null == (e = tD["english-proficiency-exam-waiver-countries"]) ? void 0 : e.map(e => null == e ? void 0 : e.id)) || [])
            }
              , rB = () => {
                var e, t, r, l, a, n, o, i;
                return (null == rA || null == (e = rA.values) ? void 0 : e.IsSecondaryCountryDifferent) && (null == rA || null == (t = rA.values) ? void 0 : t.CountryOfSecondaryEducation) ? null != rd && !!rd.includes(null == rA || null == (o = rA.values) ? void 0 : o.CountryOfSecondaryEducation) : (null == rA || null == (r = rA.values) ? void 0 : r.IsEducationCountryDifferent) && (null == rA || null == (l = rA.values) ? void 0 : l.CountryOfEducation) ? null != rd && !!rd.includes(null == rA || null == (i = rA.values) ? void 0 : i.CountryOfEducation) : !!((null == rA || null == (a = rA.values) ? void 0 : a.CountryOfResidence) && (null == rd ? void 0 : rd.includes(null == rA || null == (n = rA.values) ? void 0 : n.CountryOfResidence)))
            }
              , rE = () => {
                var e, t, r;
                return !(null == rA || null == (e = rA.values) ? void 0 : e.HighestQualificationId) || (null == rA || null == (t = rA.values) ? void 0 : t.HighestQualificationId) !== tD["student-highest-qualifications"].SSE && (null == rA || null == (r = rA.values) ? void 0 : r.HighestQualificationId) !== tD["student-highest-qualifications"].GRADE_12_OR_EQUIVALENT
            }
              , rP = F.Ik().shape({
                CountryOfResidence: F.ai().typeError("Please select Student's Nationality").required("Please select Student's Nationality").positive(),
                StateOfResidence: F.ai().typeError("Please select Student's State").required("Please select Student's State").positive(),
                IsEducationCountryDifferent: F.zM(),
                CountryOfEducation: F.ai().nullable().test("country-of-education-required", "Please select Country of Education", function(e) {
                    let {IsEducationCountryDifferent: t} = this.parent;
                    return !t || !!e
                }),
                HighestQualificationId: F.ai().typeError("Please select Highest Qualification Studied").required("Please select Highest Qualification Studied").positive("Please select Highest Qualification Studied"),
                GradingPattern12th: F.ai().nullable().test("grading-pattern-12th", "Please select Grading System", function(e) {
                    return !!rB() || !!e
                }),
                Score12th: F.ai().nullable().test("score-12th", "Score (12th) is required", function(e) {
                    return !!rB() || null != e
                }).min(0, "Score must be at least 0").test("score-12th-max", function(e) {
                    let {GradingPattern12th: t} = this.parent
                      , r = Number(t);
                    return !(r > 0 && null != e && Number(e) > r) || this.createError({
                        message: "Please enter the Score between 0 - ".concat(r)
                    })
                }),
                SSEGrade: F.ai().nullable().test("sse-grade", "Please select Grades", function(e) {
                    return !rB() || null != e
                }).min(0, "Grade must be at least 0"),
                IsSecondaryCountryDifferent: F.zM(),
                CountryOfSecondaryEducation: F.ai().nullable().test("country-of-secondary-education-required", "Please select Country of Secondary Education", function(e) {
                    let {IsSecondaryCountryDifferent: t} = this.parent;
                    return !t || !!e
                }),
                GradingPatternUg: F.ai().nullable().test("grading-pattern-ug", "Please select Grading System", function(e) {
                    return !rE() || !!e
                }),
                ScoreUg: F.ai().nullable().test("score-ug", "Score (UG) is required", function(e) {
                    return !rE() || null != e
                }).min(0, "Score must be at least 0").test("score-ug-max", function(e) {
                    let {GradingPatternUg: t} = this.parent
                      , r = Number(t);
                    return !(r > 0 && null != e && Number(e) > r) || this.createError({
                        message: "Please enter the Score between 0 - ".concat(r)
                    })
                }),
                Backlogs: F.ai().nullable().integer("Backlogs must be a whole number").min(0, "Backlogs must be at least 0").max(50, "Please enter the Backlogs between 0 - 50"),
                WorkExperience: F.ai().nullable().min(0).max(20, "Please enter the Work Experience between 0 - 20"),
                EnglishProficiencyExams: F.Yj().typeError("Please select English Proficiency Exam").required("Please select English Proficiency Exam"),
                OtherExams: F.Yj().nullable(),
                OtherExamScore: F.ai().nullable().test("other-exam-score", function(e) {
                    var t;
                    let {OtherExams: r} = this.parent;
                    if (!r)
                        return !0;
                    if (null == e)
                        return this.createError({
                            message: "Overall Score is required"
                        });
                    if (0 > Number(e))
                        return this.createError({
                            message: "Score must be at least 0"
                        });
                    let l = null == (t = M.zo[r]) ? void 0 : t.max;
                    return !(l && Number(e) > l) || this.createError({
                        message: "Please enter the Score between 0 - ".concat(l)
                    })
                }),
                ListeningScore: F.ai().nullable().test("listening-score", function(e) {
                    let {EnglishProficiencyExams: t, MOIChecked: r, EnglishMarks12Checked: l} = this.parent;
                    if (M.Ec.has(t) && !r && !l && "det" !== t) {
                        let r = (M.zo[t] || {}).sectionMax;
                        if (null == e)
                            return this.createError({
                                message: "Listening score is required"
                            });
                        if (r && Number(e) > r)
                            return this.createError({
                                message: "Listening score should be less than or equal to ".concat(r)
                            })
                    }
                    return !0
                }),
                SpeakingScore: F.ai().nullable().test("speaking-score", function(e) {
                    let {EnglishProficiencyExams: t, MOIChecked: r, EnglishMarks12Checked: l} = this.parent;
                    if (M.Ec.has(t) && !r && !l && "det" !== t) {
                        let r = (M.zo[t] || {}).sectionMax;
                        if (null == e)
                            return this.createError({
                                message: "Speaking score is required"
                            });
                        if (r && Number(e) > r)
                            return this.createError({
                                message: "Speaking score should be less than or equal to ".concat(r)
                            })
                    }
                    return !0
                }),
                WritingScore: F.ai().nullable().test("writing-score", function(e) {
                    let {EnglishProficiencyExams: t, MOIChecked: r, EnglishMarks12Checked: l} = this.parent;
                    if (M.Ec.has(t) && !r && !l && "det" !== t) {
                        let r = (M.zo[t] || {}).sectionMax;
                        if (null == e)
                            return this.createError({
                                message: "Writing score is required"
                            });
                        if (r && Number(e) > r)
                            return this.createError({
                                message: "Writing score should be less than or equal to ".concat(r)
                            })
                    }
                    return !0
                }),
                ReadingScore: F.ai().nullable().test("reading-score", function(e) {
                    let {EnglishProficiencyExams: t, MOIChecked: r, EnglishMarks12Checked: l} = this.parent;
                    if (M.Ec.has(t) && !r && !l && "det" !== t) {
                        let r = (M.zo[t] || {}).sectionMax;
                        if (null == e)
                            return this.createError({
                                message: "Reading score is required"
                            });
                        if (r && Number(e) > r)
                            return this.createError({
                                message: "Reading score should be less than or equal to ".concat(r)
                            })
                    }
                    return !0
                }),
                OverallScore: F.ai().nullable().test("overall-score", function(e) {
                    let {EnglishProficiencyExams: t, MOIChecked: r, EnglishMarks12Checked: l} = this.parent;
                    if (M.Ec.has(t) && !r && !l) {
                        let r = (M.zo[t] || {}).max;
                        if (null == e)
                            return this.createError({
                                message: "Overall score is required"
                            });
                        if (r && Number(e) > r)
                            return this.createError({
                                message: "Overall score should be less than or equal to ".concat(r)
                            })
                    }
                    return !0
                }),
                MOIChecked: F.zM().test("is-required-if-waiver", "Please fill the above required field(s)", function(e) {
                    let {EnglishProficiencyExams: t, EnglishMarks12Checked: r} = this.parent;
                    return "english-proficiency-exam-waiver" !== t || !!r || !!e
                }),
                EnglishMarks12Checked: F.zM(),
                EnglishMarks12: F.ai().nullable().test("english-marks-12-required", "12th English Marks is required", function(e) {
                    let {EnglishMarks12Checked: t} = this.parent;
                    return !t || null != e
                }).min(0, "Marks must be at least 0").max(100, "Please enter the Marks between 0 - 100")
            })
              , rT = (0,
            i.useCallback)(e => {
                let t = M.rl.find(t => e[t]);
                if (t) {
                    let e = document.getElementById(t);
                    e instanceof HTMLElement && (e.closest('[class*="inputGroup"]') || e).scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    })
                }
            }
            , [])
              , rR = async () => {
                var e, t;
                let r = await rA.validateForm(rA.values);
                if (Object.keys(r).length > 0) {
                    let e = {};
                    Object.keys(r).forEach(t => {
                        e[t] = !0
                    }
                    ),
                    rA.setTouched(e),
                    rT(r);
                    return
                }
                let l = null == (e = rA.values) ? void 0 : e.CountryOfResidence
                  , a = null == (t = rA.values) ? void 0 : t.StateOfResidence
                  , n = tO["student-nationality-id"]
                  , o = tO["student-state-id"]
                  , i = !!l && !!n && l.toString() !== (null == n ? void 0 : n.toString())
                  , s = !!a && !!o && a.toString() !== (null == o ? void 0 : o.toString());
                if (rM && (null == rg ? void 0 : rg.PartnerId) && (tX(await et(rI, null == rg ? void 0 : rg.PartnerId)),
                tJ(await V(rI))),
                !rM && (i || s)) {
                    tz(rz(i, s)),
                    tK(!0);
                    return
                }
                j()(tB) && tB(),
                tY(rK()),
                tZ(M.Zf.ELIGIBLE),
                (0,
                N.NT)({
                    isStaffUser: rM
                }),
                tG || (t0(!1),
                t1([]),
                t2([]))
            }
              , rA = (0,
            k.Wx)({
                initialValues: rj,
                validationSchema: rP,
                onSubmit: rR,
                enableReinitialize: !0
            })
              , rD = async function() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
                  , r = rM && (null == rg ? void 0 : rg.PartnerId) ? null == rg ? void 0 : rg.PartnerId : tF;
                if (r)
                    try {
                        ro.current && (ro.current.cancel("Cancelled due to a new request"),
                        ro.current = null);
                        let a = y().CancelToken.source();
                        ro.current = a,
                        ra(!0);
                        let n = await R(rI, r, t, 20, e, a.token);
                        if (n && n.data) {
                            var l;
                            re(e => 1 === t ? null == n ? void 0 : n.data : [...e, ...n.data]),
                            rC((null == n || null == (l = n.data) ? void 0 : l.length) === 20)
                        }
                    } catch (e) {
                        if (y().isCancel && y().isCancel(e))
                            return;
                        1 === t && re([]),
                        rC(!1)
                    } finally {
                        ra(!1),
                        ro.current && (ro.current = null)
                    }
            }
              , rO = e => {
                var t, r, l, a, n, o, i, s, d, c, u, h, m, p, _, v, g, x, f, S, k, C, y, b, j, w, N, M, I, F, L, B, E, P, T, R, A;
                let D = (null == e ? void 0 : e[null == ri || null == (t = ri["country-of-residence"]) ? void 0 : t["filter-key"]]) || ""
                  , O = (null == e ? void 0 : e[null == ri || null == (r = ri["country-of-education"]) ? void 0 : r["filter-key"]]) || ""
                  , W = (null == e ? void 0 : e[null == ri || null == (l = ri["country-of-secondary-education"]) ? void 0 : l["filter-key"]]) || ""
                  , H = !1;
                W && O ? H = O !== W : W && D && !O && (H = D !== W);
                let V = null == e || null == (a = e["english-proficiency-exams"]) ? void 0 : a[0]
                  , G = null == e || null == (n = e["other-exams"]) ? void 0 : n[0]
                  , q = (null == rd ? void 0 : rd.includes(D)) || (null == rd ? void 0 : rd.includes(O)) ? "dont-have" : (null == V ? void 0 : V[null == ri || null == (o = ri["english-proficiency-exam"]) ? void 0 : o["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (i = ri["english-proficiency-exam"]) ? void 0 : i["filter-key"]]) || ""
                  , U = O && D && O !== D;
                return {
                    CountryOfResidence: D,
                    StateOfResidence: (null == e ? void 0 : e[null == ri || null == (s = ri["state-of-residence"]) ? void 0 : s["filter-key"]]) || "",
                    HighestQualificationId: (null == e ? void 0 : e[null == ri || null == (d = ri["highest-qualification-studied"]) ? void 0 : d["filter-key"]]) || "",
                    IsEducationCountryDifferent: U,
                    CountryOfEducation: O,
                    GradingPattern12th: (null == e ? void 0 : e[null == ri || null == (c = ri["grading-system-12th"]) ? void 0 : c["filter-key"]]) || "",
                    Score12th: (null == e ? void 0 : e[null == ri || null == (u = ri["score-12th"]) ? void 0 : u["filter-key"]]) || "",
                    IsSecondaryCountryDifferent: H,
                    CountryOfSecondaryEducation: (null == e ? void 0 : e[null == ri || null == (h = ri["country-of-secondary-education"]) ? void 0 : h["filter-key"]]) || "",
                    SSEGrade: (null == e ? void 0 : e[null == ri || null == (m = ri["sse-grade"]) ? void 0 : m["filter-key"]]) || "",
                    GradingPatternUg: (null == e ? void 0 : e[null == ri || null == (p = ri["grading-system-ug"]) ? void 0 : p["filter-key"]]) || "",
                    ScoreUg: (null == e ? void 0 : e[null == ri || null == (_ = ri["score-ug"]) ? void 0 : _["filter-key"]]) || "",
                    Backlogs: (null == e ? void 0 : e[null == ri || null == (v = ri.backlogs) ? void 0 : v["filter-key"]]) || "",
                    WorkExperience: (null == e ? void 0 : e[null == ri || null == (g = ri["work-experience-years"]) ? void 0 : g["filter-key"]]) || "",
                    EnglishProficiencyExams: q,
                    ListeningScore: (null == V ? void 0 : V[null == ri || null == (x = ri["listening-score"]) ? void 0 : x["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (f = ri["listening-score"]) ? void 0 : f["filter-key"]]) || "",
                    SpeakingScore: (null == V ? void 0 : V[null == ri || null == (S = ri["speaking-score"]) ? void 0 : S["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (k = ri["speaking-score"]) ? void 0 : k["filter-key"]]) || "",
                    WritingScore: (null == V ? void 0 : V[null == ri || null == (C = ri["writing-score"]) ? void 0 : C["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (y = ri["writing-score"]) ? void 0 : y["filter-key"]]) || "",
                    ReadingScore: (null == V ? void 0 : V[null == ri || null == (b = ri["reading-score"]) ? void 0 : b["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (j = ri["reading-score"]) ? void 0 : j["filter-key"]]) || "",
                    OverallScore: (null == V ? void 0 : V[null == ri || null == (w = ri["overall-score"]) ? void 0 : w["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (N = ri["overall-score"]) ? void 0 : N["filter-key"]]) || "",
                    MOIChecked: !rX() && ((null == V ? void 0 : V[null == ri || null == (M = ri["medium-of-instruction"]) ? void 0 : M["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (I = ri["medium-of-instruction"]) ? void 0 : I["filter-key"]]) || !1),
                    EnglishMarks12Checked: !rX() && (!!(null == V ? void 0 : V[null == ri || null == (F = ri["12th-english-marks"]) ? void 0 : F["filter-key"]]) || !!(null == e ? void 0 : e[null == ri || null == (L = ri["12th-english-marks"]) ? void 0 : L["filter-key"]])),
                    EnglishMarks12: rX() ? "" : (null == V ? void 0 : V[null == ri || null == (B = ri["12th-english-marks"]) ? void 0 : B["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (E = ri["12th-english-marks"]) ? void 0 : E["filter-key"]]) || "",
                    OtherExams: (null == G ? void 0 : G[null == ri || null == (P = ri["other-exam"]) ? void 0 : P["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (T = ri["other-exam"]) ? void 0 : T["filter-key"]]) || "",
                    OtherExamScore: (null == G ? void 0 : G[null == ri || null == (R = ri["other-exam-score"]) ? void 0 : R["filter-key"]]) || (null == e ? void 0 : e[null == ri || null == (A = ri["other-exam-score"]) ? void 0 : A["filter-key"]]) || ""
                }
            }
            ;
            (0,
            i.useEffect)( () => {
                if (rm && Object.keys(rm).length > 0) {
                    let e = rO(rm);
                    rA.setValues(e)
                }
            }
            , [null == tV ? void 0 : tV.country]);
            let rW = async (e, t) => {
                if (tF && e)
                    try {
                        let a = await X(rI, t || (rM && (null == rg ? void 0 : rg.PartnerId) ? null == rg ? void 0 : rg.PartnerId : tF), e)
                          , n = (0,
                        I.BF)(null == a ? void 0 : a["english-proficiency-exams"], "student-english-proficiency-exam")
                          , o = (0,
                        I.BF)(null == a ? void 0 : a["other-exams"], "student-other-exam")
                          , i = {
                            ...a,
                            ...n,
                            ...o
                        }
                          , s = rO(i);
                        if (rp(i),
                        null == s ? void 0 : s.CountryOfResidence) {
                            var r, l;
                            rH("".concat(null == ri || null == (r = ri["state-of-residence"]) ? void 0 : r["filter-key"], ",").concat(null == ri || null == (l = ri["highest-qualification-studied"]) ? void 0 : l["filter-key"]), null == s ? void 0 : s.CountryOfResidence, null == s ? void 0 : s.CountryOfEducation)
                        }
                        rA.setValues(s),
                        t6 && !rn.current && (rr({
                            id: null == a ? void 0 : a.id,
                            name: null == a ? void 0 : a.name,
                            email: null == a ? void 0 : a.email,
                            uuid: null == a ? void 0 : a.uuid,
                            mobile: null == a ? void 0 : a.mobile
                        }),
                        rn.current = !0,
                        setTimeout( () => {
                            rA.handleSubmit()
                        }
                        , 200))
                    } catch (e) {
                        console.error("fetchStudentDetails: Error:", e)
                    }
            }
              , rH = async function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""
                  , r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                try {
                    t7(!0);
                    let l = {
                        userId: rN,
                        "filters-applied": {
                            "base-filters": {
                                ...tO,
                                ...tV
                            }
                        }
                    }
                      , a = await J(rI, l, e, t, r);
                    tH(e => ({
                        ...e,
                        ...a
                    }))
                } catch (e) {} finally {
                    t7(!1)
                }
            };
            (0,
            i.useEffect)( () => {
                tF && tM && !rM && rD()
            }
            , [tF, tM, rM]),
            (0,
            i.useEffect)( () => {
                rF(),
                ( () => {
                    var e;
                    rc((null == tD || null == (e = tD["student-test-optional-countries"]) ? void 0 : e.map(e => null == e ? void 0 : e.id)) || []),
                    rh(rL())
                }
                )()
            }
            , [ri]),
            (0,
            i.useEffect)( () => {
                if (t6 && 0 === Object.keys(tq).length) {
                    let e = atob(t6);
                    t5 ? rW(e) : rM && rV(e)
                }
            }
            , [t6]);
            let rV = async e => {
                let t = await er(rI, e);
                rx(t),
                rW(e, null == t ? void 0 : t.PartnerId)
            }
              , rG = async function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
                if (!e || e.length < 2) {
                    rv([]),
                    rb(!1);
                    return
                }
                try {
                    rS(!0);
                    let r = await ee(rI, e, t)
                      , l = (null == r ? void 0 : r.partners) || [];
                    rv(e => 1 === t ? l : [...e, ...l]),
                    rb(20 === l.length)
                } catch (e) {
                    1 === t && rv([]),
                    console.error("Error fetching partners:", e)
                } finally {
                    rS(!1)
                }
            }
              , rq = function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                if (rA.setValues(r => {
                    let l = {
                        ...r
                    };
                    return l.CountryOfResidence = e,
                    t || (l.StateOfResidence = null),
                    l
                }
                ),
                tH(e => {
                    var t;
                    return {
                        ...e,
                        [null == ri || null == (t = ri["state-of-residence"]) ? void 0 : t["filter-key"]]: []
                    }
                }
                ),
                e) {
                    var r, l;
                    rH("".concat(null == ri || null == (r = ri["state-of-residence"]) ? void 0 : r["filter-key"], ",").concat(null == ri || null == (l = ri["highest-qualification-studied"]) ? void 0 : l["filter-key"]), e)
                }
            }
              , rU = () => {
                rw(ep),
                rA.resetForm({
                    values: ep
                }),
                rA.setTouched({}),
                rr({}),
                re([]),
                rp(null),
                tY({}),
                tZ(""),
                tH(e => {
                    var t;
                    return {
                        ...e,
                        [null == ri || null == (t = ri["state-of-residence"]) ? void 0 : t["filter-key"]]: []
                    }
                }
                )
            }
              , rQ = async () => {
                rU(),
                rx({}),
                rM && tJ(await G({
                    Authorization: "Bearer ".concat(tM)
                }))
            }
            ;
            (0,
            i.useEffect)( () => {
                tU && (rQ(),
                tQ(!1))
            }
            , [tU]);
            let rY = async () => {
                if (t0(!1),
                t1([]),
                t2([]),
                t6) {
                    let e = atob(t6);
                    t5 ? rW(e) : rM && rV(e),
                    tY({}),
                    tZ(""),
                    (0,
                    N.NT)();
                    return
                }
                rQ(),
                tE && tE(),
                (0,
                N.NT)()
            }
              , rZ = () => {
                var e;
                let t = (tW[null == ri || null == (e = ri["state-of-residence"]) ? void 0 : e["filter-key"]] || []).find(e => {
                    var t, r, l, a;
                    return (null == (t = e.value) ? void 0 : t.toString()) === (null == (r = rA.values.StateOfResidence) ? void 0 : r.toString()) || (null == (l = e.Id) ? void 0 : l.toString()) === (null == (a = rA.values.StateOfResidence) ? void 0 : a.toString())
                }
                );
                return (null == t ? void 0 : t.Name) || (null == t ? void 0 : t.label) || ""
            }
              , rz = (e, t) => {
                if (e) {
                    let e = ( () => {
                        let e = (tW["student-country"] || []).find(e => {
                            var t, r;
                            return (null == (t = e.value) ? void 0 : t.toString()) === (null == (r = rA.values.CountryOfResidence) ? void 0 : r.toString())
                        }
                        );
                        return (null == e ? void 0 : e.label) || ""
                    }
                    )()
                      , t = rZ();
                    return "Student's Nationality has been changed to ".concat(e, ", and State has been changed to ").concat(t, ".")
                }
                if (t) {
                    let e = rZ();
                    return "Student's State has been changed to ".concat(e, ".")
                }
                return ""
            }
              , rK = () => {
                let e = {
                    studentId: Number(rt.id),
                    selectedStudent: rt,
                    ...rA.values
                };
                return rM && (null == rg ? void 0 : rg.PartnerId) && (e.selectedPartner = rg),
                e
            }
            ;
            (0,
            i.useImperativeHandle)(t, () => ({
                getStudentEligibilityData: rK
            }));
            let rX = (0,
            i.useCallback)( () => {
                let e = tV.country || []
                  , t = ru;
                if ((null == ru ? void 0 : ru.size) === 0 && (t = rL()),
                !(null == e ? void 0 : e.length))
                    return !0;
                for (let r of e)
                    if (!t.has(r))
                        return !0;
                return !1
            }
            , [null == tV ? void 0 : tV.country, ru]);
            return (0,
            a.jsxs)("div", {
                className: tT || "",
                children: [(0,
                a.jsxs)("div", {
                    className: "".concat(g().filterInputs, " ").concat(tP),
                    children: [rM && (0,
                    a.jsx)(em, {
                        label: "Select Partner",
                        placeholder: "Select a partner",
                        searchPlaceholder: "Search by partner company name, email, code",
                        options: r_,
                        selectedValue: (null == rg || null == (r = rg.PartnerCompany) ? void 0 : r.trim()) || "",
                        selectedId: null == rg ? void 0 : rg.PartnerId,
                        onSearch: rG,
                        onSelect: e => {
                            Object.keys(rg).length > 0 && (null == rg ? void 0 : rg.PartnerId) !== (null == e ? void 0 : e.PartnerId) && rU(),
                            rx(e)
                        }
                        ,
                        isStaff: !0,
                        showClearIcon: !0,
                        onClear: () => {
                            rx({}),
                            rU()
                        }
                        ,
                        disabled: rM && (!!t6 || !!t8),
                        enableInfiniteScroll: !0,
                        hasMore: ry,
                        isLoading: rf
                    }), (0,
                    a.jsx)(em, {
                        label: "Select Student",
                        placeholder: "Select",
                        searchPlaceholder: "Type to search",
                        options: t9,
                        selectedValue: (null == rt || null == (l = rt.name) ? void 0 : l.trim()) || "",
                        selectedId: null == rt ? void 0 : rt.id,
                        onSearch: rD,
                        onSelect: e => {
                            rr(e),
                            rW(e.id)
                        }
                        ,
                        error: (null == rA || null == (n = rA.touched) ? void 0 : n.selectedStudent) && (null == rA || null == (o = rA.errors) ? void 0 : o.selectedStudent) ? null == rA || null == (s = rA.errors) ? void 0 : s.selectedStudent : "",
                        showClearIcon: !0,
                        onClear: rU,
                        disabled: !!t6 && (rM || !!t5) || rM && !!t8,
                        enableInfiniteScroll: !0,
                        hasMore: rk,
                        isLoading: rl
                    }), (0,
                    a.jsx)(eh, {
                        label: "Student's Nationality",
                        placeholder: "Select",
                        options: tW[null == ri || null == (d = ri["country-of-residence"]) ? void 0 : d["filter-key"]] || [],
                        selectedValue: rA.values.CountryOfResidence,
                        onSelectionChange: e => rq(e),
                        isLoading: tL,
                        required: !0,
                        id: "CountryOfResidence",
                        name: "CountryOfResidence",
                        error: (null == rA || null == (c = rA.touched) ? void 0 : c.CountryOfResidence) && (null == rA || null == (u = rA.errors) ? void 0 : u.CountryOfResidence) ? null == rA || null == (h = rA.errors) ? void 0 : h.CountryOfResidence : "",
                        showClearIcon: !0,
                        onClear: () => {
                            rq(null)
                        }
                    }), (0,
                    a.jsx)(eh, {
                        label: "Student's State",
                        placeholder: rA.values.CountryOfResidence ? "Select State" : "Select",
                        options: tW[null == ri || null == (m = ri["state-of-residence"]) ? void 0 : m["filter-key"]] || [],
                        selectedValue: rA.values.StateOfResidence,
                        onSelectionChange: e => {
                            rA.setFieldValue("StateOfResidence", e)
                        }
                        ,
                        isLoading: t4,
                        required: !0,
                        id: "StateOfResidence",
                        name: "StateOfResidence",
                        error: (null == rA || null == (p = rA.touched) ? void 0 : p.StateOfResidence) && (null == rA || null == (_ = rA.errors) ? void 0 : _.StateOfResidence) ? null == rA || null == (v = rA.errors) ? void 0 : v.StateOfResidence : "",
                        showTooltip: !0,
                        tooltipContent: "Fill Student's Nationality first to enable Student's State",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("StateOfResidence", null)
                    }), (0,
                    a.jsx)(L, {
                        id: "IsEducationCountryDifferent",
                        checked: rA.values.IsEducationCountryDifferent,
                        onChange: () => {
                            var e;
                            rA.setFieldValue("IsEducationCountryDifferent", !(null == rA || null == (e = rA.values) ? void 0 : e.IsEducationCountryDifferent))
                        }
                        ,
                        label: "Country of Education and Residence is different.",
                        containerClassName: "".concat(g().formGroup, " ").concat(g().spCheckDifferentCountry, " ").concat(g().marginBottom18),
                        dataFieldName: "IsEducationCountryDifferent"
                    }), rA.values.IsEducationCountryDifferent && (0,
                    a.jsx)(eh, {
                        label: "Country of Education",
                        placeholder: "Select",
                        options: tW["student-education-country"] || [],
                        selectedValue: rA.values.CountryOfEducation,
                        onSelectionChange: e => (e => {
                            var t, r;
                            rA.setFieldValue("CountryOfEducation", e),
                            null == rA || rA.setFieldValue("HighestQualificationId", ""),
                            rH(null == ri || null == (t = ri["highest-qualification-studied"]) ? void 0 : t["filter-key"], null == rA || null == (r = rA.values) ? void 0 : r.CountryOfResidence, e),
                            (null == rd ? void 0 : rd.includes(e)) && (null == rA || rA.setFieldValue("EnglishProficiencyExams", "dont-have"))
                        }
                        )(e),
                        isLoading: tL,
                        required: !0,
                        id: "CountryOfEducation",
                        name: "CountryOfEducation",
                        error: (null == rA || null == (f = rA.touched) ? void 0 : f.CountryOfEducation) && (null == rA || null == (S = rA.errors) ? void 0 : S.CountryOfEducation) ? null == rA || null == (C = rA.errors) ? void 0 : C.CountryOfEducation : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("CountryOfEducation", null)
                    }), (0,
                    a.jsx)(eh, {
                        label: "Highest Qualification Studied",
                        placeholder: "Select",
                        options: tW[null == ri || null == (b = ri["highest-qualification-studied"]) ? void 0 : b["filter-key"]] || [],
                        selectedValue: rA.values.HighestQualificationId,
                        onSelectionChange: e => {
                            rA.setFieldValue("HighestQualificationId", e)
                        }
                        ,
                        isLoading: tL,
                        required: !0,
                        id: "HighestQualificationId",
                        name: "HighestQualificationId",
                        error: (null == rA || null == (E = rA.touched) ? void 0 : E.HighestQualificationId) && (null == rA || null == (P = rA.errors) ? void 0 : P.HighestQualificationId) ? null == rA || null == (T = rA.errors) ? void 0 : T.HighestQualificationId : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("HighestQualificationId", null)
                    }), rE() && (0,
                    a.jsxs)("div", {
                        className: g().twoColumnRow,
                        children: [(0,
                        a.jsx)(eh, {
                            label: "Grading System (UG)",
                            placeholder: "Select",
                            options: tW[null == ri || null == (A = ri["grading-system-ug"]) ? void 0 : A["filter-key"]] || [],
                            selectedValue: rA.values.GradingPatternUg,
                            onSelectionChange: e => {
                                var t, r;
                                rA.setFieldValue("GradingPatternUg", e),
                                (null == rA || null == (t = rA.values) ? void 0 : t.ScoreUg) && Number(null == rA || null == (r = rA.values) ? void 0 : r.ScoreUg) > Number(e) && (rA.setFieldError("ScoreUg", "Please enter the Score between 0 - ".concat(e)),
                                rA.setFieldTouched("ScoreUg", !0, !1))
                            }
                            ,
                            required: !0,
                            id: "GradingPatternUg",
                            name: "GradingPatternUg",
                            showTooltip: !0,
                            tooltipContent: "If you don't have your final percentage yet please enter predicted or aggregate percentage",
                            error: (null == rA || null == (D = rA.touched) ? void 0 : D.GradingPatternUg) && (null == rA || null == (O = rA.errors) ? void 0 : O.GradingPatternUg) ? null == rA || null == (W = rA.errors) ? void 0 : W.GradingPatternUg : "",
                            showClearIcon: !0,
                            onClear: () => rA.setFieldValue("GradingPatternUg", null)
                        }), (0,
                        a.jsx)(ed, {
                            label: "Score (UG)",
                            value: rA.values.ScoreUg,
                            onChange: e => {
                                var t, r;
                                let l = Number((null == rA || null == (t = rA.values) ? void 0 : t.GradingPatternUg) || 0)
                                  , a = Number(e);
                                rA.setFieldValue("ScoreUg", e),
                                rA.setFieldTouched("ScoreUg", !0, !1),
                                l > 0 && a > l && rA.setFieldError("ScoreUg", "Please enter the Score between 0 - ".concat(null == rA || null == (r = rA.values) ? void 0 : r.GradingPatternUg))
                            }
                            ,
                            placeholder: "Enter",
                            isMandatory: !0,
                            inputType: "number",
                            allowDecimal: !0,
                            id: "ScoreUg",
                            name: "ScoreUg",
                            error: (null == rA || null == (H = rA.touched) ? void 0 : H.ScoreUg) && (null == rA || null == (q = rA.errors) ? void 0 : q.ScoreUg) ? null == rA || null == (U = rA.errors) ? void 0 : U.ScoreUg : "",
                            showClearIcon: !0,
                            onClear: () => rA.setFieldValue("ScoreUg", "")
                        })]
                    }), (0,
                    a.jsx)(L, {
                        id: "IsSecondaryCountryDifferent",
                        checked: rA.values.IsSecondaryCountryDifferent,
                        onChange: () => {
                            var e;
                            rA.setFieldValue("IsSecondaryCountryDifferent", !(null == rA || null == (e = rA.values) ? void 0 : e.IsSecondaryCountryDifferent))
                        }
                        ,
                        label: "Secondary Education from different country.",
                        containerClassName: "".concat(g().formGroup, " ").concat(g().spCheckDifferentCountry, " ").concat(g().marginBottom18),
                        dataFieldName: "IsSecondaryCountryDifferent"
                    }), rA.values.IsSecondaryCountryDifferent && (0,
                    a.jsx)(eh, {
                        label: "Country of Secondary Education",
                        placeholder: "Select",
                        options: tW[null == ri || null == (Q = ri["country-of-secondary-education"]) ? void 0 : Q["filter-key"]] || [],
                        selectedValue: rA.values.CountryOfSecondaryEducation,
                        onSelectionChange: e => {
                            rA.setFieldValue("CountryOfSecondaryEducation", e)
                        }
                        ,
                        isLoading: tL,
                        required: !0,
                        id: "CountryOfSecondaryEducation",
                        name: "CountryOfSecondaryEducation",
                        error: (null == rA || null == (Y = rA.touched) ? void 0 : Y.CountryOfSecondaryEducation) && (null == rA || null == (Z = rA.errors) ? void 0 : Z.CountryOfSecondaryEducation) ? null == rA || null == (z = rA.errors) ? void 0 : z.CountryOfSecondaryEducation : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("CountryOfSecondaryEducation", null)
                    }), rB() ? (0,
                    a.jsx)(eh, {
                        label: "Select Grades (SSE)",
                        placeholder: "Select",
                        options: tW[null == ri || null == (ec = ri["sse-grade"]) ? void 0 : ec["filter-key"]] || [],
                        selectedValue: rA.values.SSEGrade,
                        onSelectionChange: e => {
                            rA.setFieldValue("SSEGrade", e)
                        }
                        ,
                        required: !0,
                        id: "SSEGrade",
                        name: "SSEGrade",
                        showTooltip: !0,
                        tooltipContent: "If you don't have your final percentage yet please enter predicted or aggregate percentage",
                        error: (null == rA || null == (e_ = rA.touched) ? void 0 : e_.SSEGrade) && (null == rA || null == (ev = rA.errors) ? void 0 : ev.SSEGrade) ? null == rA || null == (eg = rA.errors) ? void 0 : eg.SSEGrade : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("SSEGrade", null)
                    }) : (0,
                    a.jsxs)("div", {
                        className: g().twoColumnRow,
                        children: [(0,
                        a.jsx)(eh, {
                            label: "Grading System (12th)",
                            placeholder: "Select",
                            options: tW[null == ri || null == (K = ri["grading-system-12th"]) ? void 0 : K["filter-key"]] || [],
                            selectedValue: rA.values.GradingPattern12th,
                            onSelectionChange: e => {
                                var t, r;
                                rA.setFieldValue("GradingPattern12th", e),
                                (null == rA || null == (t = rA.values) ? void 0 : t.Score12th) && Number(null == rA || null == (r = rA.values) ? void 0 : r.Score12th) > Number(e) && (rA.setFieldError("Score12th", "Please enter the Score between 0 - ".concat(e)),
                                rA.setFieldTouched("Score12th", !0, !1))
                            }
                            ,
                            required: !0,
                            id: "GradingPattern12th",
                            name: "GradingPattern12th",
                            showTooltip: !0,
                            tooltipContent: "If you don't have your final percentage yet please enter predicted or aggregate percentage",
                            error: (null == rA || null == ($ = rA.touched) ? void 0 : $.GradingPattern12th) && (null == rA || null == (el = rA.errors) ? void 0 : el.GradingPattern12th) ? null == rA || null == (ea = rA.errors) ? void 0 : ea.GradingPattern12th : "",
                            showClearIcon: !0,
                            onClear: () => rA.setFieldValue("GradingPattern12th", null)
                        }), (0,
                        a.jsx)(ed, {
                            label: "Score (12th)",
                            value: null == rA || null == (en = rA.values) ? void 0 : en.Score12th,
                            onChange: e => {
                                var t, r;
                                let l = Number(null == rA || null == (t = rA.values) ? void 0 : t.GradingPattern12th)
                                  , a = Number(e);
                                rA.setFieldValue("Score12th", e),
                                rA.setFieldTouched("Score12th", !0, !1),
                                l > 0 && a > l && rA.setFieldError("Score12th", "Please enter the Score between 0 - ".concat(null == rA || null == (r = rA.values) ? void 0 : r.GradingPattern12th))
                            }
                            ,
                            placeholder: "Enter",
                            isMandatory: !0,
                            inputType: "number",
                            allowDecimal: !0,
                            id: "Score12th",
                            name: "Score12th",
                            error: (null == rA || null == (eo = rA.touched) ? void 0 : eo.Score12th) && (null == rA || null == (ei = rA.errors) ? void 0 : ei.Score12th) ? null == rA || null == (es = rA.errors) ? void 0 : es.Score12th : "",
                            showClearIcon: !0,
                            onClear: () => rA.setFieldValue("Score12th", "")
                        })]
                    }), (0,
                    a.jsx)(ed, {
                        label: "Backlogs",
                        value: rA.values.Backlogs,
                        placeholder: "Enter",
                        inputType: "number",
                        id: "Backlogs",
                        name: "Backlogs",
                        onChange: e => {
                            let t = Number(e);
                            rA.setFieldValue("Backlogs", e),
                            rA.setFieldTouched("Backlogs", !0, !1),
                            Number.isInteger(t) || "" === e ? t > 50 ? rA.setFieldError("Backlogs", "Please enter the Backlogs between 0 - 50") : t < 0 && rA.setFieldError("Backlogs", "Backlogs must be at least 0") : rA.setFieldError("Backlogs", "Backlogs must be a whole number")
                        }
                        ,
                        error: (null == rA || null == (ex = rA.touched) ? void 0 : ex.Backlogs) && (null == rA || null == (ef = rA.errors) ? void 0 : ef.Backlogs) ? null == rA || null == (eS = rA.errors) ? void 0 : eS.Backlogs : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("Backlogs", "")
                    }), (0,
                    a.jsx)(ed, {
                        label: "Work Experience (Years)",
                        value: rA.values.WorkExperience,
                        placeholder: "Enter",
                        inputType: "number",
                        id: "WorkExperience",
                        name: "WorkExperience",
                        onChange: e => {
                            let t = Number(e);
                            rA.setFieldValue("WorkExperience", e),
                            rA.setFieldTouched("WorkExperience", !0, !1),
                            t > 20 ? rA.setFieldError("WorkExperience", "Please enter the Work Experience between 0 - 20") : t < 0 && rA.setFieldError("WorkExperience", "Work Experience must be at least 0")
                        }
                        ,
                        allowDecimal: !0,
                        error: (null == rA || null == (ek = rA.touched) ? void 0 : ek.WorkExperience) && (null == rA || null == (eC = rA.errors) ? void 0 : eC.WorkExperience) ? null == rA || null == (ey = rA.errors) ? void 0 : ey.WorkExperience : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("WorkExperience", "")
                    }), (0,
                    a.jsx)(eh, {
                        label: "English Proficiency Exam",
                        placeholder: "Select",
                        options: tW[null == ri || null == (eb = ri["english-proficiency-exam"]) ? void 0 : eb["filter-key"]] || [],
                        selectedValue: null == rA || null == (ej = rA.values) ? void 0 : ej.EnglishProficiencyExams,
                        onSelectionChange: e => {
                            try {
                                var t, r, l, a, n, o, i, s;
                                let d = {
                                    EnglishProficiencyExams: e,
                                    ListeningScore: (null == rm || null == (t = rm[e]) ? void 0 : t["student-test-listening-score"]) || "",
                                    ReadingScore: (null == rm || null == (r = rm[e]) ? void 0 : r["student-test-reading-score"]) || "",
                                    WritingScore: (null == rm || null == (l = rm[e]) ? void 0 : l["student-test-writing-score"]) || "",
                                    SpeakingScore: (null == rm || null == (a = rm[e]) ? void 0 : a["student-test-speaking-score"]) || "",
                                    OverallScore: (null == rm || null == (n = rm[e]) ? void 0 : n["student-test-overall-score"]) || ""
                                };
                                rA.setTouched({
                                    ...rA.touched,
                                    ListeningScore: !1,
                                    ReadingScore: !1,
                                    WritingScore: !1,
                                    SpeakingScore: !1,
                                    OverallScore: !1,
                                    EnglishMarks12: !1,
                                    MOIChecked: !1
                                }, !1),
                                rX() ? (d.EnglishMarks12Checked = !1,
                                d.MOIChecked = !1,
                                d.EnglishMarks12 = (null == rm ? void 0 : rm["student-12th-english-marks"]) || "") : (d.EnglishMarks12Checked = (null == rm || null == (o = rm[e]) ? void 0 : o["student-12th-english-marks"]) > 0,
                                d.MOIChecked = (null == rm || null == (i = rm[e]) ? void 0 : i["student-medium-of-instruction"]) || !1,
                                d.EnglishMarks12 = (null == rm || null == (s = rm[e]) ? void 0 : s["student-12th-english-marks"]) || ""),
                                "english-proficiency-exam-waiver" !== e && ("dont-have" !== e || rX()) || (d.MOIChecked = !0,
                                d.EnglishMarks12Checked = !0,
                                d.EnglishMarks12 = (null == rm ? void 0 : rm["student-12th-english-marks"]) || ""),
                                rA.setValues(e => ({
                                    ...e,
                                    ...d
                                }))
                            } catch (e) {
                                console.log(e)
                            }
                        }
                        ,
                        required: !0,
                        id: "EnglishProficiencyExams",
                        name: "EnglishProficiencyExams",
                        showTooltip: !0,
                        tooltipContent: "For Without IELTS case, please select 'I will provide this later' option below",
                        error: (null == rA || null == (ew = rA.touched) ? void 0 : ew.EnglishProficiencyExams) && (null == rA || null == (eN = rA.errors) ? void 0 : eN.EnglishProficiencyExams) ? null == rA || null == (eM = rA.errors) ? void 0 : eM.EnglishProficiencyExams : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("EnglishProficiencyExams", null)
                    }), (null == rA || null == (eI = rA.values) ? void 0 : eI.EnglishProficiencyExams) && (null == rA || null == (eF = rA.values) ? void 0 : eF.EnglishProficiencyExams) !== "provide-later" && (0,
                    a.jsxs)(a.Fragment, {
                        children: [M.Ec.has(null == rA || null == (eL = rA.values) ? void 0 : eL.EnglishProficiencyExams) && (0,
                        a.jsxs)(a.Fragment, {
                            children: [(null == rA || null == (eB = rA.values) ? void 0 : eB.EnglishProficiencyExams) !== "det" && (0,
                            a.jsxs)("div", {
                                className: g().ieltsScoreRow,
                                children: [(0,
                                a.jsx)(ed, {
                                    label: "Listening",
                                    value: (null == rA || null == (eE = rA.values) ? void 0 : eE.EnglishMarks12Checked) || (null == rA || null == (eP = rA.values) ? void 0 : eP.MOIChecked) ? null : null == rA || null == (eT = rA.values) ? void 0 : eT.ListeningScore,
                                    placeholder: "Enter",
                                    inputType: "number",
                                    allowDecimal: !0,
                                    isMandatory: !0,
                                    id: "ListeningScore",
                                    name: "ListeningScore",
                                    disabled: (null == rA || null == (eR = rA.values) ? void 0 : eR.EnglishMarks12Checked) || (null == rA || null == (eA = rA.values) ? void 0 : eA.MOIChecked),
                                    onChange: e => {
                                        var t;
                                        let r = Number(e)
                                          , l = (M.zo[null == rA || null == (t = rA.values) ? void 0 : t.EnglishProficiencyExams] || {}).sectionMax;
                                        rA.setFieldValue("ListeningScore", e),
                                        rA.setFieldTouched("ListeningScore", !0, !1),
                                        l && r > l && rA.setFieldError("ListeningScore", "Listening score should be less than or equal to ".concat(l))
                                    }
                                    ,
                                    error: (null == rA || null == (eD = rA.touched) ? void 0 : eD.ListeningScore) && (null == rA || null == (eO = rA.errors) ? void 0 : eO.ListeningScore) ? null == rA || null == (eW = rA.errors) ? void 0 : eW.ListeningScore : "",
                                    showClearIcon: !0,
                                    onClear: () => rA.setFieldValue("ListeningScore", "")
                                }), (0,
                                a.jsx)(ed, {
                                    label: "Reading",
                                    value: (null == rA || null == (eH = rA.values) ? void 0 : eH.EnglishMarks12Checked) || (null == rA || null == (eV = rA.values) ? void 0 : eV.MOIChecked) ? null : null == rA || null == (eG = rA.values) ? void 0 : eG.ReadingScore,
                                    placeholder: "Enter",
                                    inputType: "number",
                                    allowDecimal: !0,
                                    isMandatory: !0,
                                    id: "ReadingScore",
                                    name: "ReadingScore",
                                    disabled: (null == rA || null == (eq = rA.values) ? void 0 : eq.EnglishMarks12Checked) || (null == rA || null == (eU = rA.values) ? void 0 : eU.MOIChecked),
                                    onChange: e => {
                                        var t;
                                        let r = Number(e)
                                          , l = (M.zo[null == rA || null == (t = rA.values) ? void 0 : t.EnglishProficiencyExams] || {}).sectionMax;
                                        rA.setFieldValue("ReadingScore", e),
                                        rA.setFieldTouched("ReadingScore", !0, !1),
                                        l && r > l && rA.setFieldError("ReadingScore", "Reading score should be less than or equal to ".concat(l))
                                    }
                                    ,
                                    error: (null == rA || null == (eQ = rA.touched) ? void 0 : eQ.ReadingScore) && (null == rA || null == (eY = rA.errors) ? void 0 : eY.ReadingScore) ? null == rA || null == (eZ = rA.errors) ? void 0 : eZ.ReadingScore : "",
                                    showClearIcon: !0,
                                    onClear: () => rA.setFieldValue("ReadingScore", "")
                                }), (0,
                                a.jsx)(ed, {
                                    label: "Writing",
                                    value: (null == rA || null == (ez = rA.values) ? void 0 : ez.EnglishMarks12Checked) || (null == rA || null == (eK = rA.values) ? void 0 : eK.MOIChecked) ? null : null == rA || null == (eX = rA.values) ? void 0 : eX.WritingScore,
                                    placeholder: "Enter",
                                    inputType: "number",
                                    allowDecimal: !0,
                                    isMandatory: !0,
                                    id: "WritingScore",
                                    name: "WritingScore",
                                    disabled: (null == rA || null == (eJ = rA.values) ? void 0 : eJ.EnglishMarks12Checked) || (null == rA || null == (e$ = rA.values) ? void 0 : e$.MOIChecked),
                                    onChange: e => {
                                        var t;
                                        let r = Number(e)
                                          , l = (M.zo[null == rA || null == (t = rA.values) ? void 0 : t.EnglishProficiencyExams] || {}).sectionMax;
                                        rA.setFieldValue("WritingScore", e),
                                        rA.setFieldTouched("WritingScore", !0, !1),
                                        l && r > l && rA.setFieldError("WritingScore", "Writing score should be less than or equal to ".concat(l))
                                    }
                                    ,
                                    error: (null == rA || null == (e0 = rA.touched) ? void 0 : e0.WritingScore) && (null == rA || null == (e1 = rA.errors) ? void 0 : e1.WritingScore) ? null == rA || null == (e2 = rA.errors) ? void 0 : e2.WritingScore : "",
                                    showClearIcon: !0,
                                    onClear: () => rA.setFieldValue("WritingScore", "")
                                }), (0,
                                a.jsx)(ed, {
                                    label: "Speaking",
                                    value: (null == rA || null == (e3 = rA.values) ? void 0 : e3.EnglishMarks12Checked) || (null == rA || null == (e6 = rA.values) ? void 0 : e6.MOIChecked) ? null : null == rA || null == (e5 = rA.values) ? void 0 : e5.SpeakingScore,
                                    placeholder: "Enter",
                                    inputType: "number",
                                    allowDecimal: !0,
                                    isMandatory: !0,
                                    id: "SpeakingScore",
                                    name: "SpeakingScore",
                                    disabled: (null == rA || null == (e8 = rA.values) ? void 0 : e8.EnglishMarks12Checked) || (null == rA || null == (e4 = rA.values) ? void 0 : e4.MOIChecked),
                                    onChange: e => {
                                        var t;
                                        let r = Number(e)
                                          , l = (M.zo[null == rA || null == (t = rA.values) ? void 0 : t.EnglishProficiencyExams] || {}).sectionMax;
                                        rA.setFieldValue("SpeakingScore", e),
                                        rA.setFieldTouched("SpeakingScore", !0, !1),
                                        l && r > l && rA.setFieldError("SpeakingScore", "Speaking score should be less than or equal to ".concat(l))
                                    }
                                    ,
                                    error: (null == rA || null == (e7 = rA.touched) ? void 0 : e7.SpeakingScore) && (null == rA || null == (e9 = rA.errors) ? void 0 : e9.SpeakingScore) ? null == rA || null == (te = rA.errors) ? void 0 : te.SpeakingScore : "",
                                    showClearIcon: !0,
                                    onClear: () => rA.setFieldValue("SpeakingScore", "")
                                })]
                            }), (0,
                            a.jsx)(ed, {
                                label: "Overall",
                                value: (null == rA || null == (tt = rA.values) ? void 0 : tt.EnglishMarks12Checked) || (null == rA || null == (tr = rA.values) ? void 0 : tr.MOIChecked) ? null : null == rA || null == (tl = rA.values) ? void 0 : tl.OverallScore,
                                placeholder: "Enter",
                                inputType: "number",
                                allowDecimal: !0,
                                isMandatory: !0,
                                id: "OverallScore",
                                name: "OverallScore",
                                disabled: (null == rA || null == (ta = rA.values) ? void 0 : ta.EnglishMarks12Checked) || (null == rA || null == (tn = rA.values) ? void 0 : tn.MOIChecked),
                                onChange: e => {
                                    var t;
                                    let r = Number(e)
                                      , l = (M.zo[null == rA || null == (t = rA.values) ? void 0 : t.EnglishProficiencyExams] || {}).max;
                                    rA.setFieldValue("OverallScore", e),
                                    rA.setFieldTouched("OverallScore", !0, !1),
                                    l && r > l && rA.setFieldError("OverallScore", "Overall score should be less than or equal to ".concat(l))
                                }
                                ,
                                error: (null == rA || null == (to = rA.touched) ? void 0 : to.OverallScore) && (null == rA || null == (ti = rA.errors) ? void 0 : ti.OverallScore) ? null == rA || null == (ts = rA.errors) ? void 0 : ts.OverallScore : "",
                                showClearIcon: !0,
                                onClear: () => rA.setFieldValue("OverallScore", "")
                            })]
                        }), rX() && (0,
                        a.jsx)("div", {
                            className: g().waiverNote,
                            children: (0,
                            a.jsx)("div", {
                                className: g().waiverNoteText,
                                children: (0,
                                a.jsx)(eu, {
                                    content: "Note: English Proficiency Waiver options are only available for universities in the UK, Canada, France, Finland, Italy, Spain, Hungary, Lithuania, Malta, Cyprus, New Zealand, Singapore, United Arab Emirates, and Malaysia. Please select only these countries in the Country filter to enable these options.",
                                    placement: "top",
                                    tooltipStyle: {
                                        maxWidth: "185px"
                                    },
                                    children: "Note: English Proficiency Waiver options are only available for universities in the UK,..."
                                })
                            })
                        }), (0,
                        a.jsxs)("div", {
                            className: g().waiverCheckboxes,
                            children: [(0,
                            a.jsxs)("div", {
                                className: g().waiverCheckboxRow,
                                children: [(0,
                                a.jsx)(L, {
                                    id: "EnglishMarks12Checked",
                                    checked: null == rA || null == (td = rA.values) ? void 0 : td.EnglishMarks12Checked,
                                    onChange: () => {
                                        var e, t;
                                        (null == rA || null == (e = rA.values) ? void 0 : e.EnglishMarks12Checked) && rA.setFieldValue("EnglishMarks12", ""),
                                        rA.setFieldValue("EnglishMarks12Checked", !(null == rA || null == (t = rA.values) ? void 0 : t.EnglishMarks12Checked))
                                    }
                                    ,
                                    label: "".concat(M.Ec.has(null == rA || null == (tc = rA.values) ? void 0 : tc.EnglishProficiencyExams) ? (null == rA || null == (tu = rA.values) ? void 0 : tu.EnglishProficiencyExams.toUpperCase()) + " waiver via " : "", "12th English Marks"),
                                    containerClassName: "".concat(g().formGroup, " ").concat(g().waiverCheckboxGroup),
                                    labelClassName: g().waiverCheckboxLabel,
                                    disabled: rX()
                                }), (0,
                                a.jsx)("div", {
                                    className: g().marksInputContainer,
                                    children: (0,
                                    a.jsx)(ed, {
                                        value: rA.values.EnglishMarks12,
                                        placeholder: "Out of 100",
                                        inputType: "number",
                                        allowDecimal: !0,
                                        id: "EnglishMarks12",
                                        name: "EnglishMarks12",
                                        disabled: !(null == rA || null == (th = rA.values) ? void 0 : th.EnglishMarks12Checked),
                                        onChange: e => {
                                            let t = Number(e);
                                            rA.setFieldValue("EnglishMarks12", e),
                                            rA.setFieldTouched("EnglishMarks12", !0, !1),
                                            t > 100 ? rA.setFieldError("EnglishMarks12", "Please enter the Marks between 0 - 100") : t < 0 && rA.setFieldError("EnglishMarks12", "Marks must be at least 0")
                                        }
                                        ,
                                        showClearIcon: !0,
                                        onClear: () => rA.setFieldValue("EnglishMarks12", "")
                                    })
                                })]
                            }), (0,
                            a.jsx)(L, {
                                id: "MOIChecked",
                                checked: rA.values.MOIChecked,
                                onChange: () => {
                                    var e;
                                    rA.setFieldValue("MOIChecked", !(null == rA || null == (e = rA.values) ? void 0 : e.MOIChecked))
                                }
                                ,
                                label: "".concat(M.Ec.has(null == rA || null == (tm = rA.values) ? void 0 : tm.EnglishProficiencyExams) ? (null == rA || null == (tp = rA.values) ? void 0 : tp.EnglishProficiencyExams.toUpperCase()) + " waiver via " : "", "MOI"),
                                containerClassName: "".concat(g().formGroup, " ").concat(g().waiverCheckboxGroup),
                                labelClassName: g().waiverCheckboxLabel,
                                disabled: rX()
                            }), (null == rA || null == (t_ = rA.touched) ? void 0 : t_.MOIChecked) && (null == rA || null == (tv = rA.errors) ? void 0 : tv.MOIChecked) && (0,
                            a.jsx)("div", {
                                className: g().waiverCheckboxError,
                                children: null == rA || null == (tg = rA.errors) ? void 0 : tg.MOIChecked
                            }), (null == rA || null == (tx = rA.touched) ? void 0 : tx.EnglishMarks12) && (null == rA || null == (tf = rA.errors) ? void 0 : tf.EnglishMarks12) && (0,
                            a.jsx)("div", {
                                className: g().waiverCheckboxError,
                                children: null == rA || null == (tS = rA.errors) ? void 0 : tS.EnglishMarks12
                            })]
                        })]
                    }), (0,
                    a.jsx)(eh, {
                        label: "Other Exams",
                        placeholder: "Select",
                        options: tW[null == ri || null == (tk = ri["other-exam"]) ? void 0 : tk["filter-key"]] || [],
                        onSelectionChange: e => {
                            var t;
                            null == rA || rA.setFieldValue("OtherExams", e),
                            null == rA || rA.setFieldValue("OtherExamScore", (null == rm || null == (t = rm[e]) ? void 0 : t["student-other-exam-score"]) || ""),
                            null == rA || rA.setTouched({
                                ...rA.touched,
                                OtherExamScore: !1
                            }, !1)
                        }
                        ,
                        selectedValue: null == rA || null == (tC = rA.values) ? void 0 : tC.OtherExams,
                        id: "OtherExams",
                        name: "OtherExams",
                        showTooltip: !0,
                        tooltipContent: "For Without GRE case, please select GRE and enter 0 for Overall Score below",
                        showClearIcon: !0,
                        onClear: () => {
                            rA.setFieldValue("OtherExams", null),
                            rA.setFieldValue("OtherExamScore", "")
                        }
                    }), !!(null == rA || null == (ty = rA.values) ? void 0 : ty.OtherExams) && (0,
                    a.jsx)(ed, {
                        label: "Overall Score",
                        value: null == rA || null == (tb = rA.values) ? void 0 : tb.OtherExamScore,
                        placeholder: "Enter overall score",
                        inputType: "number",
                        allowDecimal: !0,
                        isMandatory: !0,
                        id: "OtherExamScore",
                        name: "OtherExamScore",
                        onChange: e => {
                            var t, r;
                            let l = Number(e)
                              , a = null == (t = M.zo[null == rA || null == (r = rA.values) ? void 0 : r.OtherExams]) ? void 0 : t.max;
                            rA.setFieldValue("OtherExamScore", e),
                            rA.setFieldTouched("OtherExamScore", !0, !1),
                            a && l > a ? rA.setFieldError("OtherExamScore", "Please enter the Score between 0 - ".concat(a)) : l < 0 && rA.setFieldError("OtherExamScore", "Score must be at least 0")
                        }
                        ,
                        error: (null == rA || null == (tj = rA.touched) ? void 0 : tj.OtherExamScore) && (null == rA || null == (tw = rA.errors) ? void 0 : tw.OtherExamScore) ? null == rA || null == (tN = rA.errors) ? void 0 : tN.OtherExamScore : "",
                        showClearIcon: !0,
                        onClear: () => rA.setFieldValue("OtherExamScore", "")
                    })]
                }), tR && (0,
                a.jsxs)("div", {
                    className: g().filterButtons,
                    children: [(0,
                    a.jsxs)("button", {
                        className: g().resetBtn,
                        onClick: rY,
                        children: ["Reset", (0,
                        a.jsxs)("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            className: g().resetIcon,
                            children: [(0,
                            a.jsx)("path", {
                                d: "M19.1719 3.33203V8.33203H14.1719",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M0.828125 16.668V11.668H5.82812",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M2.91979 7.49998C3.34243 6.30564 4.06074 5.23782 5.00768 4.39616C5.95463 3.55451 7.09935 2.96645 8.33503 2.68686C9.57071 2.40727 10.8571 2.44527 12.0741 2.79729C13.2911 3.14932 14.3992 3.80391 15.2948 4.69998L19.1615 8.33331M0.828125 11.6666L4.69479 15.3C5.59041 16.1961 6.69844 16.8506 7.91547 17.2027C9.1325 17.5547 10.4189 17.5927 11.6546 17.3131C12.8902 17.0335 14.035 16.4455 14.9819 15.6038C15.9288 14.7621 16.6472 13.6943 17.0698 12.5",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    }), (0,
                    a.jsxs)("button", {
                        type: "button",
                        className: g().applyBtn,
                        onClick: () => rR(),
                        children: ["Apply", (0,
                        a.jsxs)("svg", {
                            width: "21",
                            height: "20",
                            viewBox: "0 0 21 20",
                            fill: "none",
                            className: g().searchIcon,
                            children: [(0,
                            a.jsx)("path", {
                                d: "M9.66667 15.8333C13.3486 15.8333 16.3333 12.8486 16.3333 9.16667C16.3333 5.48477 13.3486 2.5 9.66667 2.5C5.98477 2.5 3 5.48477 3 9.16667C3 12.8486 5.98477 15.8333 9.66667 15.8333Z",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M18 17.5L14.375 13.875",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    })]
                })]
            })
        }
        );
        e_.displayName = "EligibilityForm";
        let ev = e => {
            let {show: t, onHide: r, onReset: l, token: n, user: o, partnerId: i, isLoadingFilters: s, roleInfo: d} = e;
            return (0,
            a.jsx)(S.A, {
                show: t,
                onHide: r,
                modalTitle: "Check Eligibility",
                isCrossBtnPresent: !0,
                stylesForModalDialog: g().eligibilityModalDialog,
                modalTitleClass: g().eligibilityModalTitle,
                stylesForModalTitle: g().eligibilityModalHeader,
                modalBodyClass: g().eligibilityModalBody,
                stylesModalFooter: g().eligibilityModalFooter,
                children: (0,
                a.jsx)("div", {
                    className: g().eligibilityModalContent,
                    children: (0,
                    a.jsx)(e_, {
                        token: n,
                        user: o,
                        partnerId: i,
                        isLoadingFilters: s,
                        onApply: () => {
                            r()
                        }
                        ,
                        onReset: l,
                        roleInfo: d,
                        className: "",
                        containerClassName: "",
                        showButtons: !0
                    })
                })
            })
        }
          , eg = e => {
            var t, r, l, n, o, s, d;
            let {show: c, onHide: u, onApply: h, onReset: m, isLoadingFilters: p=!1, universitySearchQuery: _, handleUniversitySearchChange: v, handleUniversityChange: k, onClearUniversitySearch: C, handleProgramLevelChange: y, handleTuitionFeeAboveMaxChange: b, currentFeesRange: j, currencySymbol: w} = e
              , {filterConfig: N, refineFilters: M, setRefineFilters: I, filterCounts: F, eligibilityTab: L} = (0,
            x.$)()
              , [B,E] = (0,
            i.useState)("universities")
              , P = (0,
            i.useRef)(null);
            return (0,
            a.jsx)(S.A, {
                show: c,
                onHide: u,
                modalTitle: "Apply Filters",
                isCrossBtnPresent: !0,
                stylesForModalDialog: g().applyFiltersModalDialog,
                modalTitleClass: g().applyFiltersModalTitle,
                stylesForModalTitle: g().applyFiltersModalHeader,
                modalBodyClass: g().applyFiltersModalBody,
                stylesModalFooter: g().applyFiltersModalFooter,
                modalFooter: (0,
                a.jsxs)("div", {
                    className: g().applyFiltersModalFooterContent,
                    children: [(0,
                    a.jsxs)("button", {
                        className: g().resetBtn,
                        onClick: m,
                        children: ["Reset", (0,
                        a.jsxs)("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            className: g().resetIcon,
                            children: [(0,
                            a.jsx)("path", {
                                d: "M19.1719 3.33203V8.33203H14.1719",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M0.828125 16.668V11.668H5.82812",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M2.91979 7.49998C3.34243 6.30564 4.06074 5.23782 5.00768 4.39616C5.95463 3.55451 7.09935 2.96645 8.33503 2.68686C9.57071 2.40727 10.8571 2.44527 12.0741 2.79729C13.2911 3.14932 14.3992 3.80391 15.2948 4.69998L19.1615 8.33331M0.828125 11.6666L4.69479 15.3C5.59041 16.1961 6.69844 16.8506 7.91547 17.2027C9.1325 17.5547 10.4189 17.5927 11.6546 17.3131C12.8902 17.0335 14.035 16.4455 14.9819 15.6038C15.9288 14.7621 16.6472 13.6943 17.0698 12.5",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    }), (0,
                    a.jsxs)("button", {
                        className: g().applyBtn,
                        onClick: () => {
                            null == h || h(),
                            u()
                        }
                        ,
                        children: ["Apply", (0,
                        a.jsxs)("svg", {
                            width: "21",
                            height: "20",
                            viewBox: "0 0 21 20",
                            fill: "none",
                            className: g().searchIcon,
                            children: [(0,
                            a.jsx)("path", {
                                d: "M9.66667 15.8333C13.3486 15.8333 16.3333 12.8486 16.3333 9.16667C16.3333 5.48477 13.3486 2.5 9.66667 2.5C5.98477 2.5 3 5.48477 3 9.16667C3 12.8486 5.98477 15.8333 9.66667 15.8333Z",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M18 17.5L14.375 13.875",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    })]
                }),
                children: (0,
                a.jsxs)("div", {
                    className: g().applyFiltersModalContent,
                    children: [(0,
                    a.jsxs)("div", {
                        className: g().filterTabs,
                        children: [(0,
                        a.jsx)("button", {
                            className: "".concat(g().filterTab, " ").concat("universities" === B ? g().active : ""),
                            onClick: () => E("universities"),
                            children: "Universities"
                        }), (0,
                        a.jsx)("button", {
                            className: "".concat(g().filterTab, " ").concat("programLevel" === B ? g().active : ""),
                            onClick: () => E("programLevel"),
                            children: "Program Level"
                        }), (0,
                        a.jsx)("button", {
                            className: "".concat(g().filterTab, " ").concat("tuitionFees" === B ? g().active : ""),
                            onClick: () => E("tuitionFees"),
                            children: "Tuition Fees"
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: g().filterTabContent,
                        children: ["universities" === B && (0,
                        a.jsx)("div", {
                            className: g().filterTabPanel,
                            children: p ? (0,
                            a.jsx)("div", {
                                className: g().loadingText,
                                children: "Loading universities..."
                            }) : (0,
                            a.jsx)(a.Fragment, {
                                children: N["refine-university"] && N["refine-university"].length > 0 ? (0,
                                a.jsxs)(a.Fragment, {
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: g().universitySearch,
                                        children: (0,
                                        a.jsxs)("div", {
                                            className: g().searchInputWrapper,
                                            children: [(0,
                                            a.jsxs)("svg", {
                                                width: "20",
                                                height: "20",
                                                viewBox: "0 0 21 20",
                                                fill: "none",
                                                className: g().searchIcon,
                                                children: [(0,
                                                a.jsx)("path", {
                                                    d: "M9.66667 15.8333C13.3486 15.8333 16.3333 12.8486 16.3333 9.16667C16.3333 5.48477 13.3486 2.5 9.66667 2.5C5.98477 2.5 3 5.48477 3 9.16667C3 12.8486 5.98477 15.8333 9.66667 15.8333Z",
                                                    stroke: "var(--button-color-1)",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0,
                                                a.jsx)("path", {
                                                    d: "M18 17.5L14.375 13.875",
                                                    stroke: "var(--button-color-1)",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })]
                                            }), (0,
                                            a.jsx)("input", {
                                                type: "text",
                                                className: g().universitySearchInput,
                                                placeholder: "Search",
                                                value: _,
                                                onChange: v
                                            }), _ && (0,
                                            a.jsx)("button", {
                                                type: "button",
                                                className: g().clearSearchBtn,
                                                onClick: () => C(),
                                                "aria-label": "Clear search",
                                                children: (0,
                                                a.jsx)("svg", {
                                                    width: "16",
                                                    height: "16",
                                                    viewBox: "0 0 16 16",
                                                    fill: "none",
                                                    children: (0,
                                                    a.jsx)("path", {
                                                        d: "M12 4L4 12M4 4L12 12",
                                                        stroke: "#6B7280",
                                                        strokeWidth: "1.5",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round"
                                                    })
                                                })
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("div", {
                                        className: g().universityList,
                                        children: N["refine-university"].filter(e => e.label.toLowerCase().includes(_.toLowerCase())).map(e => {
                                            var t, r, l;
                                            let n = (null == F || null == (r = F.universitiesCount) || null == (t = r["".concat(L)]) ? void 0 : t[e.value]) || 0
                                              , o = (null == (l = M["refine-university"]) ? void 0 : l.includes(e.value)) || !1;
                                            return (0,
                                            a.jsxs)("label", {
                                                className: g().checkboxItem,
                                                children: [(0,
                                                a.jsx)("input", {
                                                    type: "checkbox",
                                                    checked: o,
                                                    onChange: t => k(e.value, t.target.checked)
                                                }), (0,
                                                a.jsx)("span", {
                                                    className: g().checkmark,
                                                    "aria-hidden": "true"
                                                }), (0,
                                                a.jsxs)("span", {
                                                    className: g().universityText,
                                                    children: [e.label, " (", n, ")"]
                                                })]
                                            }, e.value)
                                        }
                                        )
                                    })]
                                }) : (0,
                                a.jsx)("div", {
                                    className: g().noDataText,
                                    children: "No universities available"
                                })
                            })
                        }), "programLevel" === B && (0,
                        a.jsx)("div", {
                            className: g().filterTabPanel,
                            children: p ? (0,
                            a.jsx)("div", {
                                className: g().loadingText,
                                children: "Loading program levels..."
                            }) : (0,
                            a.jsx)(a.Fragment, {
                                children: N["refine-program-level"] && N["refine-program-level"].length > 0 ? (0,
                                a.jsx)("div", {
                                    className: g().programLevelList,
                                    children: N["refine-program-level"].map(e => {
                                        var t, r, l;
                                        let n = (null == F || null == (r = F.programLevelsCount) || null == (t = r["".concat(L)]) ? void 0 : t[e.value]) || 0
                                          , o = (null == (l = M["refine-program-level"]) ? void 0 : l.includes(e.value)) || !1;
                                        return (0,
                                        a.jsxs)("label", {
                                            className: g().checkboxItem,
                                            children: [(0,
                                            a.jsx)("input", {
                                                type: "checkbox",
                                                checked: o,
                                                onChange: t => y(e.value, t.target.checked)
                                            }), (0,
                                            a.jsx)("span", {
                                                className: g().checkmark,
                                                "aria-hidden": "true"
                                            }), (0,
                                            a.jsxs)("span", {
                                                className: g().checkboxText,
                                                children: [e.label, " (", n, ")"]
                                            })]
                                        }, e.value)
                                    }
                                    )
                                }) : (0,
                                a.jsx)("div", {
                                    className: g().noDataText,
                                    children: "No program levels available"
                                })
                            })
                        }), "tuitionFees" === B && (0,
                        a.jsx)("div", {
                            className: g().filterTabPanel,
                            children: (0,
                            a.jsx)("div", {
                                className: "".concat(g().filterGroup, " ").concat(g().feeSliderFilterGroup),
                                children: (0,
                                a.jsxs)("div", {
                                    className: g().feeSlider,
                                    children: [(0,
                                    a.jsx)("input", {
                                        type: "text",
                                        id: "feesRangeModal",
                                        name: "feesRange",
                                        value: (null == (t = M["refine-tuition-fee-min-max-values"]) ? void 0 : t["min-value"]) ? "".concat(null == (r = M["refine-tuition-fee-min-max-values"]) ? void 0 : r["min-value"], ";").concat(null == (l = M["refine-tuition-fee-min-max-values"]) ? void 0 : l["max-value"]) : "".concat(null == (n = N["refine-tuition-fee-min-max-values"]) ? void 0 : n["min-value"], ";").concat(null == (o = N["refine-tuition-fee-min-max-values"]) ? void 0 : o["max-value"]),
                                        ref: P,
                                        readOnly: !0,
                                        style: {
                                            display: "none"
                                        }
                                    }), (0,
                                    a.jsx)(f, {
                                        sliderRef: P,
                                        filterConfig: N,
                                        refineFilters: M,
                                        setRefineFilters: I,
                                        currentFeesRange: j,
                                        shouldInitialize: c && "tuitionFees" === B,
                                        currencySymbol: w
                                    }), (0,
                                    a.jsxs)("label", {
                                        className: g().checkboxItem,
                                        children: [(0,
                                        a.jsx)("input", {
                                            type: "checkbox",
                                            "aria-describedby": "fee-above-100000-desc",
                                            onChange: b,
                                            checked: null == (s = M["refine-tuition-fee-min-max-values"]) ? void 0 : s.aboveMaxValue
                                        }), (0,
                                        a.jsx)("span", {
                                            className: g().checkmark,
                                            "aria-hidden": "true"
                                        }), (0,
                                        a.jsxs)("span", {
                                            className: g().checkboxText,
                                            children: ["Above ", Number((null == (d = N["refine-tuition-fee-min-max-values"]) ? void 0 : d["max-value"]) / 1e3), "K"]
                                        })]
                                    })]
                                })
                            })
                        })]
                    })]
                })
            })
        }
        ;
        var ex = r(96283);
        let ef = function(e, t, r) {
            var l;
            let a, n, o = arguments.length > 3 && void 0 !== arguments[3] && arguments[3], i = [], s = ( (e, t) => {
                let r = t.HighestQualificationId
                  , l = e.StudyLevelId
                  , a = !0
                  , n = "";
                switch (r) {
                case M.WZ.UNDERGRADUATE:
                    a = [1, 2, 3, 4, 5, 9, 11, 12, 13, 19, 20, 21, 22].includes(l);
                    break;
                case M.WZ.POSTGRADUATE:
                    a = [2, 3, 5, 9, 13, 19, 21, 22].includes(l);
                    break;
                case M.WZ.GRADE_12_OR_EQUIVALENT:
                    a = [1, 4, 8, 9, 11, 12, 7, 19, 20, 22].includes(l)
                }
                return a || (n = M.QV.HIGHEST_QUALIFICATION_NOT_MET),
                {
                    isEligible: a,
                    eligibilityFailedReason: n
                }
            }
            )(e, t);
            !s.isEligible && s.eligibilityFailedReason && i.push(s.eligibilityFailedReason);
            let d = ( (e, t) => {
                let {HighestQualificationId: r, GradingPatternUg: l, GradingPattern12th: a, ScoreUg: n, Score12th: o} = t
                  , i = ""
                  , s = !0;
                if ([M.WZ.UNDERGRADUATE, M.WZ.POSTGRADUATE].includes(r) && n) {
                    let t = e["EntryRequirementUgOutOf".concat(l)];
                    (s = !t || parseFloat(n) >= parseFloat(t)) || (i = M.QV.BACHELORS_ACADEMIC_REQUIREMENT_NOT_MET)
                }
                let d = !0;
                if ([M.WZ.GRADE_12_OR_EQUIVALENT, M.WZ.UNDERGRADUATE].includes(r) && o) {
                    let t = e["EntryRequirementTwelfthOutOf".concat(a)];
                    (d = !t || parseFloat(o) >= parseFloat(t)) || (i = "".concat(M.QV.CLASS_12TH_ACADEMIC_REQUIREMENT_NOT_MET).concat(s ? "" : ", " + M.QV.BACHELORS_ACADEMIC_REQUIREMENT_NOT_MET))
                }
                return {
                    isEligible: s && d,
                    eligibilityFailedReason: i
                }
            }
            )(e, t);
            !d.isEligible && d.eligibilityFailedReason && i.push(d.eligibilityFailedReason);
            let c = ( (e, t) => {
                let r = !0
                  , l = ""
                  , {EnglishProficiencyExams: a, OverallScore: n, ListeningScore: o, ReadingScore: i, WritingScore: s, SpeakingScore: d, MOIChecked: c, EnglishMarks12Checked: u, EnglishMarks12: h} = t
                  , m = t.CountryOfEducation || t.CountryOfResidence
                  , p = M.yB.includes(m)
                  , _ = e.EnglishMarks12Score && u && h >= e.EnglishMarks12Score
                  , v = e.IsMOIWaiver && c;
                if (_ || v)
                    return {
                        isEligible: r,
                        eligibilityFailedReason: l
                    };
                let {testRequiredKey: g, overallScoreKey: x, minSectionRequirementKey: f, label: S} = M.Vw[a] || {};
                if ("english-proficiency-exam-waiver" === a)
                    l = M.QV.ENGLISH_PROFICIENCY_TEST_DEFAULT_NOT_MET,
                    r = !1;
                else if ("dont-have" === a)
                    (r = Object.values(M.Vw).filter(e => e.testRequiredKey).every(t => !e[t.testRequiredKey]) || p) || (l = M.QV.ENGLISH_PROFICIENCY_TEST_DEFAULT_NOT_MET);
                else if (g && e[g]) {
                    let t = !e[x] || n >= e[x];
                    if (t && e[x] && f) {
                        let r = e[f];
                        t = o >= r && i >= r && s >= r && d >= r
                    }
                    (r = t || p) || (l = M.QV.ENGLISH_PROFICIENCY_TEST_NOT_MET(S))
                }
                return {
                    isEligible: r,
                    eligibilityFailedReason: l
                }
            }
            )(e, t);
            !c.isEligible && c.eligibilityFailedReason && i.push(c.eligibilityFailedReason);
            let u = ( (e, t) => {
                let r = !0
                  , l = ""
                  , {OtherExams: a, OtherExamScore: n} = t
                  , {testRequiredKey: o, overallScoreKey: i, label: s} = M.nP[a] || {};
                return o && e[o] && e[i] && ((r = !e[i] || n >= e[i]) || (l = M.QV.OTHER_EXAM_NOT_MET(s))),
                {
                    isEligible: r,
                    eligibilityFailedReason: l
                }
            }
            )(e, t);
            !u.isEligible && u.eligibilityFailedReason && i.push(u.eligibilityFailedReason);
            let h = (l = e,
            a = !0,
            n = "",
            (a = (Number(t.WorkExperience) || 0) >= (Number(l.WorkExp) || 0)) || (n = M.QV.WORK_EXPERIENCE_NOT_MET),
            {
                isEligible: a,
                eligibilityFailedReason: n
            });
            !h.isEligible && h.eligibilityFailedReason && i.push(h.eligibilityFailedReason);
            let m = ( (e, t) => {
                let r = t.Backlogs || 0
                  , l = !0
                  , a = "";
                return (l = r <= (e.backlog || 0)) || (a = M.QV.BACKLOGS_NOT_MET),
                {
                    isEligible: l,
                    eligibilityFailedReason: a
                }
            }
            )(e, t);
            if (!m.isEligible && m.eligibilityFailedReason && i.push(m.eligibilityFailedReason),
            o && Object.keys(r).length > 0) {
                let t = ( (e, t) => {
                    let {allowed_countries: r=[], restricted_countries: l=[], allowed_universities: a=[], restricted_universities: n=[], disabled_universities: o=[]} = t || {}
                      , i = Number(e.CountryId)
                      , s = Number(e.UniversityId);
                    if (o.includes(s))
                        return {
                            isEligible: !1,
                            eligibilityFailedReason: M.QV.PARTNER_NOT_ELIGIBLE
                        };
                    let d = 0 === r.length || r.includes(i)
                      , c = l.includes(i)
                      , u = 0 === a.length || a.includes(s)
                      , h = n.includes(s);
                    return !d || c || !u || h ? {
                        isEligible: !1,
                        eligibilityFailedReason: M.QV.PARTNER_NOT_ELIGIBLE
                    } : {
                        isEligible: !0,
                        eligibilityFailedReason: ""
                    }
                }
                )(e, r);
                !t.isEligible && t.eligibilityFailedReason.length > 0 && i.push(t.eligibilityFailedReason)
            }
            if (o) {
                let r = ( (e, t) => {
                    let r = !0
                      , l = ""
                      , a = (null == e ? void 0 : e.EligibleStateIds) || []
                      , n = (null == t ? void 0 : t.StateOfResidence) || 0;
                    return (null == a ? void 0 : a.length) > 0 && n && (r = !a.includes(parseInt(n))),
                    r || (l = M.QV.STATE_PROGRAM_NOT_ELIGIBLE),
                    {
                        isEligible: r,
                        eligibilityFailedReason: l
                    }
                }
                )(e, t);
                r.isEligible || i.push(r.eligibilityFailedReason)
            }
            if (o) {
                let r = ( (e, t) => {
                    let r = !0
                      , l = ""
                      , a = e.EligibleCountryIdStudyLevelIds || [];
                    if (a.length > 0) {
                        let l = t.CountryOfResidence
                          , n = e.StudyLevelId
                          , o = a.map(e => parseInt(e.split("|")[0]));
                        r = a.includes(l + "|" + n) || a.includes(l + "|0") || !o.includes(parseInt(l)) && (a.includes("0|" + n) || a.includes("0|0"))
                    } else
                        r = !1;
                    return r || (l = M.QV.COUNTRY_PROGRAM_NOT_ELIGIBLE),
                    {
                        isEligible: r,
                        eligibilityFailedReason: l
                    }
                }
                )(e, t);
                r.isEligible || i.push(r.eligibilityFailedReason)
            }
            return i.length > 0 ? {
                isEligible: !1,
                eligibilityFailedReason: i.join(", ")
            } : {
                isEligible: !0,
                eligibilityFailedReason: ""
            }
        }
          , eS = e => (null == e ? void 0 : e.is_disabled_eligibility) || !1;
        var ek = r(11770);
        let eC = e => {
            let {showApplyConfirmationModal: t, onHide: r, modelMessage: l, handleConfirmContinueClick: n} = e;
            return (0,
            a.jsx)(ek.A, {
                show: t,
                onHide: r,
                modalTitle: "Confirm the action",
                stylesForModalClass: g().applyConfirmationModal,
                modalFooter: (0,
                a.jsxs)("div", {
                    style: {
                        display: "flex",
                        gap: "10px",
                        justifyContent: "flex-end",
                        padding: "16px 20px"
                    },
                    children: [(0,
                    a.jsx)("button", {
                        type: "button",
                        onClick: r,
                        style: {
                            padding: "8px 16px",
                            border: "none",
                            borderRadius: "4px",
                            background: "transparent",
                            color: "var(--button-color-1)",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "500",
                            fontFamily: "inherit"
                        },
                        children: "Close"
                    }), (0,
                    a.jsx)("button", {
                        type: "button",
                        onClick: () => {
                            n()
                        }
                        ,
                        style: {
                            padding: "8px 16px",
                            border: "none",
                            borderRadius: "4px",
                            background: "var(--button-color-1)",
                            color: "white",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "500",
                            fontFamily: "inherit"
                        },
                        children: "Continue"
                    })]
                }),
                children: (0,
                a.jsxs)("div", {
                    style: {
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "20px"
                    },
                    children: [(0,
                    a.jsx)("div", {
                        style: {
                            width: "64px",
                            height: "64px",
                            borderRadius: "50%",
                            background: "#E3F2FD",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0
                        },
                        children: (0,
                        a.jsx)("span", {
                            style: {
                                fontSize: "28px",
                                fontWeight: "bold",
                                color: "var(--button-color-1)",
                                fontStyle: "italic",
                                fontFamily: "serif"
                            },
                            children: "i"
                        })
                    }), l && (0,
                    a.jsx)("p", {
                        style: {
                            margin: 0,
                            fontSize: "14px",
                            lineHeight: "1.5",
                            color: "#333",
                            textAlign: "center",
                            fontFamily: "inherit"
                        },
                        children: l
                    })]
                })
            })
        }
          , ey = e => {
            var t, r, l, n, o, s, d;
            let {token: c, user: u, partnerId: h, isLoadingFilters: m, roleInfo: p} = e
              , {filterConfig: _, refineFilters: v, setRefineFilters: S, filterCounts: k, setEligibilityData: C, showApplyConfirmationModal: y, setShowApplyConfirmationModal: b, modelMessage: j, setEligibilityTab: w, eligibilityTab: I, setShowSelectedPrograms: F, setSelectedPrograms: L, setSelectedProgramDetails: E} = (0,
            x.$)()
              , P = (0,
            i.useMemo)( () => (0,
            B.Xl)(p), [p])
              , {userData: T} = (0,
            ex.n)()
              , R = (0,
            i.useMemo)( () => eS(T), [T])
              , [A,D] = (0,
            i.useState)("")
              , [O,W] = (0,
            i.useState)({
                from: 0,
                to: 1e5
            })
              , [H] = (0,
            i.useState)("$")
              , V = (0,
            i.useRef)(null)
              , G = (0,
            i.useRef)(null);
            (0,
            i.useEffect)( () => {
                var e, t, r, l;
                let a, n;
                (null == (e = v["refine-tuition-fee-min-max-values"]) ? void 0 : e["min-value"]) !== void 0 && (null == (t = v["refine-tuition-fee-min-max-values"]) ? void 0 : t["max-value"]) !== void 0 ? (a = v["refine-tuition-fee-min-max-values"]["min-value"],
                n = v["refine-tuition-fee-min-max-values"]["max-value"]) : (null == (r = _["refine-tuition-fee-min-max-values"]) ? void 0 : r["min-value"]) !== void 0 && (null == (l = _["refine-tuition-fee-min-max-values"]) ? void 0 : l["max-value"]) !== void 0 && (a = _["refine-tuition-fee-min-max-values"]["min-value"],
                n = _["refine-tuition-fee-min-max-values"]["max-value"]),
                void 0 !== a && void 0 !== n && W(e => e.from !== a || e.to !== n ? {
                    from: a,
                    to: n
                } : e)
            }
            , [_, v]);
            let q = e => {
                let t = e.target.checked;
                S(e => ({
                    ...e,
                    "refine-tuition-fee-min-max-values": {
                        ...e["refine-tuition-fee-min-max-values"],
                        aboveMaxValue: t
                    }
                }))
            }
              , U = e => {
                D(e)
            }
              , Q = (e, t) => {
                var r;
                let l = t ? [...v["refine-university"] || [], e] : null == (r = v["refine-university"]) ? void 0 : r.filter(t => t !== e);
                S(e => ({
                    ...e,
                    "refine-university": l.length > 0 ? l : null
                }))
            }
              , Y = (e, t) => {
                let r = t ? [...(null == v ? void 0 : v["refine-program-level"]) || [], e] : (v["refine-program-level"] || []).filter(t => t !== e);
                S(e => ({
                    ...e,
                    "refine-program-level": r.length > 0 ? r : null
                }))
            }
              , Z = () => {
                S(e => ({
                    ...e,
                    "refine-program-level": null,
                    "refine-university": null,
                    "refine-tuition-fee-min-max-values": null
                }))
            }
              , [z,K] = (0,
            i.useState)(!1)
              , [X,J] = (0,
            i.useState)(!1);
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsxs)("div", {
                    className: g().tabletFilterButtons,
                    children: [(0,
                    a.jsxs)("button", {
                        className: g().filtersBtn,
                        onClick: () => J(!0),
                        "aria-label": "Filters",
                        children: [(0,
                        a.jsx)("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            className: g().filterIcon,
                            children: (0,
                            a.jsx)("path", {
                                d: "M18.3385 2.5H1.67188L8.33854 10.3833V15.8333L11.6719 17.5V10.3833L18.3385 2.5Z",
                                style: {
                                    stroke: "var(--button-color-1)"
                                },
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        }), "Filters"]
                    }), !R && (0,
                    a.jsxs)("button", {
                        className: g().checkEligibilityBtn,
                        onClick: () => K(!0),
                        "aria-label": "Check Eligibility",
                        children: [(0,
                        a.jsx)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "20",
                            height: "14",
                            viewBox: "0 0 20 14",
                            fill: "none",
                            className: g().checkEligibilityIcon,
                            children: (0,
                            a.jsx)("path", {
                                d: "M15.2459 4.59609L18.7679 1.05961C18.9091 0.918395 19.0768 0.847786 19.2711 0.847786C19.4654 0.847786 19.6362 0.918395 19.7836 1.05961C19.9308 1.20083 20.0029 1.37007 19.9999 1.56734C19.9969 1.7646 19.9248 1.93392 19.7836 2.07529L15.8469 6.00266C15.6752 6.17443 15.4748 6.26032 15.2459 6.26032C15.017 6.26032 14.8166 6.17443 14.6448 6.00266L12.7268 4.08457C12.5855 3.94335 12.5134 3.77712 12.5104 3.58587C12.5074 3.39478 12.5795 3.22554 12.7268 3.07815C12.8704 2.93693 13.0378 2.86632 13.229 2.86632C13.4203 2.86632 13.5866 2.93693 13.728 3.07815L15.2459 4.59609ZM7.12425 6.6493C6.20997 6.6493 5.42733 6.3238 4.77634 5.6728C4.12518 5.02165 3.7996 4.23893 3.7996 3.32465C3.7996 2.41037 4.12518 1.62773 4.77634 0.976735C5.42733 0.325578 6.20997 0 7.12425 0C8.03853 0 8.82117 0.325578 9.47217 0.976735C10.1233 1.62773 10.4489 2.41037 10.4489 3.32465C10.4489 4.23893 10.1233 5.02165 9.47217 5.6728C8.82117 6.3238 8.03853 6.6493 7.12425 6.6493ZM0 12.4401V11.7714C0 11.3063 0.126337 10.8755 0.37901 10.4791C0.631684 10.0826 0.969373 9.77788 1.39208 9.56478C2.3309 9.10456 3.27803 8.75935 4.23347 8.52915C5.18891 8.29896 6.1525 8.18386 7.12425 8.18386C8.096 8.18386 9.05959 8.29896 10.015 8.52915C10.9705 8.75935 11.9176 9.10456 12.8564 9.56478C13.2791 9.77788 13.6168 10.0826 13.8695 10.4791C14.1222 10.8755 14.2485 11.3063 14.2485 11.7714V12.4401C14.2485 12.8407 14.1082 13.1814 13.8275 13.4622C13.5468 13.7429 13.2061 13.8833 12.8054 13.8833H1.44314C1.04244 13.8833 0.701739 13.7429 0.421043 13.4622C0.140348 13.1814 0 12.8407 0 12.4401ZM1.42485 12.4584H12.8237V11.7714C12.8237 11.579 12.7679 11.4009 12.6565 11.2371C12.545 11.0734 12.3937 10.9398 12.2027 10.8362C11.3842 10.4331 10.5497 10.1278 9.69919 9.92004C8.84856 9.71249 7.99024 9.60871 7.12425 9.60871C6.25826 9.60871 5.39994 9.71249 4.54931 9.92004C3.69883 10.1278 2.86434 10.4331 2.04585 10.8362C1.85476 10.9398 1.70349 11.0734 1.59203 11.2371C1.48058 11.4009 1.42485 11.579 1.42485 11.7714V12.4584ZM7.12425 5.22445C7.6467 5.22445 8.09394 5.03843 8.46598 4.66638C8.83803 4.29434 9.02405 3.8471 9.02405 3.32465C9.02405 2.8022 8.83803 2.35496 8.46598 1.98292C8.09394 1.61087 7.6467 1.42485 7.12425 1.42485C6.60181 1.42485 6.15456 1.61087 5.78252 1.98292C5.41047 2.35496 5.22445 2.8022 5.22445 3.32465C5.22445 3.8471 5.41047 4.29434 5.78252 4.66638C6.15456 5.03843 6.60181 5.22445 7.12425 5.22445Z",
                                fill: "white"
                            })
                        }), "Check Eligibility"]
                    })]
                }), (0,
                a.jsxs)("aside", {
                    className: g().filtersSidebar,
                    children: [(0,
                    a.jsxs)("div", {
                        className: g().filterSection,
                        children: [(0,
                        a.jsxs)("h3", {
                            className: g().filterHeader,
                            children: [(0,
                            a.jsx)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                className: g().filterIcon,
                                children: (0,
                                a.jsx)("path", {
                                    d: "M18.3385 2.5H1.67188L8.33854 10.3833V15.8333L11.6719 17.5V10.3833L18.3385 2.5Z",
                                    style: {
                                        stroke: "var(--button-color-1)"
                                    },
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })
                            }), "Filter"]
                        }), !R && (0,
                        a.jsxs)("div", {
                            className: g().filterGroup,
                            children: [(0,
                            a.jsx)("h4", {
                                children: "Eligibility"
                            }), (0,
                            a.jsx)(e_, {
                                ref: G,
                                token: c,
                                user: u,
                                partnerId: h,
                                isLoadingFilters: m,
                                onReset: () => {
                                    Z()
                                }
                                ,
                                className: "",
                                containerClassName: "",
                                showButtons: !0,
                                roleInfo: p
                            })]
                        }), (0,
                        a.jsxs)("div", {
                            className: "".concat(g().filterGroup, " ").concat(g().universitiesFilterGroup),
                            children: [(0,
                            a.jsx)("h4", {
                                children: "Universities"
                            }), m ? (0,
                            a.jsx)("div", {
                                className: g().loadingText,
                                children: "Loading universities..."
                            }) : (0,
                            a.jsx)(a.Fragment, {
                                children: _["refine-university"] && _["refine-university"].length > 0 ? (0,
                                a.jsxs)(a.Fragment, {
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: g().universitySearch,
                                        children: (0,
                                        a.jsxs)("div", {
                                            className: g().searchInputWrapper,
                                            children: [(0,
                                            a.jsxs)("svg", {
                                                width: "20",
                                                height: "20",
                                                viewBox: "0 0 21 20",
                                                fill: "none",
                                                className: g().searchIcon,
                                                children: [(0,
                                                a.jsx)("path", {
                                                    d: "M9.66667 15.8333C13.3486 15.8333 16.3333 12.8486 16.3333 9.16667C16.3333 5.48477 13.3486 2.5 9.66667 2.5C5.98477 2.5 3 5.48477 3 9.16667C3 12.8486 5.98477 15.8333 9.66667 15.8333Z",
                                                    style: {
                                                        stroke: "var(--button-color-1)"
                                                    },
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0,
                                                a.jsx)("path", {
                                                    d: "M18 17.5L14.375 13.875",
                                                    style: {
                                                        stroke: "var(--button-color-1)"
                                                    },
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })]
                                            }), (0,
                                            a.jsx)("input", {
                                                type: "text",
                                                className: g().universitySearchInput,
                                                placeholder: "Search",
                                                value: A,
                                                onChange: e => U(e.target.value)
                                            }), A && (0,
                                            a.jsx)("button", {
                                                type: "button",
                                                className: g().clearSearchBtn,
                                                onClick: () => U(""),
                                                "aria-label": "Clear search",
                                                children: (0,
                                                a.jsx)("svg", {
                                                    width: "16",
                                                    height: "16",
                                                    viewBox: "0 0 16 16",
                                                    fill: "none",
                                                    children: (0,
                                                    a.jsx)("path", {
                                                        d: "M12 4L4 12M4 4L12 12",
                                                        stroke: "#6B7280",
                                                        strokeWidth: "1.5",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round"
                                                    })
                                                })
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("div", {
                                        className: g().universityList,
                                        children: _["refine-university"].filter(e => e.label.toLowerCase().includes(A.toLowerCase())).map( (e, t) => {
                                            var r, l, n;
                                            let o = (null == k || null == (l = k.universitiesCount) || null == (r = l["".concat(I)]) ? void 0 : r[e.value]) || 0
                                              , i = (null == (n = v["refine-university"]) ? void 0 : n.includes(e.value)) || !1
                                              , s = e.value || e.id || "".concat(e.label, "-").concat(t);
                                            return (0,
                                            a.jsxs)("label", {
                                                className: g().checkboxItem,
                                                children: [(0,
                                                a.jsx)("input", {
                                                    type: "checkbox",
                                                    checked: i,
                                                    onChange: t => Q(e.value, t.target.checked)
                                                }), (0,
                                                a.jsx)("span", {
                                                    className: g().checkmark,
                                                    "aria-hidden": "true"
                                                }), (0,
                                                a.jsxs)("span", {
                                                    className: g().universityText,
                                                    children: [e.label, " (", o, ")"]
                                                })]
                                            }, s)
                                        }
                                        )
                                    })]
                                }) : (0,
                                a.jsx)("div", {
                                    className: g().noDataText,
                                    children: "No universities available"
                                })
                            })]
                        }), (0,
                        a.jsxs)("div", {
                            className: "".concat(g().filterGroup, " ").concat(g().programLevelFilterGroup),
                            children: [(0,
                            a.jsx)("h4", {
                                children: "Program Level"
                            }), m ? (0,
                            a.jsx)("div", {
                                className: g().loadingText,
                                children: "Loading program levels..."
                            }) : (0,
                            a.jsx)(a.Fragment, {
                                children: _["refine-program-level"] && _["refine-program-level"].length > 0 ? (0,
                                a.jsx)("div", {
                                    className: g().programLevelList,
                                    children: _["refine-program-level"].map(e => {
                                        var t, r, l;
                                        let n = (null == k || null == (r = k.programLevelsCount) || null == (t = r["".concat(I)]) ? void 0 : t[e.value]) || 0
                                          , o = (null == (l = v["refine-program-level"]) ? void 0 : l.includes(e.value)) || !1;
                                        return (0,
                                        a.jsxs)("label", {
                                            className: g().checkboxItem,
                                            children: [(0,
                                            a.jsx)("input", {
                                                type: "checkbox",
                                                checked: o,
                                                onChange: t => Y(e.value, t.target.checked)
                                            }), (0,
                                            a.jsx)("span", {
                                                className: g().checkmark,
                                                "aria-hidden": "true"
                                            }), (0,
                                            a.jsxs)("span", {
                                                className: g().checkboxText,
                                                children: [e.label, " (", n, ")"]
                                            })]
                                        }, e.value)
                                    }
                                    )
                                }) : (0,
                                a.jsx)("div", {
                                    className: g().noDataText,
                                    children: "No program levels available"
                                })
                            })]
                        }), (0,
                        a.jsxs)("div", {
                            className: "".concat(g().filterGroup, " ").concat(g().feeSliderFilterGroup),
                            children: [(0,
                            a.jsx)("h4", {
                                children: "Tuition Fees (as per Country's Currency)"
                            }), (0,
                            a.jsxs)("div", {
                                className: g().feeSlider,
                                children: [(0,
                                a.jsx)("input", {
                                    type: "text",
                                    id: "feesRange",
                                    name: "feesRange",
                                    value: (null == (t = v["refine-tuition-fee-min-max-values"]) ? void 0 : t["min-value"]) ? "".concat(null == (r = v["refine-tuition-fee-min-max-values"]) ? void 0 : r["min-value"], ";").concat(null == (l = v["refine-tuition-fee-min-max-values"]) ? void 0 : l["max-value"]) : "".concat(null == (n = _["refine-tuition-fee-min-max-values"]) ? void 0 : n["min-value"], ";").concat(null == (o = _["refine-tuition-fee-min-max-values"]) ? void 0 : o["max-value"]),
                                    ref: V,
                                    readOnly: !0,
                                    style: {
                                        display: "none"
                                    }
                                }), (0,
                                a.jsx)(f, {
                                    sliderRef: V,
                                    filterConfig: _,
                                    refineFilters: v,
                                    setRefineFilters: S,
                                    currentFeesRange: O,
                                    currencySymbol: H
                                }), (0,
                                a.jsxs)("label", {
                                    className: g().checkboxItem,
                                    children: [(0,
                                    a.jsx)("input", {
                                        type: "checkbox",
                                        "aria-describedby": "fee-above-100000-desc",
                                        onChange: q,
                                        checked: null == (s = v["refine-tuition-fee-min-max-values"]) ? void 0 : s.aboveMaxValue
                                    }), (0,
                                    a.jsx)("span", {
                                        className: g().checkmark,
                                        "aria-hidden": "true"
                                    }), (0,
                                    a.jsxs)("span", {
                                        className: g().checkboxText,
                                        children: ["Above ", Number((null == (d = _["refine-tuition-fee-min-max-values"]) ? void 0 : d["max-value"]) / 1e3), "K"]
                                    })]
                                })]
                            })]
                        })]
                    }), (0,
                    a.jsx)(eg, {
                        show: X,
                        onHide: () => J(!1),
                        onReset: () => {
                            S(e => ({
                                ...e,
                                "refine-program-level": null,
                                "refine-university": null,
                                "refine-tuition-fee-min-max-values": null
                            }))
                        }
                        ,
                        isLoadingFilters: m,
                        universitySearchQuery: A,
                        handleUniversitySearchChange: e => {
                            D(e.target.value)
                        }
                        ,
                        handleUniversityChange: Q,
                        onClearUniversitySearch: () => D(""),
                        handleProgramLevelChange: Y,
                        handleTuitionFeeAboveMaxChange: q,
                        currentFeesRange: O,
                        currencySymbol: H
                    })]
                }), (0,
                a.jsx)(ev, {
                    show: z,
                    onHide: () => K(!1),
                    onReset: Z,
                    token: c,
                    user: u,
                    partnerId: h,
                    isLoadingFilters: m,
                    roleInfo: p
                }), (0,
                a.jsx)(eC, {
                    showApplyConfirmationModal: y,
                    onHide: () => {
                        b(!1)
                    }
                    ,
                    modelMessage: j,
                    handleConfirmContinueClick: () => {
                        var e;
                        b(!1);
                        let t = null == G || null == (e = G.current) ? void 0 : e.getStudentEligibilityData();
                        t && (C(t),
                        w(M.Zf.ELIGIBLE),
                        (0,
                        N.NT)({
                            isStaffUser: P
                        }),
                        I || (F(!1),
                        L([]),
                        E([])),
                        z && K(!1))
                    }
                })]
            })
        }
        ;
        var eb = r(14199);
        let ej = e => {
            let {totalPages: t} = e
              , {currentPage: r, setCurrentPage: l} = (0,
            x.$)()
              , {userData: n} = (0,
            ex.n)()
              , o = (0,
            B.Xl)(null == n ? void 0 : n.userroles)
              , s = r > 1
              , d = r < t
              , c = (0,
            i.useMemo)( () => {
                if (!t || t < 1)
                    return [];
                if (t <= 5)
                    return Array.from({
                        length: t
                    }, (e, t) => t + 1);
                let e = []
                  , l = r > 3
                  , a = r < t - 2;
                e.push(1),
                l ? e.push("dots") : (e.push(2),
                e.push(3)),
                l && a ? (e.push(r - 1),
                e.push(r),
                e.push(r + 1)) : l && !a ? (e.push(t - 3),
                e.push(t - 2)) : !l && a && e.push(4),
                a ? e.push("dots") : e.push(t - 1),
                e.push(t);
                let n = new Set;
                return e.filter(e => {
                    let t = "number" == typeof e ? "n-".concat(e) : "dots";
                    return !n.has(t) && (n.add(t),
                    !0)
                }
                )
            }
            , [r, t]);
            return (0,
            a.jsxs)("div", {
                className: p().pagination,
                children: [(0,
                a.jsx)("button", {
                    className: "".concat(p().pageBtn, " ").concat(p().arrowBtn),
                    disabled: !s,
                    "aria-label": "Previous page",
                    onClick: () => {
                        s && (l(r - 1),
                        (0,
                        N.NT)({
                            isStaffUser: o
                        }))
                    }
                    ,
                    children: (0,
                    a.jsx)("svg", {
                        width: "25",
                        height: "24",
                        viewBox: "0 0 25 24",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0,
                        a.jsx)("path", {
                            d: "M15.5 6L9.5 12L15.5 18",
                            stroke: s ? "var(--button-color-1)" : "#939393",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                }), c.map( (e, t) => {
                    if ("dots" === e)
                        return (0,
                        a.jsx)("span", {
                            className: p().pageDots,
                            children: "..."
                        }, "dots-".concat(t));
                    let n = r === e;
                    return (0,
                    a.jsx)("button", {
                        onClick: () => {
                            n || (l(e),
                            (0,
                            N.NT)({
                                isStaffUser: o
                            }))
                        }
                        ,
                        className: "".concat(p().pageBtn, " ").concat(n ? p().active : ""),
                        "aria-current": n ? "page" : void 0,
                        "aria-label": "Page ".concat(e),
                        disabled: n,
                        children: e
                    }, e)
                }
                ), (0,
                a.jsx)("button", {
                    className: "".concat(p().pageBtn, " ").concat(p().arrowBtn),
                    disabled: !d,
                    "aria-label": "Next page",
                    onClick: () => {
                        d && (l(r + 1),
                        (0,
                        N.NT)({
                            isStaffUser: o
                        }))
                    }
                    ,
                    children: (0,
                    a.jsx)("svg", {
                        width: "25",
                        height: "24",
                        viewBox: "0 0 25 24",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0,
                        a.jsx)("path", {
                            d: "M9.5 18L15.5 12L9.5 6",
                            stroke: d ? "var(--button-color-1)" : "#939393",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                })]
            })
        }
        ;
        var ew = r(51044)
          , eN = r.n(ew);
        let eM = () => (0,
        a.jsxs)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            children: [(0,
            a.jsx)("path", {
                d: "M18 6L6 18",
                stroke: "#3B3B3B",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }), (0,
            a.jsx)("path", {
                d: "M6 6L18 18",
                stroke: "#3B3B3B",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })]
        })
          , eI = () => (0,
        a.jsxs)("svg", {
            width: "24",
            height: "24",
            viewBox: "0 0 29 29",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [(0,
            a.jsx)("path", {
                d: "M12.719 5.64688L1.426 24.5003C1.193 24.9035 1.07 25.3607 1.068 25.8263C1.067 26.2919 1.188 26.7498 1.418 27.1543C1.649 27.5588 1.981 27.8959 2.383 28.1321C2.784 28.3682 3.24 28.4952 3.706 28.5003H26.292C26.758 28.4952 27.214 28.3682 27.615 28.1321C28.017 27.8959 28.349 27.5588 28.58 27.1543C28.81 26.7498 28.931 26.2919 28.93 25.8263C28.928 25.3607 28.805 24.9035 28.572 24.5003L17.279 5.64688C17.041 5.25508 16.707 4.93108 16.307 4.70628C15.908 4.48138 15.457 4.36328 14.999 4.36328C14.541 4.36328 14.09 4.48138 13.691 4.70628C13.291 4.93108 12.957 5.25508 12.719 5.64688Z",
                stroke: "white",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }), (0,
            a.jsx)("path", {
                d: "M15 12.5V17.8333",
                stroke: "white",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }), (0,
            a.jsx)("path", {
                d: "M15 23.167H15.013",
                stroke: "white",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })]
        })
          , eF = e => {
            let {show: t, onHide: r, programs: l=[], onClearAll: n, onRemoveProgram: o, onSelectFields: s, onDownloadAll: d, isCompareClicked: c, onCompare: u} = e
              , [h,m] = (0,
            i.useState)("");
            return (0,
            a.jsxs)(ek.A, {
                show: t,
                onHide: r,
                modalTitle: (0,
                a.jsxs)("div", {
                    className: eN().modalHeaderWrapper,
                    children: [(0,
                    a.jsx)("span", {
                        className: eN().modalTitle,
                        children: c ? "Please select upto 5 programs to compare" : "Download Selected Programs"
                    }), (0,
                    a.jsxs)("div", {
                        className: eN().headerActions,
                        children: [d && (0,
                        a.jsxs)("button", {
                            className: eN().downloadAllLink,
                            onClick: d,
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "16",
                                height: "16",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5",
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M5.82812 8.33203L9.99479 12.4987L14.1615 8.33203",
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 12.5V2.5",
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: "Download All"
                            })]
                        }), (0,
                        a.jsx)("button", {
                            className: eN().closeButton,
                            onClick: r,
                            "aria-label": "Close",
                            type: "button",
                            children: (0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M18 6L6 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M6 6L18 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })]
                    })]
                }),
                stylesForModalDialog: "".concat(eN().dialog, " ").concat(c ? eN().compareModal : ""),
                stylesForModalTitle: eN().modalHeader,
                stylesForModalBody: eN().modalBody,
                stylesForCrossIcon: eN().hiddenCloseButton,
                modalFooter: (0,
                a.jsx)("div", {
                    className: "".concat(eN().footer, " ").concat(c ? eN().compareFooter : ""),
                    children: c ? (0,
                    a.jsx)("button", {
                        className: "".concat(eN().primaryBtn, " ").concat(eN().compareBtn),
                        onClick: u,
                        children: "Compare"
                    }) : (0,
                    a.jsxs)(a.Fragment, {
                        children: [(0,
                        a.jsx)("button", {
                            className: eN().clearBtn,
                            onClick: n,
                            children: "Clear All"
                        }), (0,
                        a.jsx)("button", {
                            className: eN().primaryBtn,
                            onClick: s,
                            children: "Select Fields"
                        })]
                    })
                }),
                stylesModalFooter: "".concat(eN().modalFooterClass, " ").concat(c ? eN().compareModalFooter : ""),
                children: [(0,
                a.jsx)("div", {
                    className: eN().programList,
                    children: 0 === l.length ? (0,
                    a.jsx)("p", {
                        className: eN().emptyText,
                        children: "No programs selected."
                    }) : l.map( (e, t) => (0,
                    a.jsxs)("div", {
                        className: eN().programRow,
                        children: [(0,
                        a.jsxs)("div", {
                            className: eN().leftSide,
                            children: [(0,
                            a.jsxs)("div", {
                                className: eN().programInfo,
                                children: [(0,
                                a.jsxs)("span", {
                                    className: eN().index,
                                    children: [t + 1, "."]
                                }), (0,
                                a.jsx)("span", {
                                    className: eN().programName,
                                    children: e.name
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: eN().programDetails,
                                children: [(0,
                                a.jsxs)("div", {
                                    className: eN().detailItem,
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: eN().iconWrapper,
                                        children: (0,
                                        a.jsxs)("svg", {
                                            width: "32",
                                            height: "32",
                                            viewBox: "0 0 32 32",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            children: [(0,
                                            a.jsx)("rect", {
                                                width: "32",
                                                height: "32",
                                                rx: "16",
                                                fill: "#E4ECFD"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M15.5189 8.92346C15.8032 8.75469 16.1955 8.75468 16.4798 8.92344L21.1787 11.7123C22.3997 12.4371 21.7478 13.9667 20.2178 13.9667H11.7814C10.2515 13.9667 9.59947 12.4371 10.8205 11.7124L15.5189 8.92346Z",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5"
                                            }), (0,
                                            a.jsx)("line", {
                                                x1: "10.9336",
                                                y1: "22.4453",
                                                x2: "21.058",
                                                y2: "22.4453",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M12.1289 15.875V20.6812M17.2987 20.6812V15.875M19.8836 20.6812V15.875M14.7138 20.6812V15.875",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round"
                                            }), (0,
                                            a.jsx)("circle", {
                                                cx: "15.9985",
                                                cy: "11.7875",
                                                r: "0.795352",
                                                fill: "var(--button-color-1)"
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("span", {
                                        className: eN().detailText,
                                        children: e.universityName
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: eN().detailItem,
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: eN().iconWrapper,
                                        children: (0,
                                        a.jsxs)("svg", {
                                            width: "32",
                                            height: "32",
                                            viewBox: "0 0 32 32",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            children: [(0,
                                            a.jsx)("rect", {
                                                width: "32",
                                                height: "32",
                                                rx: "16",
                                                fill: "#E4ECFD"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M10.668 18.0026C10.668 18.0026 11.3346 17.3359 13.3346 17.3359C15.3346 17.3359 16.668 18.6693 18.668 18.6693C20.668 18.6693 21.3346 18.0026 21.3346 18.0026V10.0026C21.3346 10.0026 20.668 10.6693 18.668 10.6693C16.668 10.6693 15.3346 9.33594 13.3346 9.33594C11.3346 9.33594 10.668 10.0026 10.668 10.0026V18.0026Z",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M10.668 22.6667V18",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("span", {
                                        className: eN().detailText,
                                        children: e.country
                                    })]
                                })]
                            })]
                        }), (0,
                        a.jsx)("div", {
                            className: eN().rightSide,
                            children: (0,
                            a.jsxs)("button", {
                                className: eN().removeButton,
                                onClick: () => (e => {
                                    if (c && l.length <= 2)
                                        return void m("At least 2 courses are required to compare.");
                                    o(e)
                                }
                                )(e.id),
                                "aria-label": "Remove program",
                                type: "button",
                                children: [(0,
                                a.jsxs)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 20 20",
                                    fill: "none",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M2.5 5H4.16667H17.5",
                                        stroke: "#FF1A2F",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M15.8346 4.99935V16.666C15.8346 17.108 15.659 17.532 15.3465 17.8445C15.0339 18.1571 14.61 18.3327 14.168 18.3327H5.83464C5.39261 18.3327 4.96868 18.1571 4.65612 17.8445C4.34356 17.532 4.16797 17.108 4.16797 16.666V4.99935M6.66797 4.99935V3.33268C6.66797 2.89065 6.84356 2.46673 7.15612 2.15417C7.46869 1.84161 7.89261 1.66602 8.33464 1.66602H11.668C12.11 1.66602 12.5339 1.84161 12.8465 2.15417C13.159 2.46673 13.3346 2.89065 13.3346 3.33268V4.99935",
                                        stroke: "#FF1A2F",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                }), "Remove"]
                            })
                        })]
                    }, e.id || t))
                }), h && (0,
                a.jsx)(S.A, {
                    show: !!h,
                    onHide: () => m(""),
                    isCrossBtnPresent: !0,
                    stylesForModalDialog: eN().errorModal,
                    stylesForModalTitle: eN().errorModalHeader,
                    modalBodyClass: eN().errorModalBody,
                    className: eN().errorPopupWrapper,
                    backdropClassName: eN().errorPopupBackdrop,
                    customCrossIcon: (0,
                    a.jsxs)("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "24",
                        height: "24",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0,
                        a.jsx)("path", {
                            d: "M18 6L6 18",
                            stroke: "#3B3B3B",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0,
                        a.jsx)("path", {
                            d: "M6 6L18 18",
                            stroke: "#3B3B3B",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    }),
                    children: (0,
                    a.jsxs)("div", {
                        className: eN().errorContent,
                        children: [(0,
                        a.jsx)("div", {
                            className: eN().errorIconWrapper,
                            children: (0,
                            a.jsx)("div", {
                                className: eN().errorIcon,
                                children: (0,
                                a.jsx)(eI, {})
                            })
                        }), (0,
                        a.jsx)("h4", {
                            className: eN().errorTitle,
                            children: "Minimum Required"
                        }), (0,
                        a.jsx)("p", {
                            className: eN().errorMessage,
                            children: h
                        }), (0,
                        a.jsx)("button", {
                            className: eN().errorButton,
                            onClick: () => m(""),
                            children: "Okay"
                        })]
                    })
                })]
            })
        }
        ;
        var eL = r(89524)
          , eB = r.n(eL)
          , eE = r(98143);
        let eP = e => {
            let {show: t, onHide: r, courses: l=[], accessToken: n, user: o} = e
              , {searchConfig: s, baseFilterData: d} = (0,
            x.$)()
              , c = {
                Authorization: "Bearer ".concat(n),
                "x-userid": (0,
                B.F6)(o)
            }
              , u = (0,
            i.useMemo)( () => {
                var e;
                let t = null != (e = null == s ? void 0 : s["share-shortlist-courses-fields"]) ? e : [];
                return Array.isArray(t) ? t.map(e => ({
                    label: e.label,
                    value: e.value
                })) : []
            }
            , [s])
              , [h,m] = (0,
            i.useState)([])
              , [p,_] = (0,
            i.useState)(!1)
              , v = () => m([])
              , g = async () => {
                if (h.length) {
                    _(!0);
                    try {
                        let e = await D(c, {
                            courseFields: h,
                            courseIds: l,
                            intakeYear: Number(null == d ? void 0 : d.year)
                        })
                          , t = document.createElement("a");
                        t.href = e,
                        t.download = "CourseFinder.xlsx",
                        document.body.appendChild(t),
                        t.click(),
                        t.remove()
                    } catch (e) {
                        console.error("Download error:", e)
                    } finally {
                        r(),
                        _(!1),
                        m([])
                    }
                }
            }
              , f = (0,
            i.useMemo)( () => {
                let e = Math.ceil(u.length / 3);
                return [u.slice(0, e), u.slice(e, 2 * e), u.slice(2 * e)]
            }
            , [u]);
            return (0,
            a.jsxs)("div", {
                className: eB().downloadTop,
                children: [p && (0,
                a.jsx)("div", {
                    className: eB().loaderOverlay,
                    children: (0,
                    a.jsx)(eE.A, {})
                }), (0,
                a.jsx)(ek.A, {
                    show: t,
                    onHide: r,
                    modalTitle: (0,
                    a.jsxs)("div", {
                        className: eB().modalHeaderWrapper,
                        children: [(0,
                        a.jsx)("span", {
                            children: "Select Fields to Download"
                        }), (0,
                        a.jsx)("button", {
                            className: eB().closeButton,
                            onClick: () => {
                                v(),
                                r()
                            }
                            ,
                            "aria-label": "Close",
                            children: (0,
                            a.jsxs)("svg", {
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M18 6L6 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M6 6L18 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })]
                    }),
                    stylesForModalDialog: eB().dialog,
                    stylesForModalTitle: eB().modalHeader,
                    modalTitleClass: eB().modalTitleClass,
                    stylesForModalClass: eB().modalClass,
                    stylesForModalBody: eB().modalBody,
                    stylesForModalBackdrop: eB().modalBackdrop,
                    stylesForCrossIcon: eB().hiddenCloseButton,
                    stylesModalFooter: eB().modalFooter,
                    modalFooter: (0,
                    a.jsxs)("div", {
                        className: eB().footer,
                        children: [(0,
                        a.jsx)("button", {
                            className: eB().clearBtn,
                            onClick: v,
                            children: "Remove All"
                        }), (0,
                        a.jsxs)("div", {
                            className: eB().footerRight,
                            children: [(0,
                            a.jsx)("button", {
                                className: eB().clearBtn,
                                onClick: () => m(u.map(e => e.value)),
                                children: "Select All"
                            }), (0,
                            a.jsx)("button", {
                                className: eB().primaryBtn,
                                onClick: g,
                                disabled: !h.length || p,
                                children: p ? "Downloading..." : (0,
                                a.jsxs)(a.Fragment, {
                                    children: ["Download to Excel", (0,
                                    a.jsxs)("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        width: "20",
                                        height: "20",
                                        viewBox: "0 0 20 20",
                                        fill: "none",
                                        children: [(0,
                                        a.jsx)("path", {
                                            d: "M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5",
                                            stroke: "white",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M5.83203 8.33594L9.9987 12.5026L14.1654 8.33594",
                                            stroke: "white",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M10 12.5V2.5",
                                            stroke: "white",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })]
                                    })]
                                })
                            })]
                        })]
                    }),
                    children: (0,
                    a.jsx)("div", {
                        className: eB().columnsWrapper,
                        children: f.map( (e, t) => (0,
                        a.jsx)("div", {
                            className: "".concat(eB().column, " ").concat(t < 2 ? eB().withDivider : ""),
                            children: e.map( (e, t) => (0,
                            a.jsxs)("label", {
                                className: eB().checkboxLabel,
                                children: [(0,
                                a.jsx)("input", {
                                    type: "checkbox",
                                    checked: h.includes(e.value),
                                    onChange: () => (e => {
                                        m(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
                                    }
                                    )(e.value)
                                }), e.label]
                            }, t))
                        }, t))
                    })
                })]
            })
        }
        ;
        var eT = r(35113)
          , eR = r.n(eT);
        let eA = e => {
            let {selectedCount: t, onDeselectAll: r, onCompare: l, onApply: n, onDownload: o, onDownloadTop25: s, isApplyShow: d, isDisabledDownloadTop25: c=!1, isDisabledApply: u=!1, isDisabledDownload: h=!1, isDisabledCompare: m=!1, isShareWithPartnerShow: p=!1, onShareWithPartner: _, isStaff: v, isSearchResultsInView: g=!0, barWidth: f, isSearchResultsVisible: S} = e
              , {isAdvancedSearchVisible: k} = (0,
            x.$)();
            if (t < 0)
                return null;
            let C = (0,
            i.useMemo)( () => t > 0, [t])
              , y = (e, t, r) => t && r ? (0,
            a.jsx)(eu, {
                content: r,
                placement: "top",
                tooltipClassName: "bottom-action-bar-tooltip",
                offset: [0, 24],
                children: (0,
                a.jsx)("span", {
                    className: eR().tooltipWrapper,
                    children: e
                })
            }) : e;
            return (0,
            a.jsx)("div", {
                className: "".concat(eR().bottomActionBarContainer, " ").concat(!k && g && S ? "" : eR().bottomActionBarContainerHidden),
                style: f ? {
                    width: "".concat(f, "px")
                } : void 0,
                children: (0,
                a.jsx)("div", {
                    className: eR().bottomActionBarWrapper,
                    children: (0,
                    a.jsxs)("div", {
                        className: "".concat(eR().bottomActionBar),
                        style: f && f - 24 < 763 ? {
                            minWidth: "".concat(f - 24, "px")
                        } : void 0,
                        children: [(0,
                        a.jsx)("div", {
                            className: eR().leftSection,
                            children: (0,
                            a.jsxs)("span", {
                                className: eR().selectedCount,
                                children: [t, " Programs selected"]
                            })
                        }), (0,
                        a.jsxs)("button", {
                            className: "".concat(eR().linkBtn, " ").concat(C ? "" : eR().disabledBtn),
                            onClick: r,
                            disabled: !C,
                            children: [(0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M15 5L5 15",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M5 5L15 15",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: "Deselect All"
                            })]
                        }), y((0,
                        a.jsxs)("button", {
                            className: "".concat(eR().actionBtn, " ").concat(m ? eR().disabledBtn : ""),
                            onClick: l,
                            disabled: m,
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsxs)("g", {
                                    clipPath: "url(#clip0_16691_3171)",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M1.67188 6.66797V2.91797C1.67188 2.58645 1.80357 2.26851 2.03799 2.03409C2.27241 1.79966 2.59035 1.66797 2.92188 1.66797H7.29688L11.6719 6.04297V12.918C11.6719 13.2495 11.5402 13.5674 11.3058 13.8019C11.0713 14.0363 10.7534 14.168 10.4219 14.168H2.92188C2.59035 14.168 2.27241 14.0363 2.03799 13.8019C1.80357 13.5674 1.67188 13.2495 1.67188 12.918V11.668",
                                        stroke: "white",
                                        strokeWidth: "1.52",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M7.29688 1.66797V6.04297H11.6719",
                                        stroke: "white",
                                        strokeWidth: "1.52",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M1.67188 9.16797L6.67187 9.16797",
                                        stroke: "white",
                                        strokeWidth: "1.52",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M4.79688 7.29297L6.67187 9.16797L4.79688 11.043",
                                        stroke: "white",
                                        strokeWidth: "1.52",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M13.9531 5.83203L18.3281 10.207V11.7695M8.32812 15.832V17.082C8.32812 17.4136 8.45982 17.7315 8.69424 17.9659C8.92866 18.2003 9.2466 18.332 9.57812 18.332H17.0781C17.4096 18.332 17.7276 18.2003 17.962 17.9659C18.1964 17.7315 18.3281 17.4136 18.3281 17.082V15.832",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M13.9531 5.83203V10.207H18.3281",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M18.3281 13.957L13.3281 13.957",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M15.2031 12.082L13.3281 13.957L15.2031 15.832",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                }), (0,
                                a.jsx)("defs", {
                                    children: (0,
                                    a.jsx)("clipPath", {
                                        id: "clip0_16691_3171",
                                        children: (0,
                                        a.jsx)("rect", {
                                            width: "20",
                                            height: "20",
                                            fill: "white"
                                        })
                                    })
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: "Compare"
                            })]
                        }), m, t < 2 ? "Please select at least 2 Programs to Compare." : t > 5 ? "You can compare up to 5 programs." : ""), d && y((0,
                        a.jsxs)("button", {
                            className: "".concat(eR().primaryBtn, " ").concat(u ? eR().disabledBtn : ""),
                            onClick: n,
                            disabled: u,
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M13.3281 17.5V15.8333C13.3281 14.9493 12.9769 14.1014 12.3518 13.4763C11.7267 12.8512 10.8788 12.5 9.99479 12.5H4.16146C3.2774 12.5 2.42956 12.8512 1.80444 13.4763C1.17931 14.1014 0.828125 14.9493 0.828125 15.8333V17.5",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M7.08333 9.16667C8.92428 9.16667 10.4167 7.67428 10.4167 5.83333C10.4167 3.99238 8.92428 2.5 7.08333 2.5C5.24238 2.5 3.75 3.99238 3.75 5.83333C3.75 7.67428 5.24238 9.16667 7.08333 9.16667Z",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M14.1719 9.16667L15.8385 10.8333L19.1719 7.5",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: "Apply"
                            })]
                        }), u, "Please select at least 1 Program to Apply."), y((0,
                        a.jsxs)("button", {
                            className: "".concat(eR().actionBtn, " ").concat(h ? eR().disabledBtn : ""),
                            onClick: o,
                            disabled: h,
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M5.82812 8.33203L9.99479 12.4987L14.1615 8.33203",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 12.5V2.5",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: "Download"
                            })]
                        }), h, v ? "Please apply Eligibility and select Programs to Download." : "Please select at least 1 Program to Download."), y((0,
                        a.jsxs)("button", {
                            className: "".concat(eR().actionBtn, " ").concat(c ? eR().disabledBtn : ""),
                            onClick: s,
                            disabled: c,
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsx)("mask", {
                                    id: "mask0_17071_3237",
                                    style: {
                                        maskType: "alpha"
                                    },
                                    maskUnits: "userSpaceOnUse",
                                    x: "0",
                                    y: "0",
                                    width: "20",
                                    height: "20",
                                    children: (0,
                                    a.jsx)("rect", {
                                        width: "20",
                                        height: "20",
                                        fill: "#D9D9D9"
                                    })
                                }), (0,
                                a.jsx)("g", {
                                    mask: "url(#mask0_17071_3237)",
                                    children: (0,
                                    a.jsx)("path", {
                                        d: "M14.3743 14.8381L13.2637 13.7275C13.1483 13.6122 13.0046 13.5546 12.8327 13.5546C12.6607 13.5546 12.5171 13.6122 12.4016 13.7275C12.2862 13.8429 12.2285 13.9884 12.2285 14.164C12.2285 14.3395 12.2862 14.4841 12.4016 14.5977L14.4721 16.6763C14.6228 16.8269 14.7985 16.9023 14.9993 16.9023C15.2002 16.9023 15.3759 16.8269 15.5266 16.6763L17.6052 14.5977C17.7205 14.4841 17.7781 14.3395 17.7781 14.164C17.7781 13.9884 17.7205 13.8429 17.6052 13.7275C17.4898 13.6122 17.3443 13.5546 17.1687 13.5546C16.9932 13.5546 16.8486 13.6122 16.735 13.7275L15.6243 14.8381V11.6875C15.6243 11.5104 15.5644 11.362 15.4446 11.2423C15.3247 11.1224 15.1762 11.0625 14.9991 11.0625C14.8219 11.0625 14.6735 11.1224 14.5539 11.2423C14.4342 11.362 14.3743 11.5104 14.3743 11.6875V14.8381ZM12.4993 18.5417H17.4993C17.6764 18.5417 17.8248 18.6016 17.9446 18.7215C18.0644 18.8413 18.1243 18.9898 18.1243 19.1669C18.1243 19.3441 18.0644 19.4925 17.9446 19.6121C17.8248 19.7318 17.6764 19.7917 17.4993 19.7917H12.4993C12.3223 19.7917 12.1739 19.7317 12.0541 19.6119C11.9343 19.492 11.8743 19.3435 11.8743 19.1665C11.8743 18.9892 11.9343 18.8408 12.0541 18.7212C12.1739 18.6015 12.3223 18.5417 12.4993 18.5417ZM5.04747 16.4583C4.6372 16.4583 4.28359 16.3098 3.98664 16.0127C3.68956 15.7158 3.54102 15.3622 3.54102 14.9519V3.38146C3.54102 2.97118 3.68956 2.61757 3.98664 2.32063C4.28359 2.02354 4.6372 1.875 5.04747 1.875H10.2093C10.4125 1.875 10.6062 1.91403 10.7904 1.99208C10.9746 2.07 11.135 2.17736 11.2718 2.31417L15.1852 6.2275C15.322 6.36431 15.4293 6.52479 15.5073 6.70896C15.5853 6.89313 15.6243 7.08681 15.6243 7.29V8.61063C15.6243 8.78771 15.5644 8.93611 15.4446 9.05583C15.3247 9.17569 15.1762 9.23563 14.9991 9.23563C14.8219 9.23563 14.6735 9.17569 14.5539 9.05583C14.4342 8.93611 14.3743 8.78771 14.3743 8.61063V7.29167H11.3375C11.0237 7.29167 10.757 7.18181 10.5373 6.96208C10.3175 6.74236 10.2077 6.47563 10.2077 6.16188V3.125H5.04747C4.98331 3.125 4.92456 3.15174 4.87122 3.20521C4.81775 3.25854 4.79102 3.31729 4.79102 3.38146V14.9519C4.79102 15.016 4.81775 15.0748 4.87122 15.1281C4.92456 15.1816 4.98331 15.2083 5.04747 15.2083H9.42247C9.59956 15.2083 9.74796 15.2683 9.86768 15.3881C9.98754 15.508 10.0475 15.6565 10.0475 15.8335C10.0475 16.0108 9.98754 16.1592 9.86768 16.2787C9.74796 16.3985 9.59956 16.4583 9.42247 16.4583H5.04747Z",
                                        fill: "white"
                                    })
                                })]
                            }), (0,
                            a.jsx)("span", {
                                children: v ? "Download All" : "Download Top 25"
                            })]
                        }), c, v ? "Please apply Eligibility to download Programs." : "Available only for open and eligible courses"), p && y((0,
                        a.jsxs)("button", {
                            className: "".concat(eR().actionBtn, " ").concat(C ? "" : eR().disabledBtn),
                            onClick: _,
                            disabled: !C,
                            children: [(0,
                            a.jsx)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 15 16",
                                fill: "none",
                                children: (0,
                                a.jsx)("path", {
                                    d: "M11.9212 15.8333C11.2975 15.8333 10.7679 15.6152 10.3325 15.179C9.89722 14.7427 9.67958 14.213 9.67958 13.5898C9.67958 13.5065 9.7084 13.304 9.76604 12.9823L3.83979 9.49354C3.63896 9.70187 3.40035 9.86507 3.12396 9.98313C2.84757 10.1012 2.55146 10.1602 2.23563 10.1602C1.61465 10.1602 1.08681 9.94118 0.652083 9.50313C0.217361 9.06507 0 8.53625 0 7.91667C0 7.29708 0.217361 6.76826 0.652083 6.33021C1.08681 5.89215 1.61465 5.67313 2.23563 5.67313C2.55146 5.67313 2.84757 5.73215 3.12396 5.85021C3.40035 5.96826 3.63896 6.13146 3.83979 6.33979L9.76604 2.85896C9.73299 2.75646 9.71028 2.65604 9.69792 2.55771C9.68569 2.45938 9.67958 2.35465 9.67958 2.24354C9.67958 1.62035 9.89785 1.09062 10.3344 0.654374C10.771 0.218124 11.3013 0 11.925 0C12.5488 0 13.0783 0.218333 13.5135 0.655C13.949 1.09153 14.1667 1.62167 14.1667 2.24542C14.1667 2.86917 13.9485 3.39875 13.5123 3.83417C13.076 4.26944 12.5463 4.48708 11.9231 4.48708C11.6058 4.48708 11.3106 4.42674 11.0377 4.30604C10.7647 4.18535 10.5277 4.02083 10.3269 3.8125L4.40063 7.30125C4.43368 7.40389 4.45639 7.50431 4.46875 7.6025C4.48097 7.70083 4.48708 7.80556 4.48708 7.91667C4.48708 8.02778 4.48097 8.1325 4.46875 8.23083C4.45639 8.32903 4.43368 8.42944 4.40063 8.53208L10.3269 12.0208C10.5277 11.8125 10.7647 11.648 11.0377 11.5273C11.3106 11.4066 11.6058 11.3463 11.9231 11.3463C12.5463 11.3463 13.076 11.5645 13.5123 12.001C13.9485 12.4377 14.1667 12.9679 14.1667 13.5917C14.1667 14.2154 13.9483 14.7449 13.5117 15.1802C13.0751 15.6156 12.545 15.8333 11.9212 15.8333ZM11.9231 14.5833C12.2047 14.5833 12.4406 14.4881 12.631 14.2977C12.8215 14.1073 12.9167 13.8713 12.9167 13.5898C12.9167 13.3083 12.8215 13.0723 12.631 12.8819C12.4406 12.6913 12.2047 12.596 11.9231 12.596C11.6416 12.596 11.4056 12.6913 11.2152 12.8819C11.0247 13.0723 10.9294 13.3083 10.9294 13.5898C10.9294 13.8713 11.0247 14.1073 11.2152 14.2977C11.4056 14.4881 11.6416 14.5833 11.9231 14.5833ZM2.23563 8.91021C2.51938 8.91021 2.75722 8.815 2.94917 8.62458C3.14125 8.43417 3.23729 8.19819 3.23729 7.91667C3.23729 7.63514 3.14125 7.39917 2.94917 7.20875C2.75722 7.01833 2.51938 6.92312 2.23563 6.92312C1.95632 6.92312 1.72222 7.01833 1.53333 7.20875C1.34444 7.39917 1.25 7.63514 1.25 7.91667C1.25 8.19819 1.34444 8.43417 1.53333 8.62458C1.72222 8.815 1.95632 8.91021 2.23563 8.91021ZM11.9231 3.23729C12.2047 3.23729 12.4406 3.14201 12.631 2.95146C12.8215 2.76104 12.9167 2.52507 12.9167 2.24354C12.9167 1.96201 12.8215 1.72604 12.631 1.53563C12.4406 1.34521 12.2047 1.25 11.9231 1.25C11.6416 1.25 11.4056 1.34521 11.2152 1.53563C11.0247 1.72604 10.9294 1.96201 10.9294 2.24354C10.9294 2.52507 11.0247 2.76104 11.2152 2.95146C11.4056 3.14201 11.6416 3.23729 11.9231 3.23729Z",
                                    fill: "white"
                                })
                            }), (0,
                            a.jsx)("span", {
                                children: "Share with Partner"
                            })]
                        }), !C)]
                    })
                })
            })
        }
        ;
        var eD = r(76307)
          , eO = r(93617)
          , eW = r.n(eO);
        let eH = {
            isOpen: !1,
            alertState: "",
            alertMessage: "",
            title: ""
        }
          , eV = e => {
            let {show: t, onHide: r, programId: n, headerObject: o} = e
              , [s,d] = (0,
            i.useState)("")
              , [c,u] = (0,
            i.useState)(!1)
              , [h,m] = (0,
            i.useState)(eH);
            (0,
            i.useEffect)( () => () => {
                l && clearTimeout(l)
            }
            , [t]);
            let p = () => {
                m(eH)
            }
              , _ = async e => {
                if (e.preventDefault(),
                s.trim()) {
                    u(!0);
                    try {
                        await U(o, {
                            course_id: n,
                            feedbackText: s.trim()
                        }),
                        m({
                            isOpen: !0,
                            alertState: "success",
                            alertMessage: "Your message has been submitted successfully. Our team will review and correct it soon!",
                            title: "Success!"
                        }),
                        l = setTimeout( () => {
                            p()
                        }
                        , 1e4),
                        v()
                    } catch (e) {
                        console.error("Error submitting issue report:", e),
                        m({
                            isOpen: !0,
                            alertState: "error",
                            alertMessage: "Failed to submit your message. Please try again.",
                            title: "Error"
                        })
                    } finally {
                        u(!1)
                    }
                }
            }
              , v = () => {
                d(""),
                r()
            }
            ;
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsx)(ek.A, {
                    show: t,
                    onHide: v,
                    modalTitle: (0,
                    a.jsxs)("div", {
                        className: eW().modalHeaderWrapper,
                        children: [(0,
                        a.jsx)("span", {
                            children: "Found Something Wrong?"
                        }), (0,
                        a.jsx)("button", {
                            className: eW().closeButton,
                            onClick: v,
                            "aria-label": "Close",
                            type: "button",
                            children: (0,
                            a.jsxs)("svg", {
                                width: "24",
                                height: "24",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M18 6L6 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M6 6L18 18",
                                    stroke: "#3B3B3B",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })]
                    }),
                    stylesForModalClass: eW().modalClass,
                    stylesForModalBody: eW().modalBody,
                    stylesForModalTitle: eW().modalHeader,
                    modalTitleClass: eW().modalTitleClass,
                    stylesForCrossIcon: eW().hiddenCloseButton,
                    stylesForModalBackdrop: eW().modalBackdrop,
                    stylesForModalDialog: eW().modalDialog,
                    modalFooter: (0,
                    a.jsx)("div", {
                        className: eW().modalFooter,
                        children: (0,
                        a.jsx)("button", {
                            type: "button",
                            className: eW().submitButton,
                            onClick: _,
                            disabled: !s.trim() || c,
                            children: "Submit"
                        })
                    }),
                    stylesModalFooter: eW().modalFooterClass,
                    children: (0,
                    a.jsxs)("div", {
                        className: eW().modalContent,
                        children: [(0,
                        a.jsx)("p", {
                            className: eW().descriptionText,
                            children: "Please provide the details for why you think the course/ University information is wrong and our team will correct it out!"
                        }), (0,
                        a.jsx)("form", {
                            onSubmit: _,
                            children: (0,
                            a.jsxs)("div", {
                                className: eW().formGroup,
                                children: [(0,
                                a.jsx)("label", {
                                    className: eW().label,
                                    children: "Provide Details*"
                                }), (0,
                                a.jsx)("textarea", {
                                    className: eW().textarea,
                                    value: s,
                                    onChange: e => d(e.target.value),
                                    placeholder: "Enter details",
                                    rows: 4,
                                    required: !0
                                })]
                            })
                        })]
                    })
                }), (0,
                a.jsx)(eD.A, {
                    isOpen: h.isOpen,
                    actionState: h.alertState,
                    message: h.alertMessage,
                    title: h.title,
                    confirmAction: () => {
                        "success" === h.alertState && (d(""),
                        r()),
                        p()
                    }
                })]
            })
        }
        ;
        var eG = r(722)
          , eq = r.n(eG);
        let eU = [{
            key: "name",
            label: "Program Name:"
        }, {
            key: "university",
            label: "University Details:"
        }, {
            key: "url",
            label: "Website URL:"
        }, {
            key: "location",
            label: "Country:"
        }, {
            key: "program-level",
            label: "Program Level:"
        }, {
            key: "duration",
            label: "Duration:"
        }, {
            key: "intakes",
            label: "Intakes:"
        }, {
            key: "test-requirements",
            label: "Standardized Requirements:"
        }, {
            key: "application-deadline",
            label: "Application Deadline:"
        }, {
            key: "application-fee",
            label: "Application Fee:"
        }, {
            key: "tuition-fee",
            label: "Program Tuition Fees:"
        }, {
            key: "scholarship",
            label: "Scholarship:"
        }]
          , eQ = e => {
            let {show: t, onHide: r, programs: l, accessToken: n, user: o, className: s} = e
              , [d,c] = (0,
            i.useState)([])
              , [u,h] = (0,
            i.useState)(!1)
              , m = {
                Authorization: "Bearer ".concat(n),
                "x-userid": (0,
                B.F6)(o)
            };
            (0,
            i.useEffect)( () => {
                t && (null == l ? void 0 : l.length) && p()
            }
            , [t, l]);
            let p = async () => {
                try {
                    h(!0);
                    let e = await W(m, {
                        courseIds: l
                    });
                    c(e.data)
                } catch (e) {
                    console.error("Error fetching program details:", e),
                    c([])
                } finally {
                    h(!1)
                }
            }
              , _ = async () => {
                try {
                    let e = await O(m, {
                        courseIds: l
                    });
                    (0,
                    B.Yp)(e, "Coursefinder Compare Courses.xlsx")
                } catch (e) {
                    console.error("Error downloading compare programs:", e)
                } finally {
                    r()
                }
            }
            ;
            return (0,
            a.jsx)(ek.A, {
                show: t,
                onHide: r,
                modalTitle: (0,
                a.jsxs)("div", {
                    className: eq().modalHeaderWrapper,
                    children: [(0,
                    a.jsx)("span", {
                        children: "Program Comparison"
                    }), (0,
                    a.jsx)("button", {
                        className: eq().closeButton,
                        onClick: r,
                        "aria-label": "Close",
                        type: "button",
                        children: (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            children: [(0,
                            a.jsx)("path", {
                                d: "M18 6L6 18",
                                stroke: "#3B3B3B",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M6 6L18 18",
                                stroke: "#3B3B3B",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })
                    })]
                }),
                stylesForModalDialog: eq().compareDialog,
                stylesForModalTitle: eq().header,
                stylesForCrossIcon: eq().hiddenCloseButton,
                modalFooter: (0,
                a.jsx)("div", {
                    className: eq().footer,
                    children: (0,
                    a.jsxs)("button", {
                        className: eq().primaryBtn,
                        onClick: _,
                        children: ["Download to Excel", (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            children: [(0,
                            a.jsx)("path", {
                                d: "M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M5.83203 8.33594L9.9987 12.5026L14.1654 8.33594",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M10 12.5V2.5",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    })
                }),
                children: u ? (0,
                a.jsx)("div", {
                    className: eq().loaderWrapper,
                    children: "Loading programs..."
                }) : 0 === d.length ? (0,
                a.jsx)("div", {
                    className: eq().noData,
                    children: "No programs found for comparison."
                }) : (0,
                a.jsx)("div", {
                    className: eq().tableWrapper,
                    children: (0,
                    a.jsx)("table", {
                        className: eq().comparisonTable,
                        children: (0,
                        a.jsx)("tbody", {
                            children: eU.map(e => (0,
                            a.jsxs)("tr", {
                                children: [(0,
                                a.jsx)("td", {
                                    className: eq().attributeCell,
                                    children: e.label
                                }), d.map( (t, r) => {
                                    let l = ( (e, t) => {
                                        switch (t) {
                                        case "name":
                                            return e.name || "-";
                                        case "university":
                                            let r = e["logo-url"];
                                            return (0,
                                            a.jsx)("div", {
                                                className: eq().universityCell,
                                                children: r ? (0,
                                                a.jsx)("img", {
                                                    src: r,
                                                    alt: "university logo",
                                                    className: eq().logoImg,
                                                    onError: e => {
                                                        e.target.src = "/images/applicationTab/UniversityLogo.png"
                                                    }
                                                }) : (0,
                                                a.jsx)("div", {
                                                    className: eq().placeholderLogo,
                                                    children: (0,
                                                    a.jsxs)("svg", {
                                                        width: "40",
                                                        height: "40",
                                                        viewBox: "0 0 40 40",
                                                        fill: "none",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: [(0,
                                                        a.jsx)("rect", {
                                                            width: "40",
                                                            height: "40",
                                                            rx: "4",
                                                            fill: "#E5E5E5"
                                                        }), (0,
                                                        a.jsx)("path", {
                                                            d: "M20 12L24 16H22V24H18V16H16L20 12Z",
                                                            fill: "#999"
                                                        })]
                                                    })
                                                })
                                            });
                                        case "url":
                                            let l = e.url;
                                            return l ? (0,
                                            a.jsx)("a", {
                                                href: l,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                className: eq().urlLink,
                                                children: l
                                            }) : "-";
                                        case "location":
                                            return (e => {
                                                let t = e["university-city"]
                                                  , r = [t, e["university-state"], e["university-country"]].filter(Boolean);
                                                return r.length > 0 ? r.join(", ") : "-"
                                            }
                                            )(e);
                                        case "program-level":
                                            return e["program-name"] || "-";
                                        case "duration":
                                            return (e => {
                                                if (!e)
                                                    return "-";
                                                let t = parseInt(e);
                                                return isNaN(t) ? e : 1 === t ? "1 Month" : "".concat(t, " Months")
                                            }
                                            )(e["duration-in-months"]);
                                        case "intakes":
                                            return (e => {
                                                let t = e.intakes || e.Intakes;
                                                return t ? "string" == typeof t ? t.split(",").map(e => e.trim()).filter(e => e).join(", ") : Array.isArray(t) ? t.map(e => String(e).trim()).filter(e => e).join(", ") : String(t) : "-"
                                            }
                                            )(e);
                                        case "test-requirements":
                                            return (e => {
                                                let t = e["test-requirements"];
                                                return t && 0 !== t.length ? (0,
                                                a.jsx)("div", {
                                                    className: eq().testList,
                                                    children: t.map( (e, t) => (0,
                                                    a.jsxs)("div", {
                                                        className: eq().testItem,
                                                        children: [(0,
                                                        a.jsxs)("div", {
                                                            className: eq().testItemLabel,
                                                            children: ["• ", (0,
                                                            a.jsx)("strong", {
                                                                children: e.test
                                                            })]
                                                        }), e.noBandLessThan && (0,
                                                        a.jsxs)("div", {
                                                            className: eq().testSubItem,
                                                            children: ["No band less than ", e.noBandLessThan]
                                                        }), e.overall && (0,
                                                        a.jsxs)("div", {
                                                            className: eq().testSubItem,
                                                            children: ["Overall – ", e.overall]
                                                        })]
                                                    }, t))
                                                }) : "-"
                                            }
                                            )(e);
                                        case "application-deadline":
                                            return (e => e ? e.split(",").map(e => e.trim()).join(", ") : "-")(e["application-deadline"]);
                                        case "application-fee":
                                            let n = e["application-fee"];
                                            if (n && /(?:^|\s)0(?:\.00)?$/.test(n.trim()))
                                                return "No Application Fee";
                                            return n || "-";
                                        case "tuition-fee":
                                            return e["tuition-fee"] || "-";
                                        case "scholarship":
                                            return (e => {
                                                if (!e)
                                                    return "-";
                                                if ("boolean" == typeof e)
                                                    return e ? "Yes" : "No";
                                                if ("number" == typeof e)
                                                    return e > 0 ? "Yes" : "No";
                                                if ("string" == typeof e) {
                                                    let t = e.toLowerCase().trim();
                                                    return "no" === t || "false" === t || "0" === t ? "No" : "yes" === t || "true" === t || "1" === t ? "Yes" : e
                                                }
                                                return "-"
                                            }
                                            )(e["scholarship-available"]);
                                        default:
                                            return "-"
                                        }
                                    }
                                    )(t, e.key);
                                    return (0,
                                    a.jsx)("td", {
                                        className: "".concat(eq().valueCell, " ").concat("name" === e.key ? eq().programNameCell : ""),
                                        children: l
                                    }, r)
                                }
                                )]
                            }, e.key))
                        })
                    })
                })
            })
        }
        ;
        var eY = r(27888)
          , eZ = r(87109)
          , ez = r(52262)
          , eK = r.n(ez);
        r(30346),
        r(18058),
        r(9572);
        let eX = e => {
            let {onViewPrograms: t, totalResults: r=0} = e
              , {quickFilters: l, filterCounts: n, setQuickFilters: o, eligibilityTab: s} = (0,
            x.$)()
              , {userData: d} = (0,
            ex.n)()
              , c = (0,
            i.useMemo)( () => (0,
            B.Xl)(null == d ? void 0 : d.userroles), [null == d ? void 0 : d.userroles])
              , u = (0,
            i.useRef)(null)
              , h = (0,
            i.useRef)(null)
              , m = (0,
            i.useRef)(null)
              , p = (0,
            i.useRef)(null)
              , _ = (0,
            i.useCallback)(e => {
                if (h.current && m.current) {
                    let t = e.params.navigation;
                    t && "object" == typeof t && (t.prevEl = h.current,
                    t.nextEl = m.current),
                    e.navigation.init(),
                    e.navigation.update()
                }
                p.current && (e.pagination.el = p.current,
                e.pagination.init(),
                e.pagination.render(),
                e.pagination.update())
            }
            , [])
              , v = (0,
            i.useMemo)( () => (l || []).filter(e => {
                var t, r;
                return !e.isActive && ((null == n || null == (r = n.quickFiltersCount) || null == (t = r["".concat(s)]) ? void 0 : t[e.id]) || 0) > 0
            }
            ), [l, n, s]);
            return ((0,
            i.useEffect)( () => {
                u.current && _(u.current)
            }
            , [v, _]),
            (0,
            i.useEffect)( () => {
                let e = () => {
                    u.current && p.current && (u.current.pagination.render(),
                    u.current.pagination.update())
                }
                ;
                window.addEventListener("resize", e);
                let t = window.matchMedia("(min-resolution: 0.001dpcm)");
                return t.addEventListener("change", e),
                () => {
                    window.removeEventListener("resize", e),
                    t.removeEventListener("change", e)
                }
            }
            , []),
            (0,
            i.useEffect)( () => {
                let e = setTimeout( () => {
                    u.current && h.current && m.current && _(u.current)
                }
                , 50);
                return () => clearTimeout(e)
            }
            , [r, s, _]),
            !l || 0 === l.length || 0 === v.length || r < 10 || s === M.Zf.NONELIGIBLE) ? null : (0,
            a.jsxs)("div", {
                className: "".concat(eK().sliderWrapper, " ").concat(eK().qckFilSliderWrapper),
                children: [(0,
                a.jsx)("div", {
                    className: eK().sliderTitle,
                    children: "Quick Filters Suggestions:"
                }), (0,
                a.jsxs)("div", {
                    className: eK().sliderBlock,
                    children: [(0,
                    a.jsx)("button", {
                        ref: h,
                        className: "".concat(eK().arrow, " ").concat(eK().left, " ").concat(eK().leftArrow),
                        "aria-label": "Previous slide",
                        children: (0,
                        a.jsx)("div", {
                            className: eK().arrowWrapper,
                            children: (0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M4.17188 10H15.8385",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 4.16797L15.8333 10.0013L10 15.8346",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })
                    }), (0,
                    a.jsx)(eY.RC, {
                        modules: [eZ.Vx, eZ.dK],
                        spaceBetween: 16,
                        slidesPerView: 1,
                        navigation: {
                            prevEl: h.current,
                            nextEl: m.current
                        },
                        pagination: {
                            el: p.current || void 0,
                            clickable: !0
                        },
                        breakpoints: {
                            1200: {
                                slidesPerView: 3,
                                spaceBetween: 16
                            },
                            1024: {
                                slidesPerView: 2,
                                spaceBetween: 16
                            },
                            768: {
                                slidesPerView: 1,
                                spaceBetween: 16
                            }
                        },
                        onSwiper: e => {
                            u.current = e,
                            _(e)
                        }
                        ,
                        className: eK().swiperContainer,
                        children: v.map(e => {
                            var r, l;
                            let i = (null == n || null == (l = n.quickFiltersCount) || null == (r = l["".concat(s)]) ? void 0 : r[e.id]) || 0
                              , d = (e => e.icon ? e.icon : ({
                                1: "speed",
                                2: "paid",
                                3: "how_to_reg",
                                4: "dictionary",
                                5: "savings",
                                6: "badge",
                                7: "chart_data",
                                8: "local_atm",
                                9: "attractions",
                                10: "assured_workload",
                                11: "assignment_ind",
                                12: "home_pin",
                                14: "mintmark",
                                15: "voice_over_off"
                            })[String(e.id)] || "filter_list")(e);
                            return (0,
                            a.jsxs)(eY.qr, {
                                className: eK().slide,
                                children: [(0,
                                a.jsxs)("div", {
                                    className: eK().slideHeader,
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: eK().imgWrap,
                                        style: {
                                            backgroundColor: e.color || "var(--button-color-1)"
                                        },
                                        children: (0,
                                        a.jsx)("span", {
                                            className: "material-symbols-rounded ".concat(eK().icon),
                                            children: d
                                        })
                                    }), (0,
                                    a.jsxs)("a", {
                                        href: "#",
                                        className: eK().viewProg,
                                        onClick: r => ( (e, r) => {
                                            e.preventDefault(),
                                            t && t(r),
                                            (0,
                                            N.NT)({
                                                isStaffUser: c
                                            }),
                                            o(e => e.map(e => e.id === r ? {
                                                ...e,
                                                isActive: !e.isActive
                                            } : e))
                                        }
                                        )(r, e.id),
                                        children: ["View Programs (", i, ")", (0,
                                        a.jsxs)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 20 20",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            className: eK().arrowIcon,
                                            children: [(0,
                                            a.jsx)("path", {
                                                d: "M4.16797 10H15.8346",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M10 4.16699L15.8333 10.0003L10 15.8337",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })]
                                        })]
                                    })]
                                }), (0,
                                a.jsx)("div", {
                                    className: eK().heading,
                                    children: e.name
                                }), (0,
                                a.jsx)(eu, {
                                    content: e.description || e.name,
                                    placement: "bottom",
                                    children: (0,
                                    a.jsx)("div", {
                                        className: eK().desc,
                                        children: e.description || e.name
                                    })
                                })]
                            }, e.id)
                        }
                        )
                    }), (0,
                    a.jsx)("button", {
                        ref: m,
                        className: "".concat(eK().arrow, " ").concat(eK().right, " ").concat(eK().rightArrow),
                        "aria-label": "Next slide",
                        children: (0,
                        a.jsx)("div", {
                            className: eK().arrowWrapper,
                            children: (0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M4.17188 10H15.8385",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 4.16797L15.8333 10.0013L10 15.8346",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })
                    })]
                }), (0,
                a.jsx)("div", {
                    ref: p,
                    className: "".concat(eK().dots, " ").concat(eK().dotsContainer)
                })]
            })
        }
        ;
        var eJ = r(35302);
        r(93750),
        r(62962);
        var e$ = r(96769)
          , e0 = r.n(e$)
          , e1 = r(41601)
          , e2 = r.n(e1);
        let e3 = e => {
            let {show: t, onHide: r, onSelect: l, headerObject: n, userId: o, inputRef: s} = e
              , [d,c] = (0,
            i.useState)([])
              , [u,h] = (0,
            i.useState)(!1)
              , [m,p] = (0,
            i.useState)("")
              , _ = (0,
            i.useRef)(null)
              , v = (0,
            i.useRef)(null)
              , [g,x] = (0,
            i.useState)(1)
              , [f,S] = (0,
            i.useState)(!1)
              , [k,C] = (0,
            i.useState)(!1)
              , y = (0,
            i.useRef)(null);
            (0,
            i.useEffect)( () => {
                t && 0 === d.length && (x(1),
                S(!1),
                b("", 1))
            }
            , [t]),
            (0,
            i.useEffect)( () => {
                let e = e => {
                    _.current && !_.current.contains(e.target) && (null == s ? void 0 : s.current) && !s.current.contains(e.target) && r()
                }
                ;
                if (t)
                    return document.addEventListener("mousedown", e),
                    () => document.removeEventListener("mousedown", e)
            }
            , [t, r, s]),
            (0,
            i.useEffect)( () => () => {
                v.current && clearTimeout(v.current)
            }
            , []);
            let b = async function(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
                if (!u && !k)
                    try {
                        1 === t ? h(!0) : C(!0);
                        let r = await R(n, o, t, 20, e)
                          , l = (null == r ? void 0 : r.data) || [];
                        c(e => 1 === t ? l : [...e, ...l]),
                        S(20 === l.length),
                        x(t)
                    } catch (e) {
                        1 === t && c([]),
                        console.error("Error fetching students:", e)
                    } finally {
                        h(!1),
                        C(!1)
                    }
            };
            return ((0,
            i.useEffect)( () => {
                let e = y.current;
                if (!e || !t)
                    return;
                let r = () => {
                    if (u || k || !f)
                        return;
                    let {scrollTop: t, scrollHeight: r, clientHeight: l} = e;
                    r - t - l < 30 && b(m, g + 1)
                }
                ;
                return e.addEventListener("scroll", r),
                () => e.removeEventListener("scroll", r)
            }
            , [u, k, f, g, m, t]),
            t) ? (0,
            a.jsxs)("div", {
                ref: _,
                className: e2().dropdown,
                children: [(0,
                a.jsxs)("div", {
                    className: e2().searchContainer,
                    children: [(0,
                    a.jsx)("input", {
                        type: "text",
                        placeholder: "Search by name or email...",
                        className: e2().searchInput,
                        value: m,
                        onChange: e => (e => {
                            p(e),
                            v.current && clearTimeout(v.current),
                            e.trim().length >= 2 ? v.current = setTimeout( () => {
                                x(1),
                                c([]),
                                b(e, 1)
                            }
                            , 300) : 0 === e.trim().length && (x(1),
                            c([]),
                            b("", 1))
                        }
                        )(e.target.value),
                        autoFocus: !0
                    }), k && (0,
                    a.jsxs)("div", {
                        className: e2().loaderDots,
                        children: [(0,
                        a.jsx)("span", {}), (0,
                        a.jsx)("span", {}), (0,
                        a.jsx)("span", {})]
                    })]
                }), u && 0 === d.length ? (0,
                a.jsx)("div", {
                    className: e2().studentList,
                    children: (0,
                    a.jsx)("p", {
                        className: e2().loadingText,
                        children: "Loading..."
                    })
                }) : d.length > 0 ? (0,
                a.jsx)(a.Fragment, {
                    children: (0,
                    a.jsx)("div", {
                        className: e2().studentList,
                        ref: y,
                        children: d.map(e => (0,
                        a.jsxs)("div", {
                            className: e2().studentItem,
                            onClick: () => {
                                l(e),
                                p(""),
                                r()
                            }
                            ,
                            children: [(0,
                            a.jsx)("strong", {
                                children: (e.name || "").trim()
                            }), (0,
                            a.jsxs)("div", {
                                className: e2().subText,
                                children: ["Contact: ", e.mobile, ", ", e.email]
                            })]
                        }, e.id))
                    })
                }) : (0,
                a.jsx)("div", {
                    className: e2().studentList,
                    children: (0,
                    a.jsx)("p", {
                        className: e2().noResults,
                        children: m.trim().length >= 2 ? "No students found" : "Type at least 2 characters to search"
                    })
                })]
            }) : null
        }
          , e6 = e => {
            var t;
            let {show: r, onHide: l, onApply: n, user: o, accessToken: s} = e
              , [d,c] = (0,
            i.useState)(M.VG.EXISTING)
              , [u,m] = (0,
            i.useState)(null)
              , [p,_] = (0,
            i.useState)("")
              , [v,g] = (0,
            i.useState)(!1)
              , [f,C] = (0,
            i.useState)(!1)
              , [y,b] = (0,
            i.useState)(!1)
              , j = (0,
            i.useRef)(null)
              , {eligibilityData: w} = (0,
            x.$)()
              , {userData: N} = (0,
            ex.n)()
              , L = {
                Authorization: "Bearer ".concat(s),
                "x-userid": (0,
                B.F6)(o)
            }
              , E = async e => {
                var t, r, l, a;
                try {
                    g(!0);
                    let r = await z(L, {
                        email: e.Email.toLowerCase()
                    });
                    if ((null == r ? void 0 : r.success) === !1) {
                        let r = (e => {
                            let {CountryOfResidence: t, CountryOfEducation: r, CountryOfSecondaryEducation: l, GradingPatternUg: a, ScoreUg: n, Backlogs: o, GradingPattern12th: i, Score12th: s, SSEGrade: d} = e
                              , c = {};
                            return a && (c.UG = {
                                CountryId: (r || t).toString(),
                                GradingPattern: a.toString(),
                                Marks: n.toString(),
                                Backlogs: (null == o ? void 0 : o.toString()) || ""
                            }),
                            i && (c.Grade12th = {
                                CountryId: (l || r || t).toString(),
                                GradingPattern: i.toString(),
                                Marks: s.toString()
                            }),
                            d && (c.SSEGrade = {
                                CountryId: (l || r || t).toString(),
                                Grade: d.toString()
                            }),
                            c
                        }
                        )(w)
                          , l = {
                            PartnerId: (0,
                            B.F6)(o),
                            FirstName: e.FirstName.trim(),
                            MiddleName: e.MiddleName.trim(),
                            LastName: e.LastName.trim(),
                            MobileNo: e.MobileNo,
                            Email: e.Email.toLowerCase(),
                            CountryId: null == w ? void 0 : w.CountryOfResidence,
                            StateId: null == w ? void 0 : w.StateOfResidence,
                            StudyCountryId: (null == w ? void 0 : w.CountryOfEducation) || (null == w ? void 0 : w.CountryOfResidence),
                            HighestStudyLevelId: M.ip[null == w ? void 0 : w.HighestQualificationId],
                            IsNewStudent: !0,
                            GeneralRecords: r
                        }
                          , a = await K(L, l);
                        if (200 === a.status) {
                            let r = null == a || null == (t = a.data) ? void 0 : t.data
                              , l = {
                                id: (null == r ? void 0 : r.studentId) || 0,
                                name: "".concat(e.FirstName, " ").concat(e.LastName).trim(),
                                email: e.Email.toLowerCase() || ""
                            };
                            n(M.VG.NEW, l),
                            T()
                        }
                        g(!1)
                    } else
                        g(!1),
                        _(M.Gl.ALREADY_EXISTS_MSG.replace("{{email}}", e.Email))
                } catch (e) {
                    g(!1),
                    console.error((null == e || null == (a = e.response) || null == (l = a.data) || null == (r = l.error) ? void 0 : r.message) || e)
                }
            }
              , P = (0,
            k.Wx)({
                initialValues: {
                    FirstName: "",
                    MiddleName: "",
                    LastName: "",
                    MobileNo: "",
                    Email: ""
                },
                validationSchema: F.Ik().shape({
                    FirstName: F.Yj().required(M.Gl.INVALID_FIRST_NAME),
                    MiddleName: F.Yj(),
                    LastName: F.Yj().required(M.Gl.INVALID_LAST_NAME),
                    Email: F.Yj().email(M.Gl.INVALID_EMAIL).required(M.Gl.ENTER_EMAIL),
                    MobileNo: F.Yj().required(M.Gl.ENTER_MOBILE).test("valid-phone", M.Gl.INVALID_MOBILE, e => !!e && (0,
                    eJ.g0)(e))
                }),
                onSubmit: E
            })
              , T = () => {
                c(M.VG.EXISTING),
                b(!1),
                m(null),
                g(!1),
                P.resetForm(),
                l()
            }
              , R = async e => {
                if (e)
                    try {
                        let t = await X(L, (0,
                        B.F6)(o), e)
                          , r = (0,
                        I.BF)(null == t ? void 0 : t["english-proficiency-exams"], "name")
                          , l = (0,
                        I.BF)(null == t ? void 0 : t["other-exams"], "student-other-exam")
                          , a = {
                            ...t,
                            ...r,
                            ...l
                        };
                        ( (e, t) => {
                            var r, l;
                            let a = []
                              , n = e => "" === e || null == e || !1 === e || 0 === e || "0" === e ? null : "string" != typeof e || isNaN(Number(e)) ? e : Number(e)
                              , o = {
                                CountryOfResidence: "student-country",
                                StateOfResidence: "student-state",
                                HighestQualificationId: "student-highest-qualification",
                                CountryOfEducation: "student-education-country",
                                SSEGrade: "student-sse-grade",
                                GradingPattern12th: "student-12-grading-system",
                                Score12th: "student-12-score",
                                CountryOfSecondaryEducation: "student-secondary-education-country",
                                GradingPatternUg: "student-ug-grading-system",
                                ScoreUg: "student-ug-score",
                                Backlogs: "student-backlogs",
                                WorkExperience: "student-work-experience-years"
                            };
                            for (let r in o) {
                                let l = o[r];
                                if (!(r in e) || !(l in t))
                                    continue;
                                let i = n(e[r])
                                  , s = n(t[l]);
                                i !== s && a.push({
                                    field: r,
                                    formik: i,
                                    api: s
                                })
                            }
                            let i = (null == (r = t["english-proficiency-exams"]) ? void 0 : r[0]) || {}
                              , s = {
                                EnglishProficiencyExams: "student-english-proficiency-exam",
                                ListeningScore: "student-test-listening-score",
                                ReadingScore: "student-test-reading-score",
                                WritingScore: "student-test-writing-score",
                                SpeakingScore: "student-test-speaking-score",
                                OverallScore: "student-test-overall-score",
                                EnglishMarks12: "student-12th-english-marks",
                                MOIChecked: "student-medium-of-instruction"
                            };
                            for (let t in s) {
                                let r = s[t];
                                if (!(t in e) || !(r in i))
                                    continue;
                                let l = n(e[t])
                                  , o = n(i[r]);
                                l !== o && a.push({
                                    field: t,
                                    formik: l,
                                    api: o
                                })
                            }
                            let d = (null == (l = t["other-exams"]) ? void 0 : l[0]) || {}
                              , c = {
                                OtherExams: "student-other-exam",
                                OtherExamScore: "student-other-exam-score"
                            };
                            for (let t in c) {
                                let r = c[t];
                                if (!(t in e) || !(r in d))
                                    continue;
                                let l = n(e[t])
                                  , o = n(d[r]);
                                l !== o && a.push({
                                    field: t,
                                    formik: l,
                                    api: o
                                })
                            }
                            return a
                        }
                        )(w, a).length > 0 && b(!0)
                    } catch (e) {
                        var t, r, l;
                        console.error((null == e || null == (l = e.response) || null == (r = l.data) || null == (t = r.error) ? void 0 : t.message) || e)
                    } finally {}
            }
            ;
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsx)(S.A, {
                    show: r,
                    onHide: T,
                    modalTitle: "Select Student",
                    isCrossBtnPresent: !0,
                    customCrossIcon: (0,
                    a.jsx)(h(), {
                        src: "/images/cross-icon-select-student.svg",
                        alt: "Close",
                        width: 24,
                        height: 24
                    }),
                    stylesForModalDialog: e0().modalDialog,
                    stylesForModalTitle: e0().modalHeader,
                    modalTitleClass: e0().modalTitle,
                    modalBodyClass: e0().modalBody,
                    stylesModalFooter: e0().modalFooter,
                    modalFooter: (0,
                    a.jsx)("div", {
                        className: e0().footerContent,
                        children: d === M.VG.NEW ? (0,
                        a.jsx)("button", {
                            type: "button",
                            onClick: () => P.handleSubmit(),
                            className: e0().applyButton,
                            disabled: v,
                            children: v ? "Registering..." : "Register Student & Apply"
                        }) : (0,
                        a.jsx)("button", {
                            type: "button",
                            onClick: () => {
                                u && (n(M.VG.EXISTING, u),
                                T())
                            }
                            ,
                            className: e0().applyButton,
                            disabled: !u,
                            children: "Apply"
                        })
                    }),
                    children: (0,
                    a.jsxs)("div", {
                        className: e0().modalContent,
                        children: [(0,
                        a.jsxs)("div", {
                            className: e0().formGroup,
                            children: [(0,
                            a.jsxs)("label", {
                                className: e0().label,
                                children: ["Select Student Type ", (0,
                                a.jsx)("span", {
                                    className: e0().required,
                                    children: "*"
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: e0().radioGroup,
                                children: [(0,
                                a.jsxs)("label", {
                                    className: e0().radioLabel,
                                    children: [(0,
                                    a.jsx)("input", {
                                        type: "radio",
                                        name: "studentType",
                                        value: M.VG.EXISTING,
                                        checked: d === M.VG.EXISTING,
                                        onChange: () => c(M.VG.EXISTING),
                                        className: e0().radioInput
                                    }), (0,
                                    a.jsx)("span", {
                                        className: e0().radioText,
                                        children: "Existing Student"
                                    })]
                                }), (0,
                                a.jsxs)("label", {
                                    className: e0().radioLabel,
                                    children: [(0,
                                    a.jsx)("input", {
                                        type: "radio",
                                        name: "studentType",
                                        value: M.VG.NEW,
                                        checked: d === M.VG.NEW,
                                        onChange: () => c(M.VG.NEW),
                                        className: e0().radioInput
                                    }), (0,
                                    a.jsx)("span", {
                                        className: e0().radioText,
                                        children: "New Student"
                                    })]
                                })]
                            })]
                        }), d === M.VG.EXISTING && (0,
                        a.jsxs)("div", {
                            className: e0().formGroup,
                            children: [(0,
                            a.jsxs)("label", {
                                className: e0().label,
                                children: ["Student ", (0,
                                a.jsx)("span", {
                                    className: e0().required,
                                    children: "*"
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: e0().inlineSelect,
                                ref: j,
                                children: [(0,
                                a.jsx)("input", {
                                    type: "text",
                                    readOnly: !0,
                                    className: e0().inputField,
                                    value: (null == u ? void 0 : u.name) ? "".concat((null == u ? void 0 : u.name.trim()) || "", ", ").concat((null == u ? void 0 : u.email.trim()) || "") : "",
                                    placeholder: "Select Student",
                                    onClick: () => C(e => !e)
                                }), (0,
                                a.jsx)("div", {
                                    className: "".concat(e0().dropdownArrow, " ").concat(f ? e0().arrowUp : ""),
                                    children: (0,
                                    a.jsx)(h(), {
                                        src: "/images/sign-up/chevron-down.svg",
                                        alt: "Dropdown",
                                        width: 21,
                                        height: 20
                                    })
                                }), y && (0,
                                a.jsxs)("div", {
                                    className: e0().error,
                                    children: [(0,
                                    a.jsx)(h(), {
                                        src: "/images/help-icon.svg",
                                        alt: "Help",
                                        width: 24,
                                        height: 24
                                    }), "Details entered in Eligibility Section differ from details mentioned in Profile Section."]
                                }), (0,
                                a.jsx)(e3, {
                                    show: f,
                                    onHide: () => C(!1),
                                    onSelect: e => {
                                        m(e),
                                        R(e.id)
                                    }
                                    ,
                                    headerObject: L,
                                    userId: (0,
                                    B.F6)(o),
                                    inputRef: j
                                })]
                            })]
                        }), d === M.VG.NEW && (0,
                        a.jsxs)(a.Fragment, {
                            children: [(0,
                            a.jsxs)("div", {
                                className: e0().formRow,
                                children: [(0,
                                a.jsxs)("div", {
                                    className: e0().formGroup,
                                    children: [(0,
                                    a.jsxs)("label", {
                                        className: e0().label,
                                        children: ["First Name ", (0,
                                        a.jsx)("span", {
                                            className: e0().required,
                                            children: "*"
                                        })]
                                    }), (0,
                                    a.jsx)("input", {
                                        type: "text",
                                        name: "FirstName",
                                        className: e0().inputField,
                                        placeholder: "Enter first name",
                                        value: P.values.FirstName,
                                        onChange: P.handleChange,
                                        autoComplete: "off"
                                    }), P.touched.FirstName && P.errors.FirstName && (0,
                                    a.jsxs)("div", {
                                        className: e0().error,
                                        children: [(0,
                                        a.jsx)(h(), {
                                            src: "/images/help-icon.svg",
                                            alt: "Help",
                                            width: 24,
                                            height: 24
                                        }), P.errors.FirstName]
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: e0().formGroup,
                                    children: [(0,
                                    a.jsx)("label", {
                                        className: e0().label,
                                        children: "Middle Name"
                                    }), (0,
                                    a.jsx)("input", {
                                        type: "text",
                                        name: "MiddleName",
                                        className: e0().inputField,
                                        placeholder: "Enter middle name",
                                        value: P.values.MiddleName,
                                        onChange: P.handleChange,
                                        autoComplete: "off"
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: e0().formGroup,
                                    children: [(0,
                                    a.jsxs)("label", {
                                        className: e0().label,
                                        children: ["Last Name ", (0,
                                        a.jsx)("span", {
                                            className: e0().required,
                                            children: "*"
                                        })]
                                    }), (0,
                                    a.jsx)("input", {
                                        type: "text",
                                        name: "LastName",
                                        className: e0().inputField,
                                        placeholder: "Enter last name",
                                        value: P.values.LastName,
                                        onChange: P.handleChange,
                                        autoComplete: "off"
                                    }), P.touched.LastName && P.errors.LastName && (0,
                                    a.jsxs)("div", {
                                        className: e0().error,
                                        children: [(0,
                                        a.jsx)(h(), {
                                            src: "/images/help-icon.svg",
                                            alt: "Help",
                                            width: 24,
                                            height: 24
                                        }), P.errors.LastName]
                                    })]
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: e0().formRow,
                                children: [(0,
                                a.jsxs)("div", {
                                    className: e0().formGroup,
                                    children: [(0,
                                    a.jsxs)("label", {
                                        className: e0().label,
                                        children: ["Mobile Number ", (0,
                                        a.jsx)("span", {
                                            className: e0().required,
                                            children: "*"
                                        })]
                                    }), (0,
                                    a.jsxs)("div", {
                                        className: e0().phoneInputContainer,
                                        children: [(0,
                                        a.jsx)(eJ.Ay, {
                                            international: !0,
                                            defaultCountry: (null == N || null == (t = N.country) ? void 0 : t.IsoCode) || "IN",
                                            placeholder: "Enter mobile number",
                                            value: P.values.MobileNo,
                                            onChange: e => P.setFieldValue("MobileNo", e),
                                            className: e0().phoneInput,
                                            autoComplete: "off"
                                        }), (0,
                                        a.jsx)("div", {
                                            className: e0().mobileIcon,
                                            children: (0,
                                            a.jsx)(h(), {
                                                src: "/images/mobile-phone-icon.svg",
                                                alt: "Mobile",
                                                width: 20,
                                                height: 20
                                            })
                                        })]
                                    }), P.touched.MobileNo && P.errors.MobileNo && (0,
                                    a.jsxs)("div", {
                                        className: e0().error,
                                        children: [(0,
                                        a.jsx)(h(), {
                                            src: "/images/help-icon.svg",
                                            alt: "Help",
                                            width: 24,
                                            height: 24
                                        }), P.errors.MobileNo]
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: e0().formGroup,
                                    children: [(0,
                                    a.jsxs)("label", {
                                        className: e0().label,
                                        children: ["Email Address ", (0,
                                        a.jsx)("span", {
                                            className: e0().required,
                                            children: "*"
                                        })]
                                    }), (0,
                                    a.jsxs)("div", {
                                        className: e0().emailInputContainer,
                                        children: [(0,
                                        a.jsx)("input", {
                                            type: "email",
                                            name: "Email",
                                            className: e0().inputField,
                                            placeholder: "Enter email address",
                                            value: P.values.Email,
                                            onChange: P.handleChange,
                                            autoComplete: "off"
                                        }), (0,
                                        a.jsx)("div", {
                                            className: e0().emailIcon,
                                            children: (0,
                                            a.jsx)(h(), {
                                                src: "/images/email-icon.svg",
                                                alt: "Email",
                                                width: 20,
                                                height: 20
                                            })
                                        })]
                                    }), P.touched.Email && P.errors.Email && (0,
                                    a.jsxs)("div", {
                                        className: e0().error,
                                        children: [(0,
                                        a.jsx)(h(), {
                                            src: "/images/help-icon.svg",
                                            alt: "Help",
                                            width: 24,
                                            height: 24
                                        }), P.errors.Email]
                                    })]
                                })]
                            })]
                        })]
                    })
                }), p && (0,
                a.jsx)(S.A, {
                    show: !!p,
                    onHide: () => _(""),
                    isCrossBtnPresent: !0,
                    customCrossIcon: (0,
                    a.jsx)(eM, {}),
                    stylesForModalDialog: e0().errorPopupModal,
                    stylesForModalTitle: e0().errorPopupHeader,
                    modalBodyClass: e0().errorPopupBody,
                    children: (0,
                    a.jsxs)("div", {
                        className: e0().errorPopupContent,
                        children: [(0,
                        a.jsx)("div", {
                            className: e0().errorPopupIconWrapper,
                            children: (0,
                            a.jsx)("div", {
                                className: e0().errorPopupIcon,
                                children: (0,
                                a.jsx)(eI, {})
                            })
                        }), (0,
                        a.jsx)("h4", {
                            className: e0().errorPopupTitle,
                            children: "Error"
                        }), (0,
                        a.jsx)("p", {
                            className: e0().errorPopupMessage,
                            children: p
                        }), (0,
                        a.jsx)("button", {
                            className: e0().errorPopupButton,
                            onClick: () => _(""),
                            children: "Close"
                        })]
                    })
                })]
            })
        }
        ;
        var e5 = r(19919)
          , e8 = r.n(e5);
        let e4 = e => {
            let {show: t, onHide: r, programs: l=[], accessToken: n, user: o, studentId: s, roleInfo: d, isShareWithPartner: c, studentEnquiryId: u, handleRemoveProgram: h} = e
              , m = new Date().getFullYear()
              , {eligibilityData: p, enquiryData: _} = (0,
            x.$)()
              , v = Array.from({
                length: 4
            }, (e, t) => ({
                label: (m + t).toString(),
                value: m + t
            }))
              , g = {
                Authorization: "Bearer ".concat(n),
                "x-userid": (0,
                B.F6)(o)
            }
              , f = {
                control: (e, t) => ({
                    ...e,
                    minWidth: "144px",
                    minHeight: "44px",
                    borderRadius: "4px",
                    border: "none",
                    boxShadow: "none",
                    background: "var(--Background, #F7F8F9)"
                }),
                menuPortal: e => ({
                    ...e,
                    zIndex: 9999
                }),
                menu: e => ({
                    ...e,
                    zIndex: 9999,
                    boxShadow: "none"
                })
            }
              , [k,C] = (0,
            i.useState)([])
              , [y,b] = (0,
            i.useState)({})
              , [j,w] = (0,
            i.useState)(!1)
              , [N,M] = (0,
            i.useState)("")
              , [I,F] = (0,
            i.useState)(null);
            (0,
            i.useEffect)( () => {
                (null == l ? void 0 : l.length) && (C(null == l ? void 0 : l.map(e => {
                    let t = null == k ? void 0 : k.find(t => (null == t ? void 0 : t.id) === (null == e ? void 0 : e.id))
                      , r = [];
                    return (null == e ? void 0 : e.intakes) && (r = Array.isArray(e.intakes) ? e.intakes.map(e => String(e).trim()) : String(e.intakes).split(",").map(e => e.trim()).filter(e => e.length > 0)),
                    {
                        ...e,
                        availableIntakes: r,
                        intake: (null == t ? void 0 : t.intake) || "",
                        year: (null == t ? void 0 : t.year) || m,
                        ...c && {
                            isBenefitOfDoubtCourse: (null == t ? void 0 : t.isBenefitOfDoubtCourse) || !1
                        }
                    }
                }
                )),
                b({}))
            }
            , [l, m, c]);
            let L = async () => {
                try {
                    w(!0);
                    let t = {};
                    if (k.forEach(e => {
                        let r = [];
                        e.intake ? e.year || r.push("Please select year.") : r.push("Please select intake."),
                        r.length && (t[e.id] = r)
                    }
                    ),
                    Object.keys(t).length > 0) {
                        b(t),
                        w(!1);
                        return
                    }
                    let r = k.map(e => {
                        let t = {
                            id: e.id,
                            intake: e.intake,
                            year: Number(e.year),
                            universityId: e.universityId,
                            countryId: e.countryId
                        };
                        return c || (t.studyLevelId = e.studyLevelId),
                        (0,
                        B.Xl)(d) && c && void 0 !== e.isBenefitOfDoubtCourse && (t.isBenefitOfDoubtCourse = e.isBenefitOfDoubtCourse),
                        t
                    }
                    );
                    if (c && (0,
                    B.Xl)(d)) {
                        let e = {
                            studentEnquiryId: Number(u),
                            selectedCourses: r,
                            partnerId: null == _ ? void 0 : _.PartnerId
                        };
                        N.length > 0 && (e.comments = N,
                        e.userFullName = null == o ? void 0 : o.nickname);
                        let t = await Z(g, e);
                        if ((null == t ? void 0 : t.success) && (null == t ? void 0 : t.redirectionUrl)) {
                            window.location.href = t.redirectionUrl;
                            return
                        }
                        if ((null == t ? void 0 : t.validationErrors) && t.validationErrors.length > 0) {
                            let e = {};
                            t.validationErrors.forEach(t => {
                                e[t.courseId] = t.errors
                            }
                            ),
                            b(e)
                        }
                        w(!1);
                        return
                    }
                    let l = {
                        studentId: Number(s),
                        selectedCourses: r
                    }
                      , a = {
                        ...g
                    };
                    if ((0,
                    B.Xl)(d)) {
                        var e;
                        l.staffId = (0,
                        B.F6)(o),
                        l.isStaff = !0,
                        l.isMediator = !0,
                        a["x-userid"] = (null == p || null == (e = p.selectedPartner) ? void 0 : e.PartnerId) || ""
                    }
                    let n = await Y(a, l);
                    if (null == n ? void 0 : n.success) {
                        if (n.redirectionUrl) {
                            window.location.href = n.redirectionUrl;
                            return
                        }
                    } else if ((null == n ? void 0 : n.validationErrors) && n.validationErrors.length > 0) {
                        let e = {};
                        n.validationErrors.forEach(t => {
                            e[t.courseId] = t.errors
                        }
                        ),
                        b(e)
                    }
                    w(!1)
                } catch (e) {
                    console.error("Error while submitting:", e),
                    w(!1)
                }
            }
              , E = () => {
                F(null)
            }
            ;
            return (0,
            a.jsxs)(a.Fragment, {
                children: [j && (0,
                a.jsx)("div", {
                    children: (0,
                    a.jsx)(eE.A, {})
                }), (0,
                a.jsx)(S.A, {
                    show: t,
                    onHide: () => {
                        b({}),
                        M(""),
                        r()
                    }
                    ,
                    modalTitle: "Select Intake and Year",
                    isCrossBtnPresent: !0,
                    customCrossIcon: (0,
                    a.jsxs)("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "24",
                        height: "24",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0,
                        a.jsx)("path", {
                            d: "M18 6L6 18",
                            stroke: "#3B3B3B",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0,
                        a.jsx)("path", {
                            d: "M6 6L18 18",
                            stroke: "#3B3B3B",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    }),
                    stylesForModalDialog: e8().modalDialog,
                    stylesForModalTitle: e8().modalHeader,
                    modalTitleClass: e8().modalTitle,
                    modalBodyClass: e8().modalBody,
                    stylesModalFooter: e8().modalFooter,
                    modalFooter: (0,
                    a.jsx)("div", {
                        className: e8().footerContent,
                        children: (0,
                        a.jsx)("button", {
                            onClick: L,
                            className: e8().submitButton,
                            children: c && (0,
                            B.Xl)(d) ? "Continue" : "Submit & Apply"
                        })
                    }),
                    children: (0,
                    a.jsxs)("div", {
                        className: e8().modalContent,
                        children: [(0,
                        a.jsx)("div", {
                            className: e8().tableContainer,
                            children: (0,
                            a.jsx)("div", {
                                className: e8().tableBody,
                                children: k.map( (e, t) => {
                                    let r = e.availableIntakes.map(e => ({
                                        label: e,
                                        value: e
                                    }));
                                    return (0,
                                    a.jsxs)("div", {
                                        className: e8().tableRow,
                                        children: [(0,
                                        a.jsxs)("div", {
                                            className: e8().programDetailsCell,
                                            children: [(0,
                                            a.jsxs)("div", {
                                                className: e8().programTitle,
                                                children: [t + 1, ". ", e.name]
                                            }), (0,
                                            a.jsx)("div", {
                                                className: e8().programRemoveButton,
                                                children: (0,
                                                a.jsxs)("button", {
                                                    className: e8().removeButton,
                                                    onClick: () => {
                                                        F(e.id)
                                                    }
                                                    ,
                                                    type: "button",
                                                    children: [(0,
                                                    a.jsxs)("svg", {
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        width: "20",
                                                        height: "20",
                                                        viewBox: "0 0 20 20",
                                                        fill: "none",
                                                        children: [(0,
                                                        a.jsx)("path", {
                                                            d: "M2.5 5H4.16667H17.5",
                                                            stroke: "#FF1A2F",
                                                            "stroke-width": "1.5",
                                                            "stroke-linecap": "round",
                                                            "stroke-linejoin": "round"
                                                        }), (0,
                                                        a.jsx)("path", {
                                                            d: "M15.8346 4.9974V16.6641C15.8346 17.1061 15.659 17.53 15.3465 17.8426C15.0339 18.1551 14.61 18.3307 14.168 18.3307H5.83464C5.39261 18.3307 4.96868 18.1551 4.65612 17.8426C4.34356 17.53 4.16797 17.1061 4.16797 16.6641V4.9974M6.66797 4.9974V3.33073C6.66797 2.8887 6.84356 2.46478 7.15612 2.15222C7.46869 1.83966 7.89261 1.66406 8.33464 1.66406H11.668C12.11 1.66406 12.5339 1.83966 12.8465 2.15222C13.159 2.46478 13.3346 2.8887 13.3346 3.33073V4.9974",
                                                            stroke: "#FF1A2F",
                                                            "stroke-width": "1.5",
                                                            "stroke-linecap": "round",
                                                            "stroke-linejoin": "round"
                                                        })]
                                                    }), "Remove"]
                                                })
                                            })]
                                        }), (0,
                                        a.jsxs)("div", {
                                            className: e8().programDetailsContainer,
                                            children: [(0,
                                            a.jsxs)("div", {
                                                className: e8().programInfo,
                                                children: [(0,
                                                a.jsxs)("div", {
                                                    className: e8().infoItem,
                                                    children: [(0,
                                                    a.jsxs)("svg", {
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        width: "16",
                                                        height: "16",
                                                        viewBox: "0 0 16 16",
                                                        fill: "none",
                                                        children: [(0,
                                                        a.jsx)("path", {
                                                            d: "M7.52282 0.927366C7.80715 0.758593 8.1994 0.758586 8.48373 0.927349L13.1826 3.71623C14.4037 4.44098 13.7517 5.97057 12.2217 5.97057H3.78535C2.25537 5.97057 1.60338 4.44104 2.8244 3.71626L7.52282 0.927366Z",
                                                            style: {
                                                                stroke: "var(--button-color-1)"
                                                            },
                                                            strokeWidth: "1.5"
                                                        }), (0,
                                                        a.jsx)("line", {
                                                            x1: "2.9375",
                                                            y1: "14.4512",
                                                            x2: "13.0619",
                                                            y2: "14.4512",
                                                            style: {
                                                                stroke: "var(--button-color-1)"
                                                            },
                                                            strokeWidth: "1.5",
                                                            strokeLinecap: "round"
                                                        }), (0,
                                                        a.jsx)("path", {
                                                            d: "M4.13281 7.875V12.6812M9.3026 12.6812V7.875M11.8875 12.6812V7.875M6.71771 12.6812V7.875",
                                                            style: {
                                                                stroke: "var(--button-color-1)"
                                                            },
                                                            strokeWidth: "1.5",
                                                            strokeLinecap: "round"
                                                        }), (0,
                                                        a.jsx)("circle", {
                                                            cx: "7.99848",
                                                            cy: "3.78949",
                                                            r: "0.795352",
                                                            style: {
                                                                fill: "var(--button-color-1)"
                                                            }
                                                        })]
                                                    }), (0,
                                                    a.jsx)("span", {
                                                        children: e.universityName
                                                    })]
                                                }), (0,
                                                a.jsxs)("div", {
                                                    className: e8().infoItem,
                                                    children: [(0,
                                                    a.jsxs)("svg", {
                                                        width: "16",
                                                        height: "16",
                                                        viewBox: "0 0 16 16",
                                                        fill: "none",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: [(0,
                                                        a.jsx)("path", {
                                                            d: "M2.67188 9.9987C2.67188 9.9987 3.33854 9.33203 5.33854 9.33203C7.33854 9.33203 8.67187 10.6654 10.6719 10.6654C12.6719 10.6654 13.3385 9.9987 13.3385 9.9987V1.9987C13.3385 1.9987 12.6719 2.66536 10.6719 2.66536C8.67187 2.66536 7.33854 1.33203 5.33854 1.33203C3.33854 1.33203 2.67188 1.9987 2.67188 1.9987V9.9987Z",
                                                            style: {
                                                                stroke: "var(--button-color-1)"
                                                            },
                                                            strokeWidth: "1.5",
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round"
                                                        }), (0,
                                                        a.jsx)("path", {
                                                            d: "M2.67188 14.6667V10",
                                                            style: {
                                                                stroke: "var(--button-color-1)"
                                                            },
                                                            strokeWidth: "1.5",
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round"
                                                        })]
                                                    }), (0,
                                                    a.jsx)("span", {
                                                        children: e.country
                                                    })]
                                                }), c && (0,
                                                a.jsxs)("div", {
                                                    className: e8().infoItem,
                                                    children: [(0,
                                                    a.jsx)("div", {
                                                        className: e8().toggleControl,
                                                        children: (0,
                                                        a.jsxs)("div", {
                                                            className: "".concat(e8().formCheck, " ").concat(e8().formSwitch),
                                                            children: [(0,
                                                            a.jsx)("input", {
                                                                className: e8().formCheckInput,
                                                                type: "checkbox",
                                                                role: "switch",
                                                                id: "benefitOfDoubt_".concat(e.id),
                                                                checked: e.isBenefitOfDoubtCourse || !1,
                                                                onChange: t => {
                                                                    var r, l;
                                                                    return r = e.id,
                                                                    l = t.target.checked,
                                                                    void C(e => e.map(e => e.id === r ? {
                                                                        ...e,
                                                                        isBenefitOfDoubtCourse: l
                                                                    } : e))
                                                                }
                                                            }), (0,
                                                            a.jsx)("label", {
                                                                className: e8().formCheckLabel,
                                                                htmlFor: "benefitOfDoubt_".concat(e.id)
                                                            })]
                                                        })
                                                    }), (0,
                                                    a.jsx)("span", {
                                                        children: "Benefit of Doubt"
                                                    }), (0,
                                                    a.jsx)("div", {
                                                        style: {
                                                            display: "inline-block"
                                                        },
                                                        children: (0,
                                                        a.jsx)(eu, {
                                                            content: "Subject to acceptance from university based on evaluation of student profile.",
                                                            placement: "bottom",
                                                            children: (0,
                                                            a.jsx)("svg", {
                                                                width: "16",
                                                                height: "16",
                                                                viewBox: "0 0 16 16",
                                                                fill: "none",
                                                                className: e8().infoIcon,
                                                                children: (0,
                                                                a.jsx)("path", {
                                                                    d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 5v4M8 11h.01",
                                                                    stroke: "#226CF5",
                                                                    strokeWidth: "1.5",
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round"
                                                                })
                                                            })
                                                        })
                                                    })]
                                                })]
                                            }), (0,
                                            a.jsxs)("div", {
                                                className: e8().programDetails,
                                                children: [(0,
                                                a.jsxs)("div", {
                                                    className: e8().intakeCell,
                                                    children: [(0,
                                                    a.jsx)("div", {
                                                        className: e8().intakeHeaderCell,
                                                        children: "Intake"
                                                    }), (0,
                                                    a.jsx)(eb.A, {
                                                        placeholder: "Select Intake",
                                                        options: r,
                                                        value: e.intake ? {
                                                            label: e.intake,
                                                            value: e.intake
                                                        } : null,
                                                        setSelectedValue: t => ( (e, t) => {
                                                            C(r => r.map(r => r.id === e ? {
                                                                ...r,
                                                                intake: (null == t ? void 0 : t.value) || t
                                                            } : r)),
                                                            b(t => ({
                                                                ...t,
                                                                [e]: []
                                                            }))
                                                        }
                                                        )(e.id, t),
                                                        labelKey: "label",
                                                        valueKey: "value",
                                                        isMulti: !1,
                                                        isClearable: !1,
                                                        customStyles: f,
                                                        className: e8().customSelectForModal
                                                    })]
                                                }), (0,
                                                a.jsxs)("div", {
                                                    className: e8().yearCell,
                                                    children: [(0,
                                                    a.jsx)("div", {
                                                        className: e8().yearHeaderCell,
                                                        children: "Year"
                                                    }), (0,
                                                    a.jsx)(eb.A, {
                                                        placeholder: "Select Year",
                                                        options: v,
                                                        value: e.year ? {
                                                            label: e.year.toString(),
                                                            value: e.year
                                                        } : null,
                                                        setSelectedValue: t => ( (e, t) => {
                                                            C(r => r.map(r => r.id === e ? {
                                                                ...r,
                                                                year: (null == t ? void 0 : t.value) || t
                                                            } : r)),
                                                            b(t => ({
                                                                ...t,
                                                                [e]: []
                                                            }))
                                                        }
                                                        )(e.id, t),
                                                        labelKey: "label",
                                                        valueKey: "value",
                                                        isMulti: !1,
                                                        isClearable: !1,
                                                        customStyles: f,
                                                        className: e8().customSelectForModal
                                                    })]
                                                })]
                                            })]
                                        }), y[e.id] && y[e.id].length > 0 && (0,
                                        a.jsx)("div", {
                                            className: e8().errorItemIntake,
                                            children: y[e.id].map( (e, t) => (0,
                                            a.jsxs)("div", {
                                                className: e8().errorSelectIntake,
                                                children: [(0,
                                                a.jsx)("div", {
                                                    children: (0,
                                                    a.jsx)("svg", {
                                                        width: "24",
                                                        height: "25",
                                                        viewBox: "0 0 24 25",
                                                        fill: "none",
                                                        xmlns: "http://www.w3.org/2000/svg",
                                                        children: (0,
                                                        a.jsxs)("g", {
                                                            id: "report",
                                                            children: [(0,
                                                            a.jsx)("mask", {
                                                                id: "mask0_32_54",
                                                                style: {
                                                                    maskType: "alpha"
                                                                },
                                                                maskUnits: "userSpaceOnUse",
                                                                x: "0",
                                                                y: "0",
                                                                width: "24",
                                                                height: "25",
                                                                children: (0,
                                                                a.jsx)("rect", {
                                                                    id: "Bounding box",
                                                                    y: "0.199982",
                                                                    width: "24",
                                                                    height: "24",
                                                                    fill: "#D9D9D9"
                                                                })
                                                            }), (0,
                                                            a.jsx)("g", {
                                                                mask: "url(#mask0_32_54)",
                                                                children: (0,
                                                                a.jsx)("path", {
                                                                    id: "report_2",
                                                                    d: "M12 17.2C12.2833 17.2 12.5208 17.1041 12.7125 16.9125C12.9042 16.7208 13 16.4833 13 16.2C13 15.9166 12.9042 15.6791 12.7125 15.4875C12.5208 15.2958 12.2833 15.2 12 15.2C11.7167 15.2 11.4792 15.2958 11.2875 15.4875C11.0958 15.6791 11 15.9166 11 16.2C11 16.4833 11.0958 16.7208 11.2875 16.9125C11.4792 17.1041 11.7167 17.2 12 17.2ZM11 13.2H13V7.19998H11V13.2ZM8.25 21.2L3 15.95V8.44998L8.25 3.19998H15.75L21 8.44998V15.95L15.75 21.2H8.25ZM9.1 19.2H14.9L19 15.1V9.29998L14.9 5.19998H9.1L5 9.29998V15.1L9.1 19.2Z",
                                                                    fill: "#C61F1F"
                                                                })
                                                            })]
                                                        })
                                                    })
                                                }), (0,
                                                a.jsx)("p", {
                                                    children: e
                                                })]
                                            }, t))
                                        })]
                                    }, e.id)
                                }
                                )
                            })
                        }), c && (0,
                        B.Xl)(d) && (0,
                        a.jsxs)("div", {
                            className: e8().commentsSection,
                            children: [(0,
                            a.jsx)("h3", {
                                className: e8().commentsHeading,
                                children: "Additional Comments For Partner"
                            }), (0,
                            a.jsx)("div", {
                                className: e8().commentsInputContainer,
                                children: (0,
                                a.jsx)("input", {
                                    className: e8().commentsInput,
                                    type: "text",
                                    placeholder: "Add comments here...",
                                    value: N,
                                    onChange: e => M(e.target.value),
                                    maxLength: 500
                                })
                            })]
                        })]
                    })
                }), I && (0,
                a.jsx)(S.A, {
                    show: !!I,
                    onHide: E,
                    modalTitle: "Confirm the action",
                    className: e8().confirmActionModal,
                    modalTitleClass: e8().confirmationModalTitle,
                    backdropClassName: e8().confirmActionModalBackdrop,
                    modalFooter: (0,
                    a.jsxs)("div", {
                        className: e8().modalFooterButtons,
                        children: [(0,
                        a.jsx)("button", {
                            className: e8().cancelBtn,
                            onClick: E,
                            children: "Cancel"
                        }), (0,
                        a.jsx)("button", {
                            className: e8().okBtn,
                            onClick: () => {
                                if (I) {
                                    h(Number(I));
                                    let e = k.filter(e => e.id !== I);
                                    C(e),
                                    b(e => {
                                        let t = {
                                            ...e
                                        };
                                        return delete t[I],
                                        t
                                    }
                                    ),
                                    F(null),
                                    0 === e.length && r()
                                }
                            }
                            ,
                            children: "OK"
                        })]
                    }),
                    children: (0,
                    a.jsxs)("div", {
                        className: e8().modalContentWrapper,
                        children: [(0,
                        a.jsx)("h3", {
                            className: e8().confirmationTitle,
                            children: "Are you sure?"
                        }), (0,
                        a.jsx)("p", {
                            className: e8().confirmationText,
                            children: "You are about to remove a shortlisted course!"
                        })]
                    })
                })]
            })
        }
        ;
        var e7 = r(35803)
          , e9 = r(99557)
          , te = r.n(e9);
        let tt = e => {
            let {formattedOpenIntakes: t=[], formattedClosedIntakes: r=[]} = e;
            return (0,
            a.jsxs)("div", {
                className: p().openCloseIntakeWrapper,
                children: [t.length > 0 && (0,
                a.jsxs)("div", {
                    className: p().openIntakeDiv,
                    children: [(0,
                    a.jsx)("span", {
                        className: "".concat(p().intakeCard, " ").concat(p().openIntakeCard),
                        children: "Open"
                    }), t.map( (e, t) => (0,
                    a.jsx)("span", {
                        className: p().intakeCard,
                        children: e
                    }, t))]
                }), r.length > 0 && (0,
                a.jsxs)("div", {
                    className: p().closedIntakeDiv,
                    children: [(0,
                    a.jsx)("span", {
                        className: "".concat(p().intakeCard, " ").concat(p().closedIntakeCard),
                        children: "Closed"
                    }), r.map( (e, t) => (0,
                    a.jsxs)("div", {
                        className: "".concat(p().intakeCard, " ").concat(p().closedIntakeInfo),
                        children: [e.intake, (0,
                        a.jsx)(eu, {
                            content: (0,
                            a.jsxs)("div", {
                                className: p().closedIntakeInfoTooltip,
                                children: [e.reason && (0,
                                a.jsxs)("div", {
                                    children: [(0,
                                    a.jsx)("span", {
                                        children: "Reason :"
                                    }), " ", e.reason]
                                }), e.remarks && (0,
                                a.jsxs)("div", {
                                    children: [(0,
                                    a.jsx)("span", {
                                        children: "Remarks :"
                                    }), " ", e.remarks]
                                })]
                            }),
                            children: (0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "16",
                                height: "17",
                                viewBox: "0 0 16 17",
                                fill: "none",
                                style: {
                                    cursor: "pointer"
                                },
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M7.9987 15.1673C11.6806 15.1673 14.6654 12.1825 14.6654 8.50065C14.6654 4.81875 11.6806 1.83398 7.9987 1.83398C4.3168 1.83398 1.33203 4.81875 1.33203 8.50065C1.33203 12.1825 4.3168 15.1673 7.9987 15.1673Z",
                                    stroke: "var(--button-color-1)",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M8 11.1667V8.5",
                                    stroke: "var(--button-color-1)",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M8 5.83301H8.0075",
                                    stroke: "var(--button-color-1)",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })
                        })]
                    }, t))]
                })]
            })
        }
          , tr = e => {
            let {program: t, handleRemoveProgram: r, headerObject: l, isStaffUser: n=!1, handleSingleCourseApply: o= () => {}
            } = e
              , {quickFilters: s, baseFilterData: d} = (0,
            x.$)()
              , {userData: c} = (0,
            ex.n)()
              , u = (0,
            w.useSearchParams)()
              , {sid: h} = (0,
            i.useMemo)( () => ({
                sid: null == u ? void 0 : u.get("sid")
            }), [u])
              , [m,p] = (0,
            i.useState)(!1)
              , [_,v] = (0,
            i.useState)(null)
              , [g,f] = (0,
            i.useState)(!1)
              , S = (0,
            I.mV)(null == t ? void 0 : t.highlights, s)
              , k = (0,
            i.useMemo)( () => eS(c), [c])
              , C = (0,
            i.useMemo)( () => null == t ? void 0 : t.isDeadlinePassed, [null == t ? void 0 : t.isDeadlinePassed])
              , {shouldTruncate: y, displayedConcentrations: b} = (0,
            i.useMemo)( () => {
                let e = (null == t ? void 0 : t.concentrations) || ""
                  , r = e.length > M.PT
                  , l = r && !g ? e.substring(0, M.PT) : e;
                return {
                    shouldTruncate: r,
                    displayedConcentrations: l
                }
            }
            , [null == t ? void 0 : t.concentrations, g]);
            (0,
            i.useEffect)( () => {
                let e = () => {
                    let e = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
                      , t = [];
                    e.forEach(e => {
                        let r = new window.bootstrap.Tooltip(e);
                        t.push(r),
                        e.addEventListener("shown.bs.tooltip", () => {
                            t.forEach(e => {
                                e !== r && e._isEnabled && e.hide()
                            }
                            )
                        }
                        )
                    }
                    )
                }
                ;
                if (window.bootstrap)
                    e();
                else {
                    let t = setInterval( () => {
                        window.bootstrap && (e(),
                        clearInterval(t))
                    }
                    , 100)
                }
                return () => {
                    [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]')).forEach(e => {
                        let t = window.bootstrap.Tooltip.getInstance(e);
                        t && t.dispose()
                    }
                    )
                }
            }
            , []);
            let j = () => (0,
            a.jsx)("div", {
                className: te().modalCourseCorrectionsRequestLink,
                children: (0,
                a.jsx)("a", {
                    className: te().modalCourseCorrectionsRequestLinkUnderline,
                    onClick: e => {
                        e.preventDefault(),
                        v({
                            id: t.id,
                            name: t.title,
                            universityName: t.university
                        }),
                        p(!0)
                    }
                    ,
                    children: "Something's not right?"
                })
            });
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsxs)("div", {
                    className: te().resultCard,
                    children: [(0,
                    a.jsxs)("div", {
                        className: te().cardHeaderContainer,
                        children: [(0,
                        a.jsxs)("div", {
                            children: [(0,
                            a.jsx)("h3", {
                                className: te().programName,
                                children: (0,
                                a.jsx)("a", {
                                    className: "u-link-v5 universityName font-size18 font-bold",
                                    href: "".concat("https://www.coursefinder.ai", "/SearchProgram/CourseDetail?uid=").concat(btoa(String(t.id)), "&year=").concat(d.year),
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: null == t ? void 0 : t.title
                                })
                            }), (0,
                            a.jsx)("div", {
                                className: te().highlightBadgeWrap,
                                children: S.filter(e => e && e.color).map( (e, t) => {
                                    let r = e.id ? "highlight-".concat(e.id) : "highlight-".concat(e.name || "unknown", "-").concat(t)
                                      , l = (0,
                                    a.jsxs)("span", {
                                        className: te().highlightBadge,
                                        style: {
                                            backgroundColor: e.color
                                        },
                                        children: [(0,
                                        a.jsx)("span", {
                                            className: te().materialSymbolsRounded,
                                            children: e.icon
                                        }), e.name]
                                    }, r);
                                    return e.description ? (0,
                                    a.jsx)(eu, {
                                        content: e.description,
                                        placement: "bottom",
                                        children: l
                                    }, r) : l
                                }
                                )
                            }), (0,
                            a.jsxs)("div", {
                                className: te().uniCountryPanel + " clearfix",
                                children: [(0,
                                a.jsxs)("div", {
                                    className: te().universityProgram,
                                    "data-unicount": "124_false",
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: te().iconBlue,
                                        children: (0,
                                        a.jsxs)("svg", {
                                            xmlns: "http://www.w3.org/2000/svg",
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 16 16",
                                            fill: "none",
                                            children: [(0,
                                            a.jsx)("path", {
                                                d: "M7.52282 0.927366C7.80715 0.758593 8.1994 0.758586 8.48373 0.927349L13.1826 3.71623C14.4037 4.44098 13.7517 5.97057 12.2217 5.97057H3.78535C2.25537 5.97057 1.60338 4.44104 2.8244 3.71626L7.52282 0.927366Z",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5"
                                            }), (0,
                                            a.jsx)("line", {
                                                x1: "2.9375",
                                                y1: "14.4512",
                                                x2: "13.0619",
                                                y2: "14.4512",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M4.13281 7.875V12.6812M9.3026 12.6812V7.875M11.8875 12.6812V7.875M6.71771 12.6812V7.875",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round"
                                            }), (0,
                                            a.jsx)("circle", {
                                                cx: "7.99848",
                                                cy: "3.78949",
                                                r: "0.795352",
                                                fill: "var(--button-color-1)"
                                            })]
                                        })
                                    }), (0,
                                    a.jsx)("div", {
                                        className: te().conText,
                                        children: null == t ? void 0 : t.university
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: te().countryDiv,
                                    children: [(0,
                                    a.jsx)("div", {
                                        className: te().iconBlue,
                                        children: (0,
                                        a.jsxs)("svg", {
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 16 16",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            children: [(0,
                                            a.jsx)("path", {
                                                d: "M2.67188 9.9987C2.67188 9.9987 3.33854 9.33203 5.33854 9.33203C7.33854 9.33203 8.67187 10.6654 10.6719 10.6654C12.6719 10.6654 13.3385 9.9987 13.3385 9.9987V1.9987C13.3385 1.9987 12.6719 2.66536 10.6719 2.66536C8.67187 2.66536 7.33854 1.33203 5.33854 1.33203C3.33854 1.33203 2.67188 1.9987 2.67188 1.9987V9.9987Z",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }), (0,
                                            a.jsx)("path", {
                                                d: "M2.67188 14.6667V10",
                                                stroke: "var(--button-color-1)",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })]
                                        })
                                    }), (0,
                                    a.jsxs)("div", {
                                        className: "conText",
                                        children: [null == t ? void 0 : t.country, (0,
                                        I.gI)(null == t ? void 0 : t.countryCode) && (0,
                                        a.jsx)("span", {
                                            className: "fi fi-".concat((0,
                                            I.gI)(null == t ? void 0 : t.countryCode)),
                                            style: {
                                                marginLeft: "6px"
                                            }
                                        })]
                                    })]
                                }), (0,
                                a.jsx)("div", {
                                    style: {
                                        clear: "both"
                                    }
                                })]
                            })]
                        }), (k || (null == t ? void 0 : t.isEligible) && (!n || !!h)) && (0,
                        a.jsxs)("button", {
                            className: "".concat(te().cardApplyButton, " ").concat(C ? te().disabled : ""),
                            onClick: e => {
                                e.stopPropagation(),
                                C || o({
                                    id: t.id,
                                    name: t.title,
                                    country: t.country,
                                    universityName: t.university,
                                    universityId: t.universityId,
                                    countryId: t.countryId,
                                    studyLevelId: t.studyLevelId,
                                    intakes: t.intakes
                                })
                            }
                            ,
                            disabled: C,
                            children: ["Apply", (0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M4.16406 10H15.8307",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 4.16797L15.8333 10.0013L10 15.8346",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })]
                        }), (0,
                        a.jsxs)("button", {
                            className: te().removeButton,
                            onClick: () => {
                                r(t.id)
                            }
                            ,
                            type: "button",
                            children: [(0,
                            a.jsxs)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M2.5 5H4.16667H17.5",
                                    stroke: "#FF1A2F",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M15.8346 4.9974V16.6641C15.8346 17.1061 15.659 17.53 15.3465 17.8426C15.0339 18.1551 14.61 18.3307 14.168 18.3307H5.83464C5.39261 18.3307 4.96868 18.1551 4.65612 17.8426C4.34356 17.53 4.16797 17.1061 4.16797 16.6641V4.9974M6.66797 4.9974V3.33073C6.66797 2.8887 6.84356 2.46478 7.15612 2.15222C7.46869 1.83966 7.89261 1.66406 8.33464 1.66406H11.668C12.11 1.66406 12.5339 1.83966 12.8465 2.15222C13.159 2.46478 13.3346 2.8887 13.3346 3.33073V4.9974",
                                    stroke: "#FF1A2F",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            }), "Remove"]
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: te().cardContent,
                        children: [(0,
                        a.jsxs)("div", {
                            className: "".concat(te().fontSize16, " ").concat(te().clearfix),
                            children: [(0,
                            a.jsxs)("div", {
                                className: te().divintake,
                                children: [(0,
                                a.jsx)("div", {
                                    className: te().intakeIconDiv,
                                    children: (0,
                                    a.jsx)("span", {
                                        children: (0,
                                        a.jsx)("b", {
                                            className: te().greyLabel,
                                            children: "Intakes: "
                                        })
                                    })
                                }), (0,
                                a.jsx)(tt, {
                                    formattedOpenIntakes: null == t ? void 0 : t.formattedOpenIntakes,
                                    formattedClosedIntakes: null == t ? void 0 : t.formattedClosedIntakes
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: "".concat(te().gridRow, " ").concat(n && !(null == t ? void 0 : t.concentrations) && te().durationAndSomethingNotRight),
                                children: [(0,
                                a.jsxs)("div", {
                                    className: "".concat(te().searchResultItems, " ").concat(te().durationdiv, " ").concat(te().gridColHalf),
                                    children: [(0,
                                    a.jsx)("b", {
                                        className: te().greyLabel,
                                        children: "Duration: "
                                    }), null == t ? void 0 : t.duration]
                                }), n && !(null == t ? void 0 : t.concentrations) && (0,
                                a.jsx)(j, {}), !n && (0,
                                a.jsx)("div", {
                                    className: "".concat(te().flexDisplay, "  ").concat(te().gridColHalf),
                                    children: (0,
                                    a.jsxs)("div", {
                                        className: "".concat(te().tutionDiv, " ").concat(te().leftBorder),
                                        children: [(0,
                                        a.jsx)("b", {
                                            className: te().greyLabel,
                                            children: "Yearly Tuition Fee: "
                                        }), null == t ? void 0 : t.tuitionFee]
                                    })
                                })]
                            }), !n && (0,
                            a.jsxs)("div", {
                                className: te().gridRow,
                                children: [(null == c ? void 0 : c.showcommission) && (0,
                                a.jsx)("div", {
                                    className: "".concat(te().commissionDiv, " ").concat(te().blockDisplay, " ").concat(te().gridColHalf),
                                    children: (0,
                                    a.jsxs)("div", {
                                        className: te().dFlexCommission,
                                        children: [(0,
                                        a.jsx)("b", {
                                            className: te().greyLabel,
                                            children: "Expected Commission: "
                                        }), (0,
                                        a.jsx)("span", {
                                            className: te().comtxt,
                                            children: (null == t ? void 0 : t.commission) || "NA"
                                        }), (0,
                                        a.jsx)(eu, {
                                            content: (null == t ? void 0 : t.commissionToolTipMessage) || "Expected commission is indicative only. The actual amount may vary. The displayed amount is only the Partner's share.",
                                            placement: "top",
                                            className: te().commissionTooltipTrigger,
                                            children: (0,
                                            a.jsxs)("svg", {
                                                xmlns: "http://www.w3.org/2000/svg",
                                                width: "16",
                                                height: "17",
                                                viewBox: "0 0 16 17",
                                                fill: "none",
                                                style: {
                                                    cursor: "pointer"
                                                },
                                                children: [(0,
                                                a.jsx)("path", {
                                                    d: "M7.9987 15.1673C11.6806 15.1673 14.6654 12.1825 14.6654 8.50065C14.6654 4.81875 11.6806 1.83398 7.9987 1.83398C4.3168 1.83398 1.33203 4.81875 1.33203 8.50065C1.33203 12.1825 4.3168 15.1673 7.9987 15.1673Z",
                                                    stroke: "var(--button-color-1)",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0,
                                                a.jsx)("path", {
                                                    d: "M8 11.1667V8.5",
                                                    stroke: "var(--button-color-1)",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0,
                                                a.jsx)("path", {
                                                    d: "M8 5.83301H8.0075",
                                                    stroke: "var(--button-color-1)",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })]
                                            })
                                        })]
                                    })
                                }), (0,
                                a.jsxs)("div", {
                                    className: "".concat(te().applicationDiv, " ").concat((null == c ? void 0 : c.showcommission) && te().leftBorder, " ").concat(te().gridColHalf),
                                    children: [(0,
                                    a.jsx)("b", {
                                        className: te().greyLabel,
                                        children: "Application Fee: "
                                    }), null == t ? void 0 : t.applicationFee]
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: "".concat(te().concentrationAndSomethingNotRight, " ").concat(!(null == t ? void 0 : t.concentrations) && te().gap0),
                                children: [(0,
                                a.jsx)("div", {
                                    children: (null == t ? void 0 : t.concentrations) && (0,
                                    a.jsx)("div", {
                                        className: "".concat(te().concentrationsSection, " ").concat(te().collapsibleGroup),
                                        children: (0,
                                        a.jsx)("div", {
                                            className: "".concat(te().courseDescription, " ").concat(te().clearfix),
                                            children: (0,
                                            a.jsxs)("div", {
                                                className: te().courseDescriptionContent,
                                                children: [(0,
                                                a.jsx)("b", {
                                                    className: te().greyLabel,
                                                    children: "Concentrations: "
                                                }), (0,
                                                a.jsxs)("span", {
                                                    className: te().courseDescriptionText,
                                                    children: [b, y && (0,
                                                    a.jsx)("a", {
                                                        href: "#",
                                                        className: te().readMoreLink,
                                                        onClick: e => {
                                                            e.preventDefault(),
                                                            f(!g)
                                                        }
                                                        ,
                                                        children: g ? " ...less" : " ...read more"
                                                    })]
                                                })]
                                            })
                                        })
                                    })
                                }), (!n || (null == t ? void 0 : t.concentrations)) && (0,
                                a.jsx)(j, {})]
                            })]
                        }), (0,
                        a.jsx)("div", {
                            className: te().rankingDetails,
                            children: (0,
                            a.jsx)("div", {
                                className: te().rankingsContainer,
                                children: t.rankings.map( (e, t) => (0,
                                a.jsxs)("div", {
                                    className: te().rankBorder,
                                    children: [(0,
                                    a.jsx)("span", {
                                        className: te().rank,
                                        children: e.rank
                                    }), (0,
                                    a.jsxs)("span", {
                                        className: te().ranking,
                                        children: [" ", e.context]
                                    })]
                                }, t))
                            })
                        })]
                    })]
                }), (0,
                a.jsx)(eV, {
                    show: m,
                    onHide: () => {
                        p(!1),
                        v(null)
                    }
                    ,
                    programId: null == _ ? void 0 : _.id,
                    headerObject: l
                })]
            })
        }
        ;
        var tl = r(38890)
          , ta = r.n(tl);
        let tn = e => {
            let {isSearching: t=!1, searchError: r=null, selectedPrograms: l=[], onBackToSearchResults: n, headerObject: o={}, isQuickFiltersEnabled: i, isStaffUser: s, handleRemoveProgram: d, handleSingleCourseApply: c} = e
              , {advancedFilterData: u} = (0,
            x.$)()
              , h = l && l.length > 0;
            return (0,
            a.jsx)("div", {
                className: ta().landingPage,
                children: !t && !r && (0,
                a.jsx)("div", {
                    className: ta().selectedProgramsSection,
                    children: (0,
                    a.jsxs)("div", {
                        className: ta().selectedProgramsContainer,
                        children: [(0,
                        a.jsxs)("div", {
                            className: ta().selectedProgramsHeader,
                            children: [(0,
                            a.jsx)("h2", {
                                className: ta().selectedProgramsTitle,
                                children: "Selected Programs"
                            }), n && (0,
                            a.jsx)("a", {
                                href: "#",
                                className: ta().backToSearchLink,
                                onClick: e => {
                                    e.preventDefault(),
                                    n()
                                }
                                ,
                                children: "Back to Search Results"
                            })]
                        }), h ? (0,
                        a.jsx)("div", {
                            className: ta().resultsGrid,
                            children: l.map( (e, t) => {
                                var r;
                                let l = (0,
                                I.Mr)(e, u)
                                  , n = {
                                    id: e.Id,
                                    title: e.Name,
                                    highlights: i ? e.Highlights : [],
                                    university: e.universityName,
                                    universityId: e.UniversityId,
                                    country: e.universityCountry,
                                    countryCode: e.CohortCountryCode,
                                    formattedOpenIntakes: e.formattedOpenIntakes,
                                    formattedClosedIntakes: e.formattedClosedIntakes,
                                    duration: e.Duration ? "".concat(e.Duration, " Month(s)") : "",
                                    tuitionFee: e.TuitionFeeCurrency && e.Amount ? "".concat(e.TuitionFeeCurrency, " ").concat(null == (r = parseFloat(e.Amount)) ? void 0 : r.toFixed(0)) : "",
                                    commission: e.CommissionCurrency && e.CommissionAmount ? "".concat(e.CommissionCurrency, " ").concat(parseFloat(e.CommissionAmount).toFixed(0)) : "",
                                    commissionToolTipMessage: e.commissionToolTipMessage,
                                    applicationFee: e.ApplicationFeeCurrency && void 0 !== e.ApplicationFeeAmt ? 0 === parseFloat(e.ApplicationFeeAmt) ? "No Application Fee" : "".concat(e.ApplicationFeeCurrency, " ").concat(parseFloat(e.ApplicationFeeAmt).toFixed(0)) : "",
                                    concentrations: e.Concentration || "",
                                    rankings: l,
                                    isEligible: (null == e ? void 0 : e.isEligible) || !1,
                                    isDeadlinePassed: (null == e ? void 0 : e.isDeadlinePassed) || !1,
                                    countryId: e.CountryId,
                                    studyLevelId: e.StudyLevelId,
                                    intakes: e.DisplayIntakes
                                };
                                return (0,
                                a.jsx)(tr, {
                                    program: n,
                                    headerObject: o,
                                    isStaffUser: s,
                                    handleRemoveProgram: d,
                                    handleSingleCourseApply: c
                                }, e.Id || t)
                            }
                            )
                        }) : (0,
                        a.jsx)(_, {})]
                    })
                })
            })
        }
        ;
        var to = r(96499);
        let ti = e => {
            var t, r;
            let {result: l, index: n, selectedPrograms: o, onProgramSelect: s, onOpenReportIssue: d, isStaffUser: c, isQuickFiltersEnabled: u, eligibilityDisabled: h, handleSingleCourseApply: m} = e
              , {userData: _} = (0,
            ex.n)()
              , [v,g] = (0,
            i.useState)(!1)
              , {eligibilityTab: f, baseFilterData: S, advancedFilterData: k, quickFilters: C} = (0,
            x.$)()
              , y = (0,
            w.useSearchParams)()
              , {sid: b} = (0,
            i.useMemo)( () => ({
                sid: null == y ? void 0 : y.get("sid")
            }), [y])
              , j = (0,
            i.useMemo)( () => (0,
            I.Mr)(l, k), [l, k])
              , N = (0,
            i.useMemo)( () => (0,
            I.mV)(l.Highlights, C), [null == l ? void 0 : l.Highlights, C])
              , F = (0,
            i.useMemo)( () => l.isDeadlinePassed, [null == l ? void 0 : l.isDeadlinePassed])
              , L = (0,
            i.useMemo)( () => parseFloat(null == l ? void 0 : l.CommissionAmount), [null == l ? void 0 : l.CommissionAmount])
              , B = () => (0,
            a.jsx)("div", {
                className: p().modalCourseCorrectionsRequestLink,
                children: (0,
                a.jsx)("a", {
                    className: "".concat(p().linkPrimary, " ").concat(p().textDark, " ").concat(p().ipadSpecific, " ").concat(p().underlinedLink),
                    onClick: e => {
                        e.preventDefault(),
                        d({
                            id: l.Id,
                            name: l.Name,
                            universityName: l.universityName || ""
                        })
                    }
                    ,
                    style: {
                        cursor: "pointer"
                    },
                    children: "Something's not right?"
                })
            });
            return (0,
            a.jsxs)("div", {
                className: "".concat(p().resultCard, " ").concat(o.includes(l.Id) ? p().selected : "", " ").concat(F || !l.isOpenCourse ? p().deadlinePassed : ""),
                children: [(0,
                a.jsxs)("div", {
                    className: p().cardHeader,
                    children: [(0,
                    a.jsx)("div", {
                        className: p().checkboxCustom,
                        children: (0,
                        a.jsxs)("label", {
                            className: p().containCheck,
                            children: [(0,
                            a.jsx)("input", {
                                type: "checkbox",
                                checked: o.includes(l.Id),
                                onChange: e => {
                                    e.stopPropagation(),
                                    s(l, e.target.checked)
                                }
                                ,
                                disabled: !l.isOpenCourse || f === M.Zf.NONELIGIBLE
                            }), (0,
                            a.jsx)("span", {
                                className: p().checkmark
                            }), (0,
                            a.jsx)("span", {
                                className: p().lever
                            })]
                        })
                    }), (0,
                    a.jsxs)("div", {
                        children: [(0,
                        a.jsx)("h3", {
                            className: p().programName,
                            children: (0,
                            a.jsx)("a", {
                                className: "".concat(p().uLinkV5, " ").concat(p().universityName, " ").concat(p().fontSize18, " ").concat(p().fontBold),
                                href: "".concat("https://www.coursefinder.ai", "/SearchProgram/CourseDetail?uid=").concat(btoa(String(l.Id)), "&year=").concat(S.year),
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: l.Name
                            })
                        }), u && (0,
                        a.jsx)("div", {
                            className: p().highlightBadgeWrap,
                            children: N.filter(e => e && e.color).map( (e, t) => {
                                let r = e.id ? "highlight-".concat(e.id) : "highlight-".concat(e.name || "unknown", "-").concat(t)
                                  , l = (0,
                                a.jsxs)("span", {
                                    className: p().highlightBadge,
                                    style: {
                                        backgroundColor: e.color
                                    },
                                    children: [(0,
                                    a.jsx)("span", {
                                        className: p().materialSymbolsRounded,
                                        children: e.icon
                                    }), e.name]
                                }, r);
                                return e.description ? (0,
                                a.jsx)(eu, {
                                    content: e.description,
                                    placement: "bottom",
                                    children: l
                                }, r) : l
                            }
                            )
                        }), (0,
                        a.jsxs)("div", {
                            className: "".concat(p().uniCountryPanel, " ").concat(p().clearfix),
                            children: [(0,
                            a.jsxs)("div", {
                                className: p().universityProgram,
                                "data-unicount": "124_false",
                                children: [(0,
                                a.jsx)("div", {
                                    className: p().iconBlue,
                                    children: (0,
                                    a.jsxs)("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 16 16",
                                        fill: "none",
                                        children: [(0,
                                        a.jsx)("path", {
                                            d: "M7.52282 0.927366C7.80715 0.758593 8.1994 0.758586 8.48373 0.927349L13.1826 3.71623C14.4037 4.44098 13.7517 5.97057 12.2217 5.97057H3.78535C2.25537 5.97057 1.60338 4.44104 2.8244 3.71626L7.52282 0.927366Z",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5"
                                        }), (0,
                                        a.jsx)("line", {
                                            x1: "2.9375",
                                            y1: "14.4512",
                                            x2: "13.0619",
                                            y2: "14.4512",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M4.13281 7.875V12.6812M9.3026 12.6812V7.875M11.8875 12.6812V7.875M6.71771 12.6812V7.875",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round"
                                        }), (0,
                                        a.jsx)("circle", {
                                            cx: "7.99848",
                                            cy: "3.78949",
                                            r: "0.795352",
                                            style: {
                                                fill: "var(--button-color-1)"
                                            }
                                        })]
                                    })
                                }), (0,
                                a.jsx)("div", {
                                    className: p().conText,
                                    children: (null == l ? void 0 : l.universityName) || ""
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: p().countryDiv,
                                children: [(0,
                                a.jsx)("div", {
                                    className: p().iconBlue,
                                    children: (0,
                                    a.jsxs)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 16 16",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: [(0,
                                        a.jsx)("path", {
                                            d: "M2.67188 9.9987C2.67188 9.9987 3.33854 9.33203 5.33854 9.33203C7.33854 9.33203 8.67187 10.6654 10.6719 10.6654C12.6719 10.6654 13.3385 9.9987 13.3385 9.9987V1.9987C13.3385 1.9987 12.6719 2.66536 10.6719 2.66536C8.67187 2.66536 7.33854 1.33203 5.33854 1.33203C3.33854 1.33203 2.67188 1.9987 2.67188 1.9987V9.9987Z",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M2.67188 14.6667V10",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })]
                                    })
                                }), (0,
                                a.jsxs)("div", {
                                    className: p().conText,
                                    children: [l.universityCountry, (0,
                                    I.gI)(l.CohortCountryCode) && (0,
                                    a.jsx)("span", {
                                        className: "fi fi-".concat((0,
                                        I.gI)(l.CohortCountryCode)),
                                        style: {
                                            marginLeft: "6px"
                                        }
                                    })]
                                })]
                            }), (0,
                            a.jsx)("div", {
                                style: {
                                    clear: "both"
                                }
                            })]
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: p().cardHeaderRight,
                        children: [l.isOpenCourse && !l.isEligible && l.eligibilityFailedReason && (0,
                        a.jsxs)("span", {
                            className: p().nonEligibleBadge,
                            children: ["Non-Eligible", (0,
                            a.jsx)(eu, {
                                content: l.eligibilityFailedReason,
                                className: p().nonEligibleTooltipTrigger,
                                children: (0,
                                a.jsxs)("svg", {
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: [(0,
                                    a.jsxs)("g", {
                                        clipPath: "url(#clip0_noneligible)",
                                        children: [(0,
                                        a.jsx)("path", {
                                            d: "M7.9987 14.6673C11.6806 14.6673 14.6654 11.6825 14.6654 8.00065C14.6654 4.31875 11.6806 1.33398 7.9987 1.33398C4.3168 1.33398 1.33203 4.31875 1.33203 8.00065C1.33203 11.6825 4.3168 14.6673 7.9987 14.6673Z",
                                            stroke: "#3B3B3B",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M8 10.6667V8",
                                            stroke: "#3B3B3B",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M8 5.33301H8.0075",
                                            stroke: "#3B3B3B",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })]
                                    }), (0,
                                    a.jsx)("defs", {
                                        children: (0,
                                        a.jsx)("clipPath", {
                                            id: "clip0_noneligible",
                                            children: (0,
                                            a.jsx)("rect", {
                                                width: "16",
                                                height: "16",
                                                fill: "white"
                                            })
                                        })
                                    })]
                                })
                            })]
                        }), F && (0,
                        a.jsx)("span", {
                            className: p().deadlinePassedBadge,
                            children: "Deadline Passed"
                        }), (h || (null == l ? void 0 : l.isEligible) && (!c || !!b)) && (0,
                        a.jsxs)("button", {
                            className: "".concat(p().cardApplyButton, " ").concat(F ? p().disabled : ""),
                            onClick: e => {
                                e.stopPropagation(),
                                F || m({
                                    id: l.Id,
                                    name: l.Name,
                                    country: l.universityCountry,
                                    universityName: l.universityName,
                                    universityId: l.UniversityId,
                                    countryId: l.CountryId,
                                    studyLevelId: l.StudyLevelId,
                                    intakes: l.DisplayIntakes
                                })
                            }
                            ,
                            disabled: F,
                            children: ["Apply", (0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M4.16406 10H15.8307",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M10 4.16797L15.8333 10.0013L10 15.8346",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })]
                        })]
                    })]
                }), (0,
                a.jsxs)("div", {
                    className: "".concat(p().cardContent, " ").concat(c && p().staffCardContent),
                    children: [(0,
                    a.jsxs)("div", {
                        className: p().divintake,
                        children: [(0,
                        a.jsx)("div", {
                            className: p().intakeIconDiv,
                            children: (0,
                            a.jsx)("span", {
                                children: (0,
                                a.jsx)("b", {
                                    className: p().greyLabel,
                                    children: "Intakes: "
                                })
                            })
                        }), (0,
                        a.jsx)(tt, {
                            formattedOpenIntakes: (null == l ? void 0 : l.formattedOpenIntakes) || [],
                            formattedClosedIntakes: (null == l ? void 0 : l.formattedClosedIntakes) || []
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: "".concat(p().fontSize16, " ").concat(p().clearfix),
                        children: [(0,
                        a.jsxs)("div", {
                            className: "".concat(p().gridRow, " ").concat(c && !(null == l ? void 0 : l.Concentration) && p().durationAndSomethingNotRight),
                            children: [(0,
                            a.jsxs)("div", {
                                className: "".concat(p().searchResultItems, " ").concat(p().durationdiv, " ").concat(p().gridColHalf),
                                children: [(0,
                                a.jsx)("b", {
                                    className: p().greyLabel,
                                    children: "Duration: "
                                }), null == l ? void 0 : l.Duration, " Month(s)"]
                            }), c && !(null == l ? void 0 : l.Concentration) && (0,
                            a.jsx)(B, {}), !c && (0,
                            a.jsxs)("div", {
                                className: "".concat(p().searchResultItems, " ").concat(p().blockDisplay, " ").concat(p().tutionDiv, " ").concat(p().flexDisplay, " ").concat(p().leftBorder, " ").concat(p().gridColHalf),
                                children: [(0,
                                a.jsx)("b", {
                                    className: p().greyLabel,
                                    children: "Yearly Tuition Fee: "
                                }), l.TuitionFeeCurrency || "-", " ", (null == (t = parseFloat(l.Amount)) ? void 0 : t.toFixed(0)) || "-"]
                            })]
                        }), !c && (0,
                        a.jsxs)("div", {
                            className: "".concat(p().gridRow, " ").concat(p().commissionDiv),
                            children: [(null == _ ? void 0 : _.showcommission) && (0,
                            a.jsxs)("div", {
                                className: "".concat(p().dFlexCommission, " ").concat(p().searchResultItems, " ").concat(p().gridColHalf),
                                children: [(0,
                                a.jsx)("b", {
                                    className: p().greyLabel,
                                    children: "Expected Commission: "
                                }), (0,
                                a.jsx)("span", {
                                    className: p().comtxt,
                                    children: Number.isNaN(L) ? "NA" : "".concat((null == l ? void 0 : l.CommissionCurrency) || "", " ").concat(L.toFixed(0))
                                }), (0,
                                a.jsx)(eu, {
                                    content: (null == l ? void 0 : l.commissionToolTipMessage) || "Expected commission is indicative only. The actual amount may vary. The displayed amount is only the Partner's share.",
                                    placement: "top",
                                    className: p().commissionTooltipTrigger,
                                    children: (0,
                                    a.jsxs)("svg", {
                                        xmlns: "http://www.w3.org/2000/svg",
                                        width: "16",
                                        height: "17",
                                        viewBox: "0 0 16 17",
                                        fill: "none",
                                        style: {
                                            cursor: "pointer"
                                        },
                                        children: [(0,
                                        a.jsx)("path", {
                                            d: "M7.9987 15.1673C11.6806 15.1673 14.6654 12.1825 14.6654 8.50065C14.6654 4.81875 11.6806 1.83398 7.9987 1.83398C4.3168 1.83398 1.33203 4.81875 1.33203 8.50065C1.33203 12.1825 4.3168 15.1673 7.9987 15.1673Z",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M8 11.1667V8.5",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        }), (0,
                                        a.jsx)("path", {
                                            d: "M8 5.83301H8.0075",
                                            style: {
                                                stroke: "var(--button-color-1)"
                                            },
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })]
                                    })
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: "".concat(p().applicationDiv, " ").concat(p().searchResultItems, " ").concat((null == _ ? void 0 : _.showcommission) && p().leftBorder, " ").concat(p().gridColHalf),
                                children: [(0,
                                a.jsx)("b", {
                                    className: p().greyLabel,
                                    children: "Application Fee: "
                                }), 0 === parseFloat(null == l ? void 0 : l.ApplicationFeeAmt) ? "No Application Fee" : "".concat(null == l ? void 0 : l.ApplicationFeeCurrency, " ").concat(null == (r = parseFloat(null == l ? void 0 : l.ApplicationFeeAmt)) ? void 0 : r.toFixed(0))]
                            })]
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: "".concat(p().concentrationAndSomethingNotRight, " ").concat(!(null == l ? void 0 : l.Concentration) && p().gap0),
                        children: [(0,
                        a.jsx)("div", {
                            children: (null == l ? void 0 : l.Concentration) && (0,
                            a.jsx)("div", {
                                className: "".concat(p().concentrationsSection, " ").concat(p().collapsibleGroup),
                                children: (0,
                                a.jsx)("div", {
                                    className: "".concat(p().courseDescription, " ").concat(p().clearfix),
                                    children: (0,
                                    a.jsxs)("div", {
                                        className: p().courseDescriptionContent,
                                        children: [(0,
                                        a.jsx)("b", {
                                            className: p().greyLabel,
                                            children: "Concentrations: "
                                        }), (0,
                                        a.jsxs)("span", {
                                            className: p().courseDescriptionText,
                                            children: [l.Concentration.length > M.PT && !v ? l.Concentration.substring(0, M.PT) : l.Concentration, l.Concentration.length > M.PT && (0,
                                            a.jsx)("a", {
                                                href: "#",
                                                className: p().readMoreLink,
                                                onClick: e => {
                                                    e.preventDefault(),
                                                    g(!v)
                                                }
                                                ,
                                                children: v ? " ...less" : " ...read more"
                                            })]
                                        })]
                                    })
                                })
                            })
                        }), (!c || (null == l ? void 0 : l.Concentration)) && (0,
                        a.jsx)(B, {})]
                    }), j.length > 0 && (0,
                    a.jsx)("div", {
                        className: p().rankingSection,
                        children: null == j ? void 0 : j.map( (e, t) => (0,
                        a.jsxs)("div", {
                            className: "".concat(p().rankBorder, " ").concat(p().rankingItem),
                            children: [(0,
                            a.jsx)("span", {
                                className: p().rank,
                                children: e.rank
                            }), (0,
                            a.jsx)("span", {
                                className: p().ranking,
                                children: e.context
                            })]
                        }, t))
                    })]
                })]
            }, n)
        }
          , ts = e => {
            let {groupPrograms: t={
                "": [],
                Eligible: [],
                NonEligible: []
            }, formattedCourses: r=[], searchError: l=null, onBackToSearch: n= () => {}
            , accessToken: o="", user: s=null, isLoadingRefineFilters: d=!1, headerObject: u={}, roleInfo: h, isQuickFiltersEnabled: m=!1} = e
              , {userData: v} = (0,
            ex.n)()
              , g = (0,
            i.useMemo)( () => eS(v), [v])
              , f = (0,
            w.useSearchParams)()
              , {sid: S, eid: k} = (0,
            i.useMemo)( () => ({
                sid: null == f ? void 0 : f.get("sid"),
                eid: null == f ? void 0 : f.get("eid")
            }), [f])
              , C = (0,
            i.useMemo)( () => (0,
            B.Xl)(h), [h])
              , {advancedFilterData: y, currentPage: b, sortOptions: j, setCurrentPage: F, featuredUniversities: L, eligibilityTab: E, setEligibilityTab: P, eligibilityData: T, enquiryData: R, sortBy: A, setSortBy: D, selectedPrograms: O, setSelectedPrograms: W, showSelectedPrograms: H, setShowSelectedPrograms: V, selectedProgramDetails: G, setSelectedProgramDetails: q} = (0,
            x.$)()
              , [U,Q] = i.useState("programs")
              , [Y,Z] = i.useState(!1)
              , [z,K] = i.useState(!1)
              , [X,J] = i.useState(!1)
              , [$,ee] = (0,
            i.useState)(null)
              , [et,er] = i.useState(!1)
              , [el,ea] = i.useState(!1)
              , [en,eo] = i.useState(!1)
              , [ei,es] = i.useState(!1)
              , [ed,ec] = (0,
            i.useState)(null)
              , [eh,em] = (0,
            i.useState)([])
              , [ep,e_] = (0,
            i.useState)(!1)
              , [ev,eg] = (0,
            i.useState)(null)
              , [ef,ek] = (0,
            i.useState)(null)
              , [eC,ew] = (0,
            i.useState)(!1)
              , [eN,eL] = (0,
            i.useState)(!1)
              , [eB,eE] = (0,
            i.useState)([])
              , [eT,eR] = (0,
            i.useState)(null)
              , eO = (0,
            i.useRef)(null)
              , eW = (0,
            i.useRef)(null)
              , eH = (0,
            i.useMemo)( () => Math.ceil((null == eh ? void 0 : eh.length) / M.T_), [eh])
              , eG = (0,
            N.BL)(H ? eW : eO, {
                threshold: .02
            });
            (0,
            i.useEffect)( () => {
                eH > 0 && b > eH && F(1)
            }
            , [eH, b, F]),
            (0,
            i.useEffect)( () => {
                em(t[E] || [])
            }
            , [E, t]),
            (0,
            i.useEffect)( () => {
                if ((null == E ? void 0 : E.length) > 0) {
                    var e;
                    let t = null == r || null == (e = r.filter(e => e.isEligible)) ? void 0 : e.map(e => e.Id);
                    O.forEach(e => {
                        t.includes(e) || e0(e)
                    }
                    )
                }
            }
            , [r, E]);
            let eq = e => {
                D(e),
                F(1)
            }
              , eU = (0,
            i.useMemo)( () => (0,
            I.od)(eh, A, y, L), [eh, A, y, L]);
            (0,
            i.useEffect)( () => {
                window.SORTED_COURSES = eU
            }
            , [eU]),
            (0,
            i.useEffect)( () => {
                let e = H ? eW.current : eO.current;
                if (!e)
                    return;
                let t = () => {
                    eR(e.clientWidth)
                }
                ;
                t();
                let r = null;
                return "undefined" != typeof ResizeObserver ? (r = new ResizeObserver( () => {
                    t()
                }
                )).observe(e) : window.addEventListener("resize", t),
                () => {
                    r ? r.disconnect() : window.removeEventListener("resize", t)
                }
            }
            , [H]);
            let eY = e => {
                let {data: t, children: r, innerRef: l, innerProps: n} = e
                  , o = t.isDisabled
                  , s = t.tooltipMessage
                  , [d,u] = (0,
                i.useState)(!1)
                  , [h,m] = (0,
                i.useState)({
                    top: 0,
                    left: 0
                })
                  , p = (0,
                i.useRef)(null);
                (0,
                i.useEffect)( () => {
                    if (d && p.current) {
                        let e = p.current.getBoundingClientRect();
                        m({
                            top: e.top + e.height / 2,
                            left: e.left - 8
                        })
                    }
                }
                , [d]);
                let _ = {
                    ...e,
                    innerRef: e => {
                        l && ("function" == typeof l ? l(e) : l.current = e),
                        p.current = e
                    }
                    ,
                    innerProps: {
                        ...n,
                        title: o && s ? s : void 0,
                        onMouseEnter: e => {
                            var t;
                            null == n || null == (t = n.onMouseEnter) || t.call(n, e),
                            o && s && u(!0)
                        }
                        ,
                        onMouseLeave: e => {
                            var t;
                            null == n || null == (t = n.onMouseLeave) || t.call(n, e),
                            u(!1)
                        }
                    }
                };
                return (0,
                a.jsxs)(a.Fragment, {
                    children: [(0,
                    a.jsx)(e7.c.Option, {
                        ..._,
                        children: r
                    }), o && s && d && "undefined" != typeof document && (0,
                    c.createPortal)((0,
                    a.jsx)("div", {
                        className: "tooltip",
                        style: {
                            position: "fixed",
                            zIndex: 9999,
                            pointerEvents: "none",
                            top: "".concat(h.top, "px"),
                            left: "".concat(h.left, "px"),
                            transform: "translate(-100%, -50%)",
                            opacity: 1,
                            visibility: "visible"
                        },
                        "data-popper-placement": "left",
                        children: (0,
                        a.jsxs)("div", {
                            className: "tooltip-content",
                            children: [(0,
                            a.jsx)("div", {
                                className: "text-content",
                                children: s
                            }), (0,
                            a.jsx)("i", {
                                className: "tooltip-arrow"
                            })]
                        })
                    }), document.body)]
                })
            }
              , {sortOptionsWithDisabled: eZ, isSortDisabled: ez} = (0,
            i.useMemo)( () => {
                let e = j.map(e => ({
                    ...e,
                    tooltipMessage: e.isDisabled ? "To sort, please select a single country in the country dropdown" : void 0
                }))
                  , t = e.filter(e => !e.isDisabled).length < 2;
                return {
                    sortOptionsWithDisabled: e,
                    isSortDisabled: t
                }
            }
            , [j])
              , eK = (e, t) => {
                let r = e.isDeadlinePassed;
                if (!t || !r) {
                    if (t && O.length + 1 > M.LH)
                        return void ek("You can shortlist up to ".concat(M.LH, " courses at a time."));
                    W(r => t ? [...r, e.Id] : r.filter(t => t !== e.Id)),
                    q(r => t ? [...r, {
                        id: e.Id,
                        name: e.Name,
                        country: e.universityCountry,
                        universityName: e.universityName,
                        universityId: e.UniversityId,
                        countryId: e.CountryId,
                        studyLevelId: e.StudyLevelId,
                        intakes: e.DisplayIntakes,
                        programData: e
                    }] : r.filter(t => t.id !== e.Id))
                }
            }
              , eJ = (0,
            i.useMemo)( () => null == eU ? void 0 : eU.slice((b - 1) * M.T_, b * M.T_), [b, eU])
              , e$ = () => {
                W([]),
                q([]),
                z && K(!1),
                H && V(!1)
            }
              , e0 = e => {
                W(t => t.filter(t => t !== e)),
                q(t => t.filter(t => t.id !== e)),
                1 === O.length && (ea(!1),
                K(!1))
            }
              , e1 = () => {
                F(1),
                P(E === M.Zf.ELIGIBLE ? M.Zf.NONELIGIBLE : M.Zf.ELIGIBLE)
            }
              , e2 = (0,
            i.useMemo)( () => !(null == eJ ? void 0 : eJ.some(e => e.isOpenCourse)) || E === M.Zf.NONELIGIBLE, [eJ, E])
              , e3 = (0,
            i.useMemo)( () => {
                var e;
                let t = null != (e = null == eJ ? void 0 : eJ.filter(e => e.isOpenCourse)) ? e : [];
                return !!t.length && t.every(e => O.includes(e.Id))
            }
            , [eJ, O])
              , e5 = (0,
            i.useMemo)( () => ep ? [ev] : G, [ep, ev, G])
              , e8 = e => {
                e_(!0),
                eg(e);
                let t = setTimeout( () => {
                    (null == T ? void 0 : T.studentId) ? es(!0) : (null == T ? void 0 : T.studentId) || S ? S && (ec({
                        id: atob(S)
                    }),
                    es(!0)) : eo(!0),
                    clearTimeout(t)
                }
                , 10)
            }
            ;
            return (0,
            a.jsx)("div", {
                className: p().searchResultsContainer,
                children: (0,
                a.jsxs)("div", {
                    className: p().mainContent,
                    children: [!H && (0,
                    a.jsx)(ey, {
                        token: o,
                        user: s,
                        partnerId: (null == v ? void 0 : v.id) || void 0,
                        isLoadingFilters: d,
                        roleInfo: h
                    }), (0,
                    a.jsxs)("main", {
                        className: p().searchResultsMain,
                        children: [H ? (0,
                        a.jsx)("div", {
                            ref: eW,
                            children: (0,
                            a.jsx)(tn, {
                                selectedPrograms: G.map(e => e.programData),
                                onBackToSearchResults: () => V(!1),
                                headerObject: u,
                                isStaffUser: C,
                                isQuickFiltersEnabled: m,
                                handleRemoveProgram: e0,
                                handleSingleCourseApply: e8
                            })
                        }) : (0,
                        a.jsxs)(a.Fragment, {
                            children: [(0,
                            a.jsxs)("div", {
                                className: p().resultsHeader,
                                children: [(0,
                                a.jsxs)("div", {
                                    className: p().resultsInfo,
                                    children: [(0,
                                    a.jsxs)("span", {
                                        className: p().resultsCount,
                                        children: [(null == eh ? void 0 : eh.length) || 0, " Programs found"]
                                    }), eH > 0 && (0,
                                    a.jsxs)("span", {
                                        className: p().pageInfo,
                                        children: ["Page ", b, " of ", eH]
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: p().resultsControls,
                                    children: [(0,
                                    a.jsxs)("div", {
                                        className: p().viewTabs,
                                        children: [(0,
                                        a.jsx)("button", {
                                            className: "".concat(p().tabBtn, " ").concat("programs" === U ? p().active : ""),
                                            onClick: () => Q("programs"),
                                            children: "Programs"
                                        }), (0,
                                        a.jsx)("button", {
                                            className: "".concat(p().universitiesTab, " ").concat(p().tabBtn, " ").concat("universities" === U ? p().active : ""),
                                            onClick: () => Q("universities"),
                                            children: "Universities"
                                        })]
                                    }), eH > 0 && (0,
                                    a.jsx)(ej, {
                                        totalPages: eH
                                    }), (0,
                                    a.jsxs)("div", {
                                        className: p().sortControls,
                                        children: [(0,
                                        a.jsx)("label", {
                                            children: "Sort By"
                                        }), ez ? (0,
                                        a.jsx)(eu, {
                                            content: "To sort, please select a single country in the country dropdown",
                                            placement: "top",
                                            children: (0,
                                            a.jsx)("div", {
                                                children: (0,
                                                a.jsx)(eb.A, {
                                                    placeholder: "Sort By",
                                                    options: eZ,
                                                    value: A,
                                                    setSelectedValue: eq,
                                                    labelKey: "name",
                                                    valueKey: "sortBy",
                                                    isMulti: !1,
                                                    isClearable: !1,
                                                    isDisabled: !0,
                                                    customOptionComponent: eY,
                                                    showSortArrows: !0
                                                })
                                            })
                                        }) : (0,
                                        a.jsx)(eb.A, {
                                            placeholder: "Sort By",
                                            options: eZ,
                                            value: A,
                                            setSelectedValue: eq,
                                            labelKey: "name",
                                            valueKey: "sortBy",
                                            isMulti: !1,
                                            isClearable: !1,
                                            isDisabled: !1,
                                            customOptionComponent: eY,
                                            showSortArrows: !0
                                        })]
                                    })]
                                })]
                            }), (0,
                            a.jsxs)("div", {
                                className: p().resultsGridContainer,
                                children: [(0,
                                a.jsx)("div", {
                                    className: p().selectionControlsPanel,
                                    children: (0,
                                    a.jsxs)("div", {
                                        className: p().selectionControls,
                                        children: [(0,
                                        a.jsxs)("div", {
                                            className: p().selectionControlsLeft,
                                            children: [(0,
                                            a.jsxs)("label", {
                                                className: p().selectAllCheckbox,
                                                children: [(0,
                                                a.jsx)("input", {
                                                    type: "checkbox",
                                                    checked: e3,
                                                    onChange: () => {
                                                        let e = eJ.filter(e => e.isOpenCourse);
                                                        if (e.every(e => O.includes(e.Id))) {
                                                            let t = e.map(e => e.Id);
                                                            W(e => e.filter(e => !t.includes(e))),
                                                            q(e => e.filter(e => !t.includes(e.id)))
                                                        } else {
                                                            if (O.length + e.length > M.LH)
                                                                return void ek("You can shortlist up to ".concat(M.LH, " courses at a time."));
                                                            let t = e.filter(e => !O.includes(e.Id)).map(e => e.Id)
                                                              , r = e.filter(e => !O.includes(e.Id)).map(e => ({
                                                                id: e.Id,
                                                                name: e.Name,
                                                                country: e.universityCountry,
                                                                universityName: e.universityName || "",
                                                                universityId: e.UniversityId,
                                                                countryId: e.CountryId,
                                                                studyLevelId: e.StudyLevelId,
                                                                intakes: e.DisplayIntakes,
                                                                programData: e
                                                            }));
                                                            W(e => [...e, ...t]),
                                                            q(e => [...e, ...r])
                                                        }
                                                    }
                                                    ,
                                                    disabled: e2
                                                }), (0,
                                                a.jsx)("span", {
                                                    className: p().checkmark
                                                }), (0,
                                                a.jsx)("span", {
                                                    children: "Select All"
                                                })]
                                            }), !!E && !g && (0,
                                            a.jsxs)("div", {
                                                className: p().eligibilityTabs,
                                                children: [(0,
                                                a.jsx)("button", {
                                                    type: "button",
                                                    className: "".concat(p().eligibilityTab, " ").concat(E === M.Zf.ELIGIBLE ? p().active : ""),
                                                    onClick: e1,
                                                    children: "Eligible"
                                                }), (0,
                                                a.jsx)("button", {
                                                    type: "button",
                                                    className: "".concat(p().eligibilityTab, " ").concat(E === M.Zf.NONELIGIBLE ? p().active : ""),
                                                    onClick: e1,
                                                    children: "Non-Eligible"
                                                })]
                                            })]
                                        }), O.length > 0 && (0,
                                        a.jsx)("a", {
                                            href: "#",
                                            className: p().viewSelectedLink,
                                            onClick: e => {
                                                e.preventDefault(),
                                                V(!0)
                                            }
                                            ,
                                            children: "View Selected Programs"
                                        })]
                                    })
                                }), (0,
                                a.jsx)("div", {
                                    className: p().searchResults,
                                    ref: eO,
                                    children: !l && (null == eJ ? void 0 : eJ.length) > 0 ? (0,
                                    a.jsxs)(a.Fragment, {
                                        children: [(0,
                                        a.jsx)("div", {
                                            className: p().resultsGrid,
                                            children: eJ.slice(0, 2).map( (e, t) => (0,
                                            a.jsx)(ti, {
                                                result: e,
                                                index: t,
                                                selectedPrograms: O,
                                                onProgramSelect: eK,
                                                onOpenReportIssue: e => {
                                                    ee(e),
                                                    J(!0)
                                                }
                                                ,
                                                isStaffUser: C,
                                                isQuickFiltersEnabled: m,
                                                eligibilityDisabled: g,
                                                handleSingleCourseApply: e8
                                            }, t))
                                        }), m && (0,
                                        a.jsx)(eX, {
                                            totalResults: (null == eh ? void 0 : eh.length) || 0
                                        }), eJ.length > 2 && (0,
                                        a.jsx)("div", {
                                            className: p().resultsGrid,
                                            children: eJ.slice(2).map( (e, t) => (0,
                                            a.jsx)(ti, {
                                                result: e,
                                                index: t,
                                                selectedPrograms: O,
                                                onProgramSelect: eK,
                                                onOpenReportIssue: e => {
                                                    ee(e),
                                                    J(!0)
                                                }
                                                ,
                                                isStaffUser: C,
                                                isQuickFiltersEnabled: m,
                                                eligibilityDisabled: g,
                                                handleSingleCourseApply: e8
                                            }, t))
                                        })]
                                    }) : (0,
                                    a.jsx)("div", {
                                        className: p().noResults,
                                        children: (0,
                                        a.jsx)(_, {})
                                    })
                                }), ((null == eh ? void 0 : eh.length) || 0) > 0 && (0,
                                a.jsxs)("div", {
                                    className: p().bottomPagination,
                                    children: [eH > 0 && (0,
                                    a.jsx)(ej, {
                                        totalPages: eH
                                    }), (0,
                                    a.jsxs)("div", {
                                        className: p().resultsSummary,
                                        children: ["Showing ", (b - 1) * M.T_ + 1, " -", " ", M.T_ * b > (null == eJ ? void 0 : eJ.length) + (b - 1) * M.T_ ? (null == eJ ? void 0 : eJ.length) + (b - 1) * M.T_ : M.T_ * b, " ", " of ", (null == eh ? void 0 : eh.length) || 0]
                                    })]
                                })]
                            })]
                        }), (null == eh ? void 0 : eh.length) > 0 && (0,
                        a.jsx)(eA, {
                            selectedCount: O.length,
                            onDeselectAll: e$,
                            onApply: () => {
                                O.length > 0 && (null == T ? void 0 : T.studentId) ? es(!0) : !(O.length > 0) || (null == T ? void 0 : T.studentId) || S ? O.length > 0 && S && (ec({
                                    id: atob(S)
                                }),
                                es(!0)) : eo(!0)
                            }
                            ,
                            onDownload: () => {
                                O.length > 0 && K(!0)
                            }
                            ,
                            onDownloadTop25: () => {
                                if (eh && 0 !== eh.length) {
                                    if (C && Object.keys(T).length > 0) {
                                        eE(eU.map(e => e.Id)),
                                        Z(!0);
                                        return
                                    }
                                    eE(eU.slice(0, 25).map(e => e.Id)),
                                    Z(!0)
                                }
                            }
                            ,
                            onCompare: () => {
                                O.length > 1 && O.length < 6 && (ea(!0),
                                K(!0))
                            }
                            ,
                            onShareWithPartner: () => {
                                O.length > 0 && (ew(!0),
                                es(!0))
                            }
                            ,
                            isApplyShow: !!(Object.keys(T).length || g) && (!C || !!S),
                            isDisabledDownloadTop25: E === M.Zf.NONELIGIBLE || C && (!Object.keys(T).length || g),
                            isDisabledApply: 0 === O.length,
                            isDisabledDownload: 0 === O.length || C && !(Object.keys(T).length || g),
                            isDisabledCompare: O.length < M.tI.MIN || O.length > M.tI.MAX,
                            isShareWithPartnerShow: C && !!k && Object.keys(T).length > 0,
                            isStaff: C,
                            isSearchResultsInView: H ? (null == O ? void 0 : O.length) > 0 : (null == eh ? void 0 : eh.length) > 0,
                            barWidth: eT || void 0,
                            isSearchResultsVisible: eG
                        }), (0,
                        a.jsx)(eF, {
                            show: z,
                            onHide: () => {
                                ea(!1),
                                K(!1)
                            }
                            ,
                            programs: G,
                            onClearAll: () => {
                                eL(!0),
                                e$()
                            }
                            ,
                            onRemoveProgram: e0,
                            onSelectFields: () => {
                                Z(!0),
                                K(!1)
                            }
                            ,
                            isCompareClicked: el,
                            onCompare: () => {
                                ea(!1),
                                er(!0),
                                K(!1)
                            }
                        }), (0,
                        a.jsx)(eP, {
                            show: Y,
                            onHide: () => {
                                Z(!1),
                                eE([])
                            }
                            ,
                            courses: eB.length > 0 ? eB : O,
                            accessToken: o,
                            user: s
                        }), (0,
                        a.jsx)(eQ, {
                            show: et,
                            onHide: () => er(!1),
                            programs: O,
                            accessToken: o,
                            user: s,
                            className: p().compareProgramsModal
                        }), (0,
                        a.jsx)(eD.A, {
                            isOpen: eN,
                            actionState: "success",
                            message: "All shortlisted courses have been un-selected",
                            title: "Success!",
                            confirmAction: () => {
                                eL(!1)
                            }
                        }), (0,
                        a.jsx)(eV, {
                            show: X,
                            onHide: () => {
                                J(!1),
                                ee(null)
                            }
                            ,
                            programId: null == $ ? void 0 : $.id,
                            headerObject: u
                        }), (0,
                        a.jsx)(e6, {
                            show: en,
                            onHide: () => eo(!1),
                            onApply: (e, t) => {
                                ec(t),
                                es(!0)
                            }
                            ,
                            user: s,
                            accessToken: o
                        }), (0,
                        a.jsx)(e4, {
                            show: ei,
                            onHide: () => {
                                es(!1),
                                eg(null),
                                ew(!1);
                                let e = setTimeout( () => {
                                    e_(!1),
                                    clearTimeout(e)
                                }
                                , 100)
                            }
                            ,
                            programs: e5,
                            user: s,
                            accessToken: o,
                            studentId: (null == T ? void 0 : T.studentId) || (null == ed ? void 0 : ed.id) || null,
                            roleInfo: h,
                            isShareWithPartner: eC,
                            studentEnquiryId: null == R ? void 0 : R.Id,
                            handleRemoveProgram: e0
                        }), ef && (0,
                        a.jsx)(to.A, {
                            show: !!ef,
                            onHide: () => ek(null),
                            isCrossBtnPresent: !0,
                            stylesForModalDialog: p().exceededLimitModal,
                            stylesForModalTitle: p().exceededLimitModalHeader,
                            modalBodyClass: p().exceededLimitModalBody,
                            customCrossIcon: (0,
                            a.jsx)(eM, {}),
                            children: (0,
                            a.jsxs)("div", {
                                className: p().exceededLimitContent,
                                children: [(0,
                                a.jsx)("div", {
                                    className: p().exceededLimitIconWrapper,
                                    children: (0,
                                    a.jsx)("div", {
                                        className: p().exceededLimitIcon,
                                        children: (0,
                                        a.jsx)(eI, {})
                                    })
                                }), (0,
                                a.jsx)("h4", {
                                    className: p().exceededLimitTitle,
                                    children: "Exceeded Limit"
                                }), (0,
                                a.jsx)("p", {
                                    className: p().exceededLimitMessage,
                                    children: ef
                                }), (0,
                                a.jsx)("button", {
                                    className: p().exceededLimitButton,
                                    onClick: () => ek(null),
                                    children: "Okay"
                                })]
                            })
                        })]
                    })]
                })
            })
        }
        ;
        var td = r(59230)
          , tc = r(79604)
          , tu = r.n(tc)
          , th = r(89049)
          , tm = r.n(th)
          , tp = r(65266)
          , t_ = r(34524)
          , tv = r(70698)
          , tg = r.n(tv);
        let tx = e => {
            let {headerObject: t, localAdvancedFilters: r, setLocalAdvancedFilters: l, filterConfig: n, setIsCountryDisabled: o, className: s} = e
              , [d,c] = (0,
            i.useState)(null);
            (0,
            i.useEffect)( () => {
                u()
            }
            , [r.state]);
            let u = async () => {
                if (r.state && r.state !== (null == d ? void 0 : d.value)) {
                    var e;
                    let t = (await h(null == r || null == (e = r.state) ? void 0 : e.split("::")[0])).find(e => e.value === r.state);
                    t && c({
                        value: t.value,
                        label: t.label,
                        CountryId: t["country-id"]
                    })
                }
            }
              , h = (0,
            i.useCallback)(async e => {
                if (!e || e.trim().length < 2)
                    return [];
                try {
                    return (await Q(t, e)).map(e => ({
                        value: e.value,
                        label: e.label,
                        CountryId: e["country-id"]
                    }))
                } catch (e) {
                    return console.error("Error fetching university states:", e),
                    []
                }
            }
            , [t])
              , m = (0,
            i.useMemo)( () => (function(e, t) {
                let r, l = null;
                return function() {
                    for (var a = arguments.length, n = Array(a), o = 0; o < a; o++)
                        n[o] = arguments[o];
                    return r && clearTimeout(r),
                    l && l({
                        canceled: !0
                    }),
                    new Promise( (a, o) => {
                        l = o,
                        r = setTimeout(async () => {
                            try {
                                let t = await e(...n);
                                a(t)
                            } catch (e) {
                                o(e)
                            } finally {
                                l = null
                            }
                        }
                        , t)
                    }
                    )
                }
            }
            )(h, 300), [h])
              , p = (0,
            i.useCallback)(e => {
                l(t => {
                    var r, l, a, i;
                    let s = {
                        ...t
                    };
                    if (!e) {
                        if (delete s.state,
                        delete s.country,
                        c(null),
                        o(!1),
                        s.requirements) {
                            let e = (0,
                            I.cz)(s.requirements, n);
                            e ? s.requirements = e : delete s.requirements
                        }
                        return s
                    }
                    s.state = e.value,
                    c(e);
                    let d = e.CountryId
                      , u = d === tp.NDH;
                    if (d && (s.country = [d],
                    o(!0),
                    !u && s.requirements)) {
                        let e = (0,
                        I.cz)(s.requirements, n);
                        e ? s.requirements = e : delete s.requirements
                    }
                    return (d !== tp.NDH && !(null == (r = s.country) ? void 0 : r.includes(tp.NDH)) || (null == (l = s.country) ? void 0 : l.includes(tp.NDH)) && (null == (a = s.country) ? void 0 : a.length) > 1) && (null == (i = s.requirements) ? void 0 : i.includes(100)) && (s.requirements = s.requirements.filter(e => 100 !== e),
                    s.requirements.length || delete s.requirements),
                    s
                }
                )
            }
            , [l, n]);
            return (0,
            a.jsxs)("div", {
                className: "".concat(tm().dropdownItem, " ").concat(s || ""),
                children: [(0,
                a.jsx)("label", {
                    children: "Province | State"
                }), (0,
                a.jsx)("div", {
                    className: "".concat(tg().customSelectV2, " ").concat(tm().stateSelect),
                    children: (0,
                    a.jsx)(t_.Ay, {
                        styles: eb.b,
                        placeholder: "Select Province | State ",
                        loadOptions: m,
                        onChange: p,
                        value: d ? {
                            value: d.value,
                            label: d.label
                        } : null,
                        isClearable: !0,
                        isSearchable: !0,
                        defaultOptions: !0,
                        cacheOptions: !0
                    })
                })]
            })
        }
          , tf = e => {
            var t, r, l;
            let {token: n, isOpen: o, user: s, setLocalAdvancedFilters: d, localAdvancedFilters: c, localBaseFilters: u, isDisabledCountry: h, roleInfo: m} = e
              , {filterConfig: p, setFilterConfig: _, setAdvancedFilterData: v, triggerClearBaseFilters: g, setIsAdvancedSearchVisible: f, enquiryData: S} = (0,
            x.$)()
              , [k,C] = (0,
            i.useState)(!1)
              , [y,b] = (0,
            i.useState)(!1)
              , [j,M] = (0,
            i.useState)(h)
              , [F,L] = (0,
            i.useState)({})
              , E = null == (t = (0,
            w.useSearchParams)()) ? void 0 : t.get("eid");
            (0,
            i.useEffect)( () => {
                if (E && Object.keys(S).length > 0 && (0,
                B.Xl)(m)) {
                    var e;
                    let t = (null == S ? void 0 : S.PreferedSubjectCategoryId) ? null == S || null == (e = S.PreferedSubjectCategoryId) ? void 0 : e.split(",") : [];
                    t.length > 0 && U(t)
                }
            }
            , [E, S]);
            let {headerObject: P} = (0,
            i.useMemo)( () => {
                let e = (0,
                B.F6)(s);
                return {
                    headerObject: {
                        Authorization: "Bearer ".concat(n),
                        "x-userid": e
                    },
                    userId: e
                }
            }
            , [n, s])
              , R = () => {
                _(e => ({
                    ...e,
                    "discipline-area": []
                })),
                L({})
            }
              , A = e => 1 === e.length && e[0] === tp.NDH
              , D = (e, t, r) => {
                d(l => {
                    let a = l[e] || []
                      , n = t ? [...a, r] : a.filter(e => e !== r);
                    return {
                        ...l,
                        [e]: n
                    }
                }
                )
            }
              , O = e => {
                let t = e.map(e => Number(e.value))
                  , r = A(t);
                d(e => {
                    let l = {
                        ...e,
                        country: t
                    };
                    if (!r && e.requirements && Array.isArray(e.requirements)) {
                        let t = (0,
                        I.cz)(e.requirements, p);
                        void 0 === t ? delete l.requirements : l.requirements = t
                    }
                    return l
                }
                )
            }
              , W = () => p.country && Array.isArray(p.country) ? p.country.map(e => {
                let t = e.value || e.key || e.id || e.name || "";
                return {
                    label: String(e.label || e.name || e.title || "Option ".concat(t)),
                    value: String(t)
                }
            }
            ) : [];
            (0,
            i.useEffect)( () => {
                let e = (null == c ? void 0 : c["study-area"]) || [];
                (null == e ? void 0 : e.length) > 0 && U(e)
            }
            , [null == c ? void 0 : c["study-area"]]);
            let H = () => p["study-area"] && Array.isArray(p["study-area"]) ? p["study-area"].map(e => {
                let t = e.value || e.key || e.id || e.name || "";
                return {
                    label: String(e.label || e.name || e.title || "Option ".concat(t)),
                    value: String(t)
                }
            }
            ) : []
              , V = () => {
                let e = c["study-area"] || [];
                return Object.keys(F).length > 0 ? e.filter(e => {
                    var t;
                    return (null == (t = F[e]) ? void 0 : t.length) > 0
                }
                ).map(e => ({
                    label: (e => {
                        let t = (p["study-area"] || []).find(t => String(t.value || t.key || t.id) === String(e));
                        return (null == t ? void 0 : t.label) || (null == t ? void 0 : t.name) || "Study Area ".concat(e)
                    }
                    )(e),
                    options: (F[e] || []).map(e => {
                        let t = e.value || e.key || e.id || e.name || "";
                        return {
                            label: String(e.label || e.name || e.title || "Option ".concat(t)),
                            value: String(t)
                        }
                    }
                    )
                })) : p["discipline-area"] && Array.isArray(p["discipline-area"]) ? p["discipline-area"].map(e => {
                    let t = e.value || e.key || e.id || e.name || "";
                    return {
                        label: String(e.label || e.name || e.title || "Option ".concat(t)),
                        value: String(t)
                    }
                }
                ) : []
            }
              , G = () => p.duration && Array.isArray(p.duration) ? p.duration.map(e => {
                let t = e.value || e.key || e.id || e.name || ""
                  , r = e.label || e.name || e.title || "Option ".concat(t);
                return {
                    Id: t,
                    Name: String(r),
                    value: t
                }
            }
            ) : []
              , q = () => p["esl-elp-available"] && Array.isArray(p["esl-elp-available"]) ? p["esl-elp-available"].map(e => {
                let t = e.value || e.key || e.id || e.name || ""
                  , r = e.label || e.name || e.title || "Option ".concat(t);
                return {
                    Id: t,
                    Name: String(r),
                    value: t
                }
            }
            ) : []
              , U = async e => {
                if (!e || 0 === e.length)
                    return void R();
                try {
                    b(!0);
                    let t = {}
                      , r = [];
                    await Promise.all(e.map(async e => {
                        let l = await T(P, "discipline-area&study-area-ids=".concat(e), null, !0);
                        l["discipline-area"] && Array.isArray(l["discipline-area"]) && (t[e] = l["discipline-area"],
                        r.push(...l["discipline-area"]))
                    }
                    )),
                    L(t),
                    _(e => ({
                        ...e,
                        "discipline-area": r
                    }))
                } catch (e) {
                    console.error("Failed to fetch discipline areas:", e),
                    R()
                } finally {
                    b(!1)
                }
            }
              , Q = (0,
            i.useRef)(u);
            (0,
            i.useEffect)( () => {
                Q.current = u
            }
            , [u]);
            let Y = (0,
            i.useRef)(null)
              , Z = (0,
            N.BL)(Y, {
                threshold: .1
            });
            return (0,
            i.useEffect)( () => {
                f(o && Z)
            }
            , [o, Z, f]),
            (0,
            a.jsx)("div", {
                ref: Y,
                className: "".concat(tm().advancedSearchContainer, " ").concat(o ? tm().expanded : ""),
                role: "dialog",
                "aria-labelledby": "advanced-search-title",
                "aria-describedby": "advanced-search-description",
                "aria-modal": "true",
                tabIndex: -1,
                children: (0,
                a.jsxs)("div", {
                    className: tm().advancedSearchContent,
                    children: [(0,
                    a.jsxs)("div", {
                        className: "".concat(tm().advancedSearchTitle, " ").concat(tm().textCenter),
                        children: [(0,
                        a.jsx)("h2", {
                            id: "advanced-search-title",
                            children: "Advanced Search"
                        }), (0,
                        a.jsxs)("button", {
                            className: tm().clearAllBtn,
                            onClick: () => {
                                d({}),
                                v({}),
                                _(e => ({
                                    ...e,
                                    "discipline-area": [],
                                    state: []
                                })),
                                L({}),
                                g()
                            }
                            ,
                            "aria-label": "Clear all filters",
                            children: ["Clear All", (0,
                            a.jsxs)("svg", {
                                width: "20",
                                height: "20",
                                viewBox: "0 0 20 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                "aria-hidden": "true",
                                children: [(0,
                                a.jsx)("path", {
                                    d: "M19.168 3.3335V8.3335H14.168",
                                    style: {
                                        stroke: "var(--button-color-1)"
                                    },
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M0.832031 16.6665V11.6665H5.83203",
                                    style: {
                                        stroke: "var(--button-color-1)"
                                    },
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }), (0,
                                a.jsx)("path", {
                                    d: "M2.9237 7.49998C3.34634 6.30564 4.06464 5.23782 5.01159 4.39616C5.95853 3.55451 7.10325 2.96645 8.33894 2.68686C9.57462 2.40727 10.861 2.44527 12.078 2.79729C13.2951 3.14932 14.4031 3.80391 15.2987 4.69998L19.1654 8.33331M0.832031 11.6666L4.6987 15.3C5.59432 16.1961 6.70234 16.8506 7.91937 17.2027C9.1364 17.5547 10.4228 17.5927 11.6585 17.3131C12.8941 17.0335 14.0389 16.4455 14.9858 15.6038C15.9328 14.7621 16.6511 13.6943 17.0737 12.5",
                                    style: {
                                        stroke: "var(--button-color-1)"
                                    },
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })]
                            })]
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: tm().advancedSearchFilters,
                        id: "advanced-search-description",
                        children: [(0,
                        a.jsxs)("div", {
                            className: tm().filterColumn,
                            children: [(0,
                            a.jsx)("h3", {
                                children: "Program Level"
                            }), (0,
                            a.jsx)("fieldset", {
                                className: tm().checkboxList,
                                role: "group",
                                "aria-label": "Program type filters",
                                children: k ? (0,
                                a.jsx)("div", {
                                    className: tm().loadingMessage,
                                    children: "Loading program levels..."
                                }) : p["program-level"] && p["program-level"].length > 0 ? p["program-level"].map( (e, t) => {
                                    var r;
                                    let l = e.value || e.key || e.id || e.name || t.toString()
                                      , n = e.label || e.name || e.title || "Option ".concat(t + 1);
                                    return (0,
                                    a.jsx)("div", {
                                        children: (0,
                                        a.jsxs)("label", {
                                            className: tm().checkboxItem,
                                            children: [(0,
                                            a.jsx)("input", {
                                                type: "checkbox",
                                                checked: (null == (r = c["program-level"]) ? void 0 : r.includes(Number(l))) || !1,
                                                onChange: e => {
                                                    D("program-level", e.target.checked, l)
                                                }
                                                ,
                                                "aria-describedby": "program-level-".concat(l, "-desc")
                                            }), (0,
                                            a.jsx)("span", {
                                                className: tm().checkmark,
                                                "aria-hidden": "true"
                                            }), n]
                                        })
                                    }, t)
                                }
                                ) : (0,
                                a.jsx)("div", {
                                    className: tm().noDataMessage,
                                    children: "No program levels available"
                                })
                            })]
                        }), (0,
                        a.jsxs)("div", {
                            className: tm().filterColumn,
                            children: [(0,
                            a.jsx)("h3", {
                                children: "Other Filters"
                            }), (0,
                            a.jsxs)("div", {
                                className: tm().dropdownGroup,
                                role: "group",
                                "aria-label": "Other filter options",
                                children: [(0,
                                a.jsxs)("div", {
                                    className: tm().dropdownItem,
                                    children: [(0,
                                    a.jsx)("label", {
                                        htmlFor: "country-select",
                                        children: "Country"
                                    }), k ? (0,
                                    a.jsx)("div", {
                                        className: tm().loadingMessage,
                                        children: "Loading countries..."
                                    }) : ( () => {
                                        let e = !!c.state
                                          , t = (0,
                                        a.jsx)(td.A, {
                                            isMulti: !0,
                                            options: W(),
                                            value: ( () => {
                                                let e = c.country || [];
                                                return W().filter(t => e.includes(Number(t.value)))
                                            }
                                            )(),
                                            onChange: O,
                                            placeholder: "Select Country",
                                            isDisabled: j || e
                                        });
                                        return e ? (0,
                                        a.jsx)(eu, {
                                            content: "To use this filter, please clear the Province | State filter",
                                            placement: "top",
                                            tooltipStyle: {
                                                maxWidth: "500px",
                                                minWidth: "300px"
                                            },
                                            children: t
                                        }) : t
                                    }
                                    )()]
                                }), !(0,
                                B.Xl)(m) && (0,
                                a.jsx)(tx, {
                                    headerObject: P,
                                    localAdvancedFilters: c,
                                    setLocalAdvancedFilters: d,
                                    filterConfig: p,
                                    setIsCountryDisabled: M
                                }), (0,
                                a.jsxs)("div", {
                                    className: tm().dropdownItem,
                                    children: [(0,
                                    a.jsx)("label", {
                                        htmlFor: "study-area-select",
                                        children: "Study Area"
                                    }), k ? (0,
                                    a.jsx)("div", {
                                        className: tm().loadingMessage,
                                        children: "Loading study areas..."
                                    }) : (0,
                                    a.jsx)(td.A, {
                                        isMulti: !0,
                                        options: H(),
                                        value: ( () => {
                                            let e = c["study-area"] || [];
                                            return H().filter(t => e.includes(t.value))
                                        }
                                        )(),
                                        onChange: e => {
                                            R();
                                            let t = e.map(e => e.value);
                                            d(e => ({
                                                ...e,
                                                "study-area": t,
                                                "discipline-area": []
                                            }))
                                        }
                                        ,
                                        placeholder: "Select Study Area"
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: "".concat(tm().dropdownItem, " ").concat(tm().disciplineAreaDropdownItem).concat((null == (r = c["study-area"]) ? void 0 : r.length) ? "" : " ".concat(tm().disabled)),
                                    children: [(0,
                                    a.jsx)("label", {
                                        htmlFor: "discipline-area-select",
                                        children: "Discipline Area"
                                    }), y ? (0,
                                    a.jsx)("div", {
                                        className: tm().loadingMessage,
                                        children: "Loading discipline areas..."
                                    }) : (0,
                                    a.jsx)(td.A, {
                                        isMulti: !0,
                                        options: V(),
                                        value: ( () => {
                                            let e = c["discipline-area"] || []
                                              , t = V()
                                              , r = [];
                                            return t.forEach(e => {
                                                e.options ? r.push(...e.options) : r.push(e)
                                            }
                                            ),
                                            r.filter(t => e.includes(t.value))
                                        }
                                        )(),
                                        onChange: e => {
                                            let t = e.map(e => e.value);
                                            d(e => ({
                                                ...e,
                                                "discipline-area": t
                                            }))
                                        }
                                        ,
                                        placeholder: "Select Discipline Area",
                                        isDisabled: !(null == (l = c["study-area"]) ? void 0 : l.length)
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: tm().dropdownItem,
                                    children: [(0,
                                    a.jsx)("label", {
                                        htmlFor: "duration-select",
                                        children: "Duration"
                                    }), k ? (0,
                                    a.jsx)("div", {
                                        className: tm().loadingMessage,
                                        children: "Loading durations..."
                                    }) : (0,
                                    a.jsx)(eb.A, {
                                        className: tm().durationSelect,
                                        options: G(),
                                        placeholder: "Select Duration",
                                        value: ( () => {
                                            if (!c.duration)
                                                return null;
                                            let e = G().find(e => {
                                                let t = String(e.Id)
                                                  , r = String(e.value)
                                                  , l = String(c.duration);
                                                return t === l || r === l
                                            }
                                            );
                                            return e ? {
                                                value: e.Id,
                                                label: e.Name
                                            } : null
                                        }
                                        )(),
                                        setSelectedValue: e => {
                                            d(t => ({
                                                ...t,
                                                duration: e ? Number(e.Id || e.value) : void 0
                                            }))
                                        }
                                        ,
                                        labelKey: "Name",
                                        valueKey: "Id",
                                        isMulti: !1,
                                        isClearable: !0,
                                        hideCrossIcon: !1
                                    })]
                                }), (0,
                                a.jsxs)("div", {
                                    className: tm().dropdownItem,
                                    children: [(0,
                                    a.jsx)("label", {
                                        htmlFor: "esl-select",
                                        children: "ESL / ELP Available"
                                    }), k ? (0,
                                    a.jsx)("div", {
                                        className: tm().loadingMessage,
                                        children: "Loading ESL/ELP options..."
                                    }) : (0,
                                    a.jsx)(eb.A, {
                                        className: tm().eslElpSelect,
                                        options: q(),
                                        placeholder: "Select Available ESL / ELP",
                                        value: ( () => {
                                            if (!c["esl-elp-available"])
                                                return null;
                                            let e = q().find(e => {
                                                let t = String(e.Id)
                                                  , r = String(e.value)
                                                  , l = String(c["esl-elp-available"]);
                                                return t === l || r === l
                                            }
                                            );
                                            return e ? {
                                                value: e.Id,
                                                label: e.Name
                                            } : null
                                        }
                                        )(),
                                        setSelectedValue: e => {
                                            d(t => ({
                                                ...t,
                                                "esl-elp-available": e ? e.value || e.Id : void 0
                                            }))
                                        }
                                        ,
                                        labelKey: "Name",
                                        valueKey: "Id",
                                        isMulti: !1,
                                        isClearable: !0,
                                        hideCrossIcon: !1
                                    })]
                                })]
                            })]
                        }), (0,
                        a.jsxs)("div", {
                            className: tm().filterColumn,
                            children: [(0,
                            a.jsx)("h3", {
                                children: "Requirements"
                            }), (0,
                            a.jsx)("fieldset", {
                                className: tm().checkboxList,
                                role: "group",
                                "aria-label": "Test and proficiency requirements",
                                children: k ? (0,
                                a.jsx)("div", {
                                    className: tm().loadingMessage,
                                    children: "Loading requirements..."
                                }) : p.requirements && p.requirements.length > 0 ? p.requirements.map( (e, t) => {
                                    var r;
                                    let l = e.value || e.key || e.id || e.name || t.toString()
                                      , n = e.label || e.name || e.title || "Option ".concat(t + 1)
                                      , o = n.toLowerCase().includes("stem")
                                      , i = A(c.country || [])
                                      , s = o && !i;
                                    return (0,
                                    a.jsxs)("div", {
                                        className: tm().requirementItem,
                                        children: [(0,
                                        a.jsxs)("label", {
                                            className: "".concat(tm().checkboxItem, " ").concat(s ? tm().disabled : ""),
                                            children: [(0,
                                            a.jsx)("input", {
                                                type: "checkbox",
                                                checked: (null == (r = c.requirements) ? void 0 : r.includes(Number(l))) || !1,
                                                onChange: e => D("requirements", e.target.checked, l),
                                                disabled: s,
                                                "aria-describedby": "requirements-".concat(l, "-desc")
                                            }), (0,
                                            a.jsx)("span", {
                                                className: tm().checkmark,
                                                "aria-hidden": "true"
                                            }), n]
                                        }), o && (0,
                                        a.jsx)("div", {
                                            className: tm().infoIconWrapper,
                                            children: (0,
                                            a.jsx)(eu, {
                                                content: "To use this filter, please select the USA as the only country in the country filter",
                                                placement: "top",
                                                tooltipStyle: {
                                                    maxWidth: "500px",
                                                    minWidth: "300px"
                                                },
                                                children: (0,
                                                a.jsx)("svg", {
                                                    width: "16",
                                                    height: "16",
                                                    viewBox: "0 0 16 16",
                                                    fill: "none",
                                                    className: tm().infoIcon,
                                                    style: {
                                                        cursor: "pointer"
                                                    },
                                                    children: (0,
                                                    a.jsx)("path", {
                                                        d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14ZM8 5v4M8 11h.01",
                                                        style: {
                                                            stroke: "var(--button-color-1)"
                                                        },
                                                        strokeWidth: "1.5",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round"
                                                    })
                                                })
                                            })
                                        })]
                                    }, t)
                                }
                                ) : (0,
                                a.jsx)("div", {
                                    className: tm().noDataMessage,
                                    children: "No requirements available"
                                })
                            })]
                        })]
                    })]
                })
            })
        }
        ;
        var tS = r(3629);
        let tk = {
            isOpen: !1,
            alertState: "",
            alertMessage: "",
            title: ""
        }
          , tC = e => {
            let {onSearch: t, isAdvancedSearchOpen: r, onAdvancedSearchToggle: l, token: n, user: o, headerObject: s, roleInfo: d, showSearchResults: c, isQuickFiltersEnabled: u} = e
              , {searchConfig: m, filterConfig: p, baseFilterData: _, setBaseFilterData: v, eligibilityData: g, setIsResettingEligibilityData: f, clearBaseFiltersSignal: S, enquiryData: k} = (0,
            x.$)()
              , {userData: C} = (0,
            ex.n)()
              , b = (0,
            w.useSearchParams)()
              , {enquirySearchId: j, sid: M} = (0,
            i.useMemo)( () => ({
                enquirySearchId: null == b ? void 0 : b.get("eid"),
                sid: null == b ? void 0 : b.get("sid")
            }), [b])
              , F = (0,
            i.useMemo)( () => (0,
            B.Xl)(d), [d])
              , L = (0,
            i.useMemo)( () => eS(C), [C])
              , [E,P] = (0,
            i.useState)(tk)
              , [T,R] = (0,
            i.useState)([])
              , [A,D] = (0,
            i.useState)([])
              , [O,W] = (0,
            i.useState)([])
              , [H,V] = (0,
            i.useState)("")
              , [G,U] = (0,
            i.useState)([])
              , [Q,Y] = (0,
            i.useState)(null)
              , [Z,z] = (0,
            i.useState)(null)
              , [K,J] = (0,
            i.useState)(null)
              , [ee,et] = (0,
            i.useState)({})
              , [er,el] = (0,
            i.useState)([])
              , [en,eo] = (0,
            i.useState)(!1)
              , [ei,es] = (0,
            i.useState)(!1)
              , [ed,ec] = (0,
            i.useState)(!1)
              , [eu,eh] = (0,
            i.useState)("")
              , [em,ep] = (0,
            i.useState)("")
              , e_ = (0,
            i.useRef)(null)
              , ev = (0,
            i.useRef)(0)
              , eg = (0,
            i.useRef)(!1)
              , ef = (0,
            i.useRef)(!1)
              , ek = (0,
            i.useRef)(!1)
              , ey = (0,
            i.useRef)(null)
              , ej = (0,
            i.useRef)(null);
            (0,
            i.useEffect)( () => {
                var e, r, l, a, n, o, i, s;
                if (eg.current || !(null == C ? void 0 : C.id))
                    return;
                let d = (0,
                N.zD)()
                  , c = null == d ? void 0 : d["student-nationality-id"];
                if (!(null == d ? void 0 : d.year) || !c) {
                    eF({
                        value: null == C || null == (r = C.country) ? void 0 : r.Id,
                        label: null == C || null == (l = C.country) ? void 0 : l.Name
                    }),
                    (0,
                    N.p3)(),
                    (0,
                    N.mn)(),
                    (0,
                    N.aN)(),
                    (0,
                    N.YV)();
                    return
                }
                let u = (0,
                N.O_)();
                if (d && Object.keys(d).length > 0 && c) {
                    V(d["search-text"]),
                    U(d.intake || []);
                    let e = null == d || null == (a = d.year) ? void 0 : a.toString();
                    if (Y({
                        Id: e,
                        Name: e,
                        value: e,
                        label: e
                    }),
                    d["student-nationality-id"]) {
                        let e = null == (n = u["student-country"]) ? void 0 : n.find(e => {
                            var t, r;
                            return (null == (t = e.value) ? void 0 : t.toString()) === (null == (r = d["student-nationality-id"]) ? void 0 : r.toString())
                        }
                        );
                        z(e),
                        eI(Number(null == e ? void 0 : e.value))
                    }
                    d["student-state-id"] && J(null == (o = u["student-state"]) ? void 0 : o.find(e => {
                        var t, r;
                        return (null == (t = e.value) ? void 0 : t.toString()) === (null == (r = d["student-state-id"]) ? void 0 : r.toString())
                    }
                    ))
                } else
                    !M && (null == C || null == (e = C.country) ? void 0 : e.Id) && eF({
                        value: null == C || null == (i = C.country) ? void 0 : i.Id,
                        label: null == C || null == (s = C.country) ? void 0 : s.Name
                    });
                let h = (0,
                N.Y3)();
                h && Object.keys(h).length > 0 && et(h);
                let p = d && Object.keys(d).length > 0 || h && Object.keys(h).length > 0
                  , _ = m && Object.keys(m).length > 0
                  , v = null == d ? void 0 : d["search-text"]
                  , {isSearchOrAdvancedMissing: g} = (0,
                I.E9)(v, h);
                p && _ && !g && (eg.current = !0,
                t(d, h, !0),
                (0,
                N.p3)(),
                (0,
                N.mn)(),
                (0,
                N.aN)(),
                (0,
                N.YV)())
            }
            , [m, C]),
            (0,
            i.useEffect)( () => {
                if (F && j && Object.keys(k).length > 0 && null !== Q && G.length > 0 && !ef.current) {
                    var e, r, l;
                    let a = {
                        "program-level": (null == k ? void 0 : k.PreferedStudyLevelId) ? null == k || null == (r = k.PreferedStudyLevelId) || null == (e = r.split(",")) ? void 0 : e.map(Number) : [],
                        country: (null == k ? void 0 : k.CountryId) ? [null == k ? void 0 : k.CountryId] : [],
                        "study-area": (null == k ? void 0 : k.PreferedSubjectCategoryId) ? null == k || null == (l = k.PreferedSubjectCategoryId) ? void 0 : l.split(",") : []
                    };
                    et(a);
                    let n = eB();
                    m && Object.keys(m).length > 0 && (t(n, a),
                    ef.current = !0)
                }
            }
            , [m, j, k, Q, G]);
            let ew = async (e, t, r, l) => {
                if (e && !F) {
                    if (r) {
                        var a;
                        let t = null == (a = p["student-country"]) ? void 0 : a.find(t => {
                            var r;
                            return (null == (r = t.value) ? void 0 : r.toString()) === (null == e ? void 0 : e.toString())
                        }
                        );
                        t && z(t)
                    }
                    if (!l || !t)
                        return void await eI(Number(e));
                    await eE(e, t)
                }
            }
              , eN = async () => {
                if (F)
                    return;
                let e = _["student-nationality-id"]
                  , r = _["student-state-id"]
                  , l = null == g ? void 0 : g.CountryOfResidence
                  , a = null == g ? void 0 : g.StateOfResidence
                  , n = !!l && !!e && l.toString() !== (null == e ? void 0 : e.toString())
                  , o = !!a && !!r && a.toString() !== (null == r ? void 0 : r.toString()) || n && !r;
                if (n || o) {
                    ew(l, a, n, o),
                    t({
                        ...eB(),
                        "student-nationality-id": l,
                        "student-state-id": a
                    }, ee);
                    return
                }
                let i = null == Z ? void 0 : Z.value
                  , s = (null == K ? void 0 : K.value) || (null == K ? void 0 : K.Id)
                  , d = i && e && i.toString() !== (null == e ? void 0 : e.toString())
                  , c = s && r && s.toString() !== (null == r ? void 0 : r.toString());
                ew(e, r, d, c)
            }
              , eM = async () => {
                R(p.intake);
                let e = p.year.map(e => ({
                    label: e.label || e.value,
                    value: String(e.value),
                    Id: String(e.value),
                    Name: e.label || e.value
                }));
                D(e);
                let t = p.intake.map(e => e.value);
                U(e => 0 === e.length ? [...e, ...t] : e);
                let r = new Date().getFullYear().toString()
                  , l = e.find(e => e.Id === r) || e[0] || null;
                Y(e => e || l)
            }
              , eI = (0,
            i.useCallback)(async e => {
                let t = await q(s, e);
                return W(t),
                t
            }
            , [s])
              , eF = (0,
            i.useCallback)(e => {
                z(e),
                J(null),
                e.value ? eI(e.value) : W([])
            }
            , [eI])
              , eL = (0,
            i.useCallback)(e => {
                eo(!1),
                el([]),
                t(eB(), ee, !1, e)
            }
            , [G, H, Q, Z, K, O, t, ee])
              , eB = () => {
                let e = {
                    intake: G.filter(e => "all" !== e),
                    year: Q ? Q.Id || Q.value : "",
                    "student-nationality-id": null == Z ? void 0 : Z.value,
                    "search-text": (null == H ? void 0 : H.trim()) || ""
                };
                return (null == K ? void 0 : K.value) && O.length > 0 && (e["student-state-id"] = K.value),
                e
            }
            ;
            (0,
            i.useEffect)( () => {
                g && Object.keys(g).length > 0 && eN()
            }
            , [g]);
            let eE = async (e, t) => {
                let r = await eI(Number(e));
                if (0 === r.length)
                    return;
                let l = r.find(e => {
                    var r, l;
                    return (null == (r = e.value) ? void 0 : r.toString()) === (null == t ? void 0 : t.toString()) || (null == (l = e.Id) ? void 0 : l.toString()) === (null == t ? void 0 : t.toString())
                }
                );
                l && J({
                    value: l.Id || l.value,
                    label: l.Name || l.label,
                    Id: l.Id || l.value,
                    Name: l.Name || l.label
                })
            }
              , eP = async () => {
                if (!F && M) {
                    let e = p["student-country"] || [];
                    if ((null == e ? void 0 : e.length) > 0) {
                        let t = atob(M)
                          , r = (0,
                        B.F6)(o)
                          , l = await X(s, r, t)
                          , a = e.find(e => {
                            var t, r;
                            return (null == (t = e.value) ? void 0 : t.toString()) === (null == l || null == (r = l["student-country"]) ? void 0 : r.toString())
                        }
                        );
                        a && (z({
                            value: a.value,
                            label: a.label
                        }),
                        ek.current = !0);
                        let n = l["student-state"];
                        n ? await eE(a.value, n) : await eI(Number(a.value))
                    }
                }
            }
            ;
            (0,
            i.useEffect)( () => {
                ek.current || eP()
            }
            , [M, p["student-country"], eF]),
            (0,
            i.useEffect)( () => {
                p.intake && p.year && eM()
            }
            , [p.intake, p.year]),
            (0,
            i.useEffect)( () => {
                (async () => {
                    try {
                        let e = await ea(s);
                        ep(null == e ? void 0 : e.coursecount)
                    } catch (e) {
                        console.error("Failed to fetch courses count:", e)
                    }
                }
                )()
            }
            , []),
            (0,
            i.useEffect)( () => {
                S > ev.current && (ev.current = S,
                V(""),
                U([]),
                z(null),
                J(null),
                W([]),
                el([]),
                eo(!1),
                v(e => ({
                    intake: null,
                    year: e.year
                })))
            }
            , [S]),
            (0,
            i.useEffect)( () => {
                let e = e => {
                    ey.current && !ey.current.contains(e.target) && eo(!1)
                }
                ;
                return en && document.addEventListener("mousedown", e),
                () => {
                    document.removeEventListener("mousedown", e)
                }
            }
            , [en]);
            let eT = () => [{
                label: "All",
                value: "all"
            }, ...T.map(e => ({
                label: (e => ({
                    January: "Jan",
                    February: "Feb",
                    March: "Mar",
                    April: "Apr",
                    May: "May",
                    June: "Jun",
                    July: "Jul",
                    August: "Aug",
                    September: "Sep",
                    October: "Oct",
                    November: "Nov",
                    December: "Dec"
                })[e] || e)(e.label || e.value),
                value: e.value
            }))]
              , eR = () => {
                ej.current && (ej.current.cancel("New suggestions request initiated"),
                ej.current = null)
            }
              , eA = async e => {
                try {
                    eR();
                    let t = y().CancelToken.source();
                    ej.current = t;
                    let r = await $(s, e, t.token);
                    el(r),
                    eo(!0)
                } catch (e) {
                    y().isCancel && y().isCancel(e) || console.error("Suggestion Fetch Error:", e)
                } finally {
                    ej.current && (ej.current = null)
                }
            }
              , eD = () => {
                ec(!1)
            }
            ;
            return (0,
            a.jsxs)("div", {
                className: tu().searchBarContainer,
                children: [u && !c && (0,
                a.jsxs)("div", {
                    className: tu().searchBarHeader,
                    children: [(0,
                    a.jsxs)("h1", {
                        className: tu().searchBarTitle,
                        children: ["Explore over ", em || "1,00,000+", " Programs"]
                    }), (0,
                    a.jsx)("p", {
                        className: tu().searchBarSubtitle,
                        children: "Use our coursefinder.ai to search"
                    })]
                }), (0,
                a.jsxs)("div", {
                    className: tu().mainSearchBar,
                    children: [(0,
                    a.jsxs)("div", {
                        className: tu().searchInputContainer,
                        children: [(0,
                        a.jsx)("div", {
                            className: tu().filterTitle,
                            children: "Search Programs"
                        }), (0,
                        a.jsxs)("div", {
                            className: tu().searchInputGroup,
                            ref: ey,
                            children: [(0,
                            a.jsx)("input", {
                                type: "text",
                                className: tu().searchInput,
                                placeholder: "Search Program / University",
                                value: H,
                                onChange: e => (e => {
                                    V(e),
                                    e_.current && clearTimeout(e_.current),
                                    e_.current = setTimeout( () => {
                                        var t;
                                        (null == e || null == (t = e.trim()) ? void 0 : t.length) > 2 ? eA(e) : (el([]),
                                        eo(!1))
                                    }
                                    , 400)
                                }
                                )(e.target.value),
                                onKeyDown: e => {
                                    "Tab" === e.key && eo(!1)
                                }
                            }), H && (0,
                            a.jsx)("button", {
                                type: "button",
                                className: tu().clearSearchBtn,
                                onClick: () => {
                                    V(""),
                                    el([]),
                                    eo(!1)
                                }
                                ,
                                "aria-label": "Clear search",
                                children: (0,
                                a.jsxs)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M12 4L4 12",
                                        stroke: "#3B3B3B",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M4 4L12 12",
                                        stroke: "#3B3B3B",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })
                            }), en && er.length > 0 && (0,
                            a.jsx)("div", {
                                className: tu().suggestionList,
                                children: er.map( (e, t) => {
                                    var r, l;
                                    let n = "string" == typeof e ? e : e.name || e.Name || ""
                                      , o = "string" == typeof e ? null : e.type || e.Type || null
                                      , i = ( () => {
                                        let e = n.toLowerCase();
                                        return ["university", "college", "institute", "school", "academy"].some(t => e.includes(t)) ? "UNIVERSITY" : "PROGRAM"
                                    }
                                    )()
                                      , s = o || i
                                      , d = (null == s || null == (r = s.toUpperCase()) ? void 0 : r.includes("COURSE")) ? "PROGRAM" : (null == s || null == (l = s.toUpperCase()) ? void 0 : l.includes("UNIVERSITY")) ? "INSTITUTION" : s;
                                    return (0,
                                    a.jsxs)("div", {
                                        className: tu().suggestOption,
                                        onMouseDown: () => {
                                            V(n),
                                            eo(!1),
                                            el([])
                                        }
                                        ,
                                        children: [(0,
                                        a.jsx)("span", {
                                            className: tu().suggestionText,
                                            children: n
                                        }), (0,
                                        a.jsx)("span", {
                                            className: "".concat(tu().suggestionTag, " ").concat(tu()["suggestionTag".concat(d)]),
                                            children: d
                                        })]
                                    }, t)
                                }
                                )
                            })]
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: tu().intakeFilterContainer,
                        children: [(0,
                        a.jsx)("div", {
                            className: tu().filterTitle,
                            children: "Intake"
                        }), (0,
                        a.jsx)("div", {
                            className: tu().intakeFilter,
                            children: (0,
                            a.jsx)(td.A, {
                                isMulti: !0,
                                options: eT(),
                                value: ( () => {
                                    let e = eT()
                                      , t = e.filter(e => "all" !== e.value).map(e => e.value)
                                      , r = t.length > 0 && t.every(e => G.includes(e));
                                    return e.filter(e => "all" === e.value ? G.includes("all") || r : G.includes(e.value))
                                }
                                )(),
                                onChange: e => {
                                    let t, r = e.map(e => e.value), l = eT().filter(e => "all" !== e.value).map(e => e.value), a = G.includes("all"), n = r.includes("all");
                                    if (n && !a)
                                        t = ["all", ...l];
                                    else if (!n && a)
                                        t = [];
                                    else if (n) {
                                        let e = r.filter(e => "all" !== e);
                                        t = e.length === l.length ? r : e
                                    } else
                                        t = r.length === l.length ? ["all", ...r] : r;
                                    U(t)
                                }
                                ,
                                placeholder: "Intake",
                                isInlineValue: !0
                            })
                        })]
                    }), (0,
                    a.jsxs)("div", {
                        className: tu().yearFilterContainer,
                        children: [(0,
                        a.jsx)("div", {
                            className: tu().filterTitle,
                            children: "Year"
                        }), (0,
                        a.jsx)("div", {
                            className: tu().yearFilter,
                            children: (0,
                            a.jsx)(eb.A, {
                                className: tu().yearSelect,
                                options: A,
                                placeholder: "Year",
                                value: Q,
                                setSelectedValue: e => {
                                    Y(e)
                                }
                                ,
                                labelKey: "Name",
                                valueKey: "Id",
                                isMulti: !1,
                                isClearable: !1,
                                hideCrossIcon: !0
                            })
                        })]
                    }), F && (0,
                    a.jsx)("div", {
                        className: tu().locationInputContainer,
                        children: (0,
                        a.jsx)(tx, {
                            headerObject: s,
                            setLocalAdvancedFilters: et,
                            localAdvancedFilters: ee,
                            filterConfig: p,
                            setIsCountryDisabled: es,
                            className: tu().provinceStateSelect
                        })
                    }), !F && (0,
                    a.jsxs)("div", {
                        className: "".concat(tu().locationInputContainer, " ").concat(tu().otherInput),
                        children: [(0,
                        a.jsx)("div", {
                            className: tu().filterTitle,
                            children: "Student's Nationality"
                        }), (0,
                        a.jsx)("div", {
                            className: tu().nationalityInputGroup,
                            children: (0,
                            a.jsx)(eb.A, {
                                className: tu().nationalitySelect,
                                options: p["student-country"],
                                placeholder: "Student's Nationality",
                                value: Z,
                                setSelectedValue: eF,
                                labelKey: "label",
                                valueKey: "value",
                                isMulti: !1,
                                isClearable: !1,
                                hideCrossIcon: !1,
                                isSearchable: !0
                            })
                        })]
                    }), (!(null == Z ? void 0 : Z.value) || O.length > 0) && !F && (0,
                    a.jsxs)("div", {
                        className: tu().locationInputContainer,
                        children: [(0,
                        a.jsx)("div", {
                            className: tu().filterTitle,
                            children: "Student's State"
                        }), (0,
                        a.jsx)("div", {
                            className: tu().locationInputGroup,
                            children: (0,
                            a.jsx)(eb.A, {
                                className: tu().stateSelect,
                                options: O,
                                placeholder: "Student's State",
                                value: K,
                                setSelectedValue: e => {
                                    J(e)
                                }
                                ,
                                labelKey: "Name",
                                valueKey: "Id",
                                isMulti: !1,
                                isClearable: !1,
                                isSearchable: !0
                            })
                        })]
                    }), (0,
                    a.jsxs)("button", {
                        className: tu().searchBtn,
                        onClick: () => {
                            eR(),
                            eo(!1),
                            el([]);
                            let e = eB()
                              , t = e["student-nationality-id"]
                              , r = e["student-state-id"];
                            if (!F && !t)
                                return void P({
                                    isOpen: !0,
                                    alertState: "error",
                                    title: "Error",
                                    alertMessage: "Please select Student's Nationality."
                                });
                            if (!F && L && O.length > 0 && !r)
                                return void P({
                                    isOpen: !0,
                                    alertState: "error",
                                    title: "Error",
                                    alertMessage: "Please select Student's State."
                                });
                            if (!F) {
                                let t = e["student-nationality-id"]
                                  , l = null == g ? void 0 : g.CountryOfResidence
                                  , a = null == g ? void 0 : g.StateOfResidence
                                  , n = !!l && !!t && l.toString() !== (null == t ? void 0 : t.toString())
                                  , o = !!a && !!r && a.toString() !== (null == r ? void 0 : r.toString())
                                  , i = "";
                                if (n || o) {
                                    n && o ? i = "Changing the student's nationality to ".concat(null == Z ? void 0 : Z.label, " and state to ").concat(null == K ? void 0 : K.label, " will clear the existing eligibility filters. Do you want to continue?") : n ? i = "Changing the student's nationality to ".concat(null == Z ? void 0 : Z.label, " will clear the existing eligibility filters. Do you want to continue?") : o && (i = "Changing the student's state to ".concat(null == K ? void 0 : K.label, " will clear the existing eligibility filters. Do you want to continue?")),
                                    eh(i),
                                    ec(!0);
                                    return
                                }
                            }
                            eL()
                        }
                        ,
                        children: ["Search", (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "20",
                            height: "20",
                            viewBox: "0 0 20 20",
                            fill: "none",
                            children: [(0,
                            a.jsx)("path", {
                                d: "M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0,
                            a.jsx)("path", {
                                d: "M17.5 17.5L13.875 13.875",
                                stroke: "white",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    })]
                }), (0,
                a.jsx)(tf, {
                    isOpen: r,
                    token: n,
                    user: o,
                    setLocalAdvancedFilters: et,
                    localAdvancedFilters: ee,
                    localBaseFilters: {
                        "search-text": H,
                        intake: G,
                        year: Q ? Q.Id || Q.value : ""
                    },
                    isDisabledCountry: ei,
                    roleInfo: d
                }), (0,
                a.jsx)("div", {
                    className: tu().advancedSearchButtonContainer,
                    children: (0,
                    a.jsx)("div", {
                        className: tu().advancedSearchButtonWrapper,
                        children: (0,
                        a.jsxs)("button", {
                            className: tu().advancedSearchBtn,
                            onClick: () => {
                                l()
                            }
                            ,
                            "aria-expanded": r,
                            children: [r ? "Close" : "Advanced Search", (0,
                            a.jsx)("svg", {
                                width: "21",
                                height: "20",
                                viewBox: "0 0 21 20",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                className: "".concat(tu().toggleIcon, " ").concat(r ? tu().rotated : ""),
                                children: r ? (0,
                                a.jsxs)("g", {
                                    id: "close",
                                    children: [(0,
                                    a.jsx)("path", {
                                        id: "Vector",
                                        d: "M15.5 5L5.5 15",
                                        style: {
                                            stroke: "var(--button-color-1)"
                                        },
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        id: "Vector_2",
                                        d: "M5.5 5L15.5 15",
                                        style: {
                                            stroke: "var(--button-color-1)"
                                        },
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                }) : (0,
                                a.jsxs)("g", {
                                    id: "plus",
                                    children: [(0,
                                    a.jsx)("path", {
                                        id: "Vector",
                                        d: "M10.5 4.1665V15.8332",
                                        style: {
                                            stroke: "var(--button-color-1)"
                                        },
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        id: "Vector_2",
                                        d: "M4.66797 10H16.3346",
                                        style: {
                                            stroke: "var(--button-color-1)"
                                        },
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })
                            })]
                        })
                    })
                }), (0,
                a.jsx)(eC, {
                    showApplyConfirmationModal: ed,
                    onHide: eD,
                    modelMessage: eu,
                    handleConfirmContinueClick: () => {
                        console.log("handleConfirmContinueClick"),
                        f(!0),
                        eD(),
                        eL(!0)
                    }
                }), (0,
                a.jsx)(tS.default, {
                    isOpen: E.isOpen,
                    actionState: E.alertState,
                    message: E.alertMessage,
                    title: E.title,
                    confirmAction: () => {
                        P(tk)
                    }
                }), !u && !c && (0,
                a.jsxs)("div", {
                    className: "".concat(tu().searchBarHeader, " ").concat(tu().searchBarHeaderBottom),
                    children: [(0,
                    a.jsx)(h(), {
                        src: "/images/no-results.svg",
                        alt: "No results",
                        width: 202,
                        height: 202
                    }), (0,
                    a.jsxs)("h1", {
                        className: tu().searchBarTitle,
                        children: ["Explore over ", em || "1,00,000+", " Programs"]
                    }), (0,
                    a.jsx)("p", {
                        className: tu().searchBarSubtitle,
                        children: "Use our coursefinder.ai to search"
                    })]
                })]
            })
        }
        ;
        var ty = r(29225)
          , tb = r.n(ty);
        let tj = e => {
            let {showCounts: t=!1, hasSearched: r=!1, onFirstSearchCalculationComplete: l, headerObject: n, roleInfo: o} = e
              , s = (0,
            i.useMemo)( () => (0,
            B.Xl)(o), [o])
              , d = (0,
            w.useSearchParams)()
              , c = null == d ? void 0 : d.get("eid")
              , {quickFilters: u, setQuickFilters: h, filterCounts: m, baseFilterData: p, eligibilityTab: _, enquiryData: v, showSelectedPrograms: g, setShowSelectedPrograms: f} = (0,
            x.$)()
              , {isMenuOpen: S} = (0,
            ex.n)()
              , [k,C] = (0,
            i.useState)(!1)
              , [y,b] = (0,
            i.useState)(0)
              , [j,M] = (0,
            i.useState)(!1)
              , [I,F] = (0,
            i.useState)(!0)
              , [L,E] = (0,
            i.useState)(!1)
              , P = (0,
            i.useRef)(null)
              , T = (0,
            i.useRef)(null)
              , R = (0,
            i.useRef)()
              , A = (0,
            i.useRef)(0)
              , D = (0,
            i.useRef)(!1)
              , O = (0,
            i.useRef)(!1)
              , W = (0,
            i.useRef)("")
              , V = (0,
            i.useRef)(!1);
            (0,
            i.useEffect)( () => {
                G()
            }
            , [n]),
            (0,
            i.useEffect)( () => {
                let e = null;
                return (async () => {
                    try {
                        if (document.fonts)
                            if (await document.fonts.ready,
                            document.fonts.check('24px "Material Symbols Rounded"'))
                                E(!0);
                            else
                                try {
                                    await document.fonts.load('24px "Material Symbols Rounded"'),
                                    E(!0)
                                } catch (e) {
                                    E(!0)
                                }
                        else
                            e = setTimeout( () => E(!0), 300)
                    } catch (t) {
                        e = setTimeout( () => E(!0), 300)
                    }
                }
                )(),
                () => {
                    e && clearTimeout(e)
                }
            }
            , []),
            (0,
            i.useEffect)( () => {
                if (V.current || !s || !c || !u || 0 === u.length || !(null == v ? void 0 : v.Highlights))
                    return;
                V.current = !0;
                let e = v.Highlights.split(",");
                0 !== e.length && h(u.map(t => {
                    let r = e.includes(String(t.id));
                    return {
                        ...t,
                        isActive: r
                    }
                }
                ))
            }
            , [c, u, null == v ? void 0 : v.Highlights, s]);
            let G = async () => {
                let e = (0,
                N.gQ)();
                if (e && Object.keys(e).length > 0) {
                    h(e),
                    F(!1),
                    (0,
                    N.qO)();
                    return
                }
                F(!0);
                try {
                    let e = await H(n);
                    h(e)
                } catch (e) {
                    console.error("Error fetching quick filters:", e)
                } finally {
                    F(!1)
                }
            }
              , q = e => {
                let t = e.id;
                h(e => e.map(e => e.id === t ? {
                    ...e,
                    isActive: !e.isActive
                } : e)),
                g && f(!1)
            }
              , {hasValidFilters: U, activeFilters: Q, inactiveFilters: Y} = (0,
            i.useMemo)( () => {
                let e = u && Array.isArray(u) && u.length > 0;
                return {
                    hasValidFilters: e,
                    activeFilters: e ? u.filter(e => e.isActive) : [],
                    inactiveFilters: e ? u.filter(e => !e.isActive) : []
                }
            }
            , [u]);
            R.current = (0,
            i.useCallback)( () => {
                if (!r || k || !P.current)
                    return u.length;
                let e = P.current
                  , t = e.offsetWidth;
                if (0 === t)
                    return 0;
                let l = e.querySelectorAll(".".concat(tb().filterItem))
                  , a = 0
                  , n = 120;
                Q.forEach(e => {
                    let t = Array.from(l).find(t => t.getAttribute("data-id") === String(e.id));
                    if (t)
                        a += t.offsetWidth + 8;
                    else {
                        let t = 8 * e.name.length + 64;
                        a += t + 8
                    }
                }
                );
                let o = Q.length > 0 ? Math.ceil(a / Q.length) + 8 : 0;
                if (Y.length > 0) {
                    let e = Array.from(l).filter(e => {
                        let t = e.getAttribute("data-id");
                        return Y.some(e => String(e.id) === t)
                    }
                    );
                    if (e.length > 0)
                        n = Math.ceil(e.reduce( (e, t) => e + t.offsetWidth, 0) / e.length) + 8;
                    else {
                        let e = Y[0];
                        e && (n = 8 * e.name.length + 50 + 8)
                    }
                }
                let i = e.querySelector(".".concat(tb().quickFiltersLabel))
                  , s = i ? i.offsetWidth + 8 : 0
                  , d = 85 * (u.length > 4)
                  , c = t - s - 16 - 16 - 16;
                u.length > 4 && (c -= d);
                let h = n;
                a > c || 0 === Y.length ? h = o : a > 0 && (h = (n + o) / 2);
                let m = Math.max(1, Math.min(Math.floor(c / h), u.length));
                return m >= u.length && u.length > 4 && (m = u.length),
                m
            }
            , [r, k, u, Q, Y]);
            let Z = (0,
            i.useRef)(k)
              , z = (0,
            i.useRef)(r)
              , K = (0,
            i.useRef)(Y.length)
              , X = (0,
            i.useRef)(S)
              , J = (0,
            i.useRef)(null)
              , $ = (0,
            i.useRef)(r)
              , ee = (0,
            i.useRef)(k)
              , et = (0,
            i.useRef)(Y.length)
              , er = (0,
            i.useRef)(S);
            $.current = r,
            ee.current = k,
            et.current = Y.length,
            er.current = S;
            let el = (0,
            i.useCallback)( () => {
                if ($.current && !ee.current && P.current && et.current > 0 && R.current) {
                    let e = P.current
                      , t = e.offsetWidth
                      , r = e.querySelectorAll(".".concat(tb().filterItem));
                    if ((0 === t || 0 === r.length) && A.current < 15) {
                        A.current += 1,
                        requestAnimationFrame( () => {
                            requestAnimationFrame( () => {
                                el()
                            }
                            )
                        }
                        );
                        return
                    }
                    A.current = 0;
                    let a = R.current()
                      , n = !O.current && $.current;
                    O.current = !0,
                    M(!1),
                    b(e => e !== a ? (n && l && setTimeout( () => {
                        l()
                    }
                    , 50),
                    a) : e)
                }
            }
            , [])
              , ea = (0,
            i.useCallback)( () => {
                J.current && clearTimeout(J.current),
                J.current = setTimeout( () => {
                    el()
                }
                , 150)
            }
            , [el]);
            (0,
            i.useEffect)( () => {
                if (r && !k && j && P.current && u.length > 0) {
                    let e = () => {
                        let t = P.current;
                        if (!t)
                            return;
                        let r = t.querySelectorAll(".".concat(tb().filterItem))
                          , l = t.offsetWidth
                          , a = u.length;
                        r.length >= a && l > 0 ? (D.current = !0,
                        setTimeout( () => {
                            el()
                        }
                        , 50)) : A.current < 15 && (A.current += 1,
                        requestAnimationFrame( () => {
                            requestAnimationFrame( () => {
                                e()
                            }
                            )
                        }
                        ))
                    }
                      , t = setTimeout( () => {
                        requestAnimationFrame( () => {
                            requestAnimationFrame( () => {
                                e()
                            }
                            )
                        }
                        )
                    }
                    , 100);
                    return () => clearTimeout(t)
                }
                r || (D.current = !1,
                M(!1))
            }
            , [r, k, j, u.length, el]);
            let en = (0,
            i.useRef)(_);
            (0,
            i.useEffect)( () => {
                let e = (null == p ? void 0 : p["search-text"]) || ""
                  , t = W.current !== e;
                z.current !== r && r || t && r && e ? (W.current = e,
                D.current = !1,
                O.current = !1,
                A.current = 0,
                C(!1),
                Y.length > 0 && M(!0)) : e && (W.current = e)
            }
            , [null == p ? void 0 : p["search-text"], r, Y.length]),
            (0,
            i.useEffect)( () => {
                en.current = _
            }
            , [_]),
            (0,
            i.useLayoutEffect)( () => {
                let e = Z.current !== k
                  , t = z.current !== r
                  , l = K.current
                  , a = l !== Y.length
                  , n = X.current !== S;
                return Z.current = k,
                z.current = r,
                K.current = Y.length,
                X.current = S,
                r && !k && P.current && u.length > 0 ? (!e || k || t ? t && r ? (D.current = !1,
                O.current = !1,
                A.current = 0,
                k ? M(!1) : M(!0)) : a && 0 === l && !j ? (A.current = 0,
                requestAnimationFrame( () => {
                    requestAnimationFrame( () => {
                        el()
                    }
                    )
                }
                )) : n && setTimeout( () => {
                    el()
                }
                , 550) : (A.current = 0,
                setTimeout( () => {
                    requestAnimationFrame( () => {
                        requestAnimationFrame( () => {
                            R.current && b(R.current())
                        }
                        )
                    }
                    )
                }
                , 50)),
                window.addEventListener("resize", ea)) : k || 0 !== u.length ? k ? b(u.length) : r && !k && 0 === y && u.length > 0 && (A.current = 0,
                requestAnimationFrame( () => {
                    requestAnimationFrame( () => {
                        el()
                    }
                    )
                }
                )) : b(0),
                () => {
                    window.removeEventListener("resize", ea),
                    J.current && clearTimeout(J.current)
                }
            }
            , [r, k, u, Y.length, S, el, ea]);
            let eo = (0,
            i.useMemo)( () => {
                let e = Q.length + Y.length
                  , t = r && !k ? j ? e : y : e
                  , l = [...Q, ...Y];
                return r && !k ? l.slice(0, t) : l
            }
            , [r, k, j, y, Q, Y]);
            return I ? (0,
            a.jsxs)("div", {
                className: "".concat(tb().quickFilters, " ").concat(r ? tb().searchOccurred : ""),
                children: [!r && (0,
                a.jsxs)("h3", {
                    className: tb().quickFiltersHead,
                    children: [(0,
                    a.jsx)("span", {
                        className: tb().quickFiltersBoltIcon,
                        children: (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            children: [(0,
                            a.jsx)("mask", {
                                id: "mask0_16601_10405",
                                style: {
                                    maskType: "alpha"
                                },
                                maskUnits: "userSpaceOnUse",
                                x: "0",
                                y: "0",
                                width: "24",
                                height: "24",
                                children: (0,
                                a.jsx)("rect", {
                                    width: "24",
                                    height: "24",
                                    style: {
                                        fill: "var(--button-color-1)"
                                    }
                                })
                            }), (0,
                            a.jsx)("g", {
                                mask: "url(#mask0_16601_10405)",
                                children: (0,
                                a.jsx)("path", {
                                    d: "M10.5497 18.1997L15.7247 11.9997H11.7247L12.4497 6.32471L7.82468 12.9997H11.2997L10.5497 18.1997ZM9.57667 14.4997H6.53443C6.19843 14.4997 5.95226 14.351 5.79593 14.0535C5.63943 13.7561 5.65868 13.4696 5.85368 13.194L12.4054 3.74221C12.5401 3.55371 12.7119 3.42479 12.9209 3.35546C13.1298 3.28629 13.347 3.29212 13.5727 3.37296C13.7983 3.45362 13.9634 3.59171 14.0679 3.78721C14.1724 3.98271 14.2112 4.19329 14.1842 4.41896L13.4324 10.4997H17.1632C17.5195 10.4997 17.7708 10.6594 17.9169 10.9787C18.0631 11.2979 18.0202 11.5953 17.7882 11.871L10.5439 20.5477C10.3991 20.7195 10.2222 20.8308 10.0132 20.8815C9.80418 20.932 9.60034 20.9117 9.40167 20.8207C9.20301 20.7297 9.04884 20.5906 8.93917 20.4035C8.82951 20.2163 8.78817 20.0099 8.81517 19.7842L9.57667 14.4997Z",
                                    style: {
                                        fill: "var(--button-color-1)"
                                    }
                                })
                            })]
                        })
                    }), "Quick Filters"]
                }), (0,
                a.jsxs)("div", {
                    className: "".concat(tb().skeletonWrapper, " ").concat(r ? tb().skeletonSearchOccurred : ""),
                    children: [r && (0,
                    a.jsx)("div", {
                        className: tb().skeletonLabel
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton1)
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton2)
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton3)
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton4)
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton5)
                    }), (0,
                    a.jsx)("div", {
                        className: "".concat(tb().skeletonItem, " ").concat(tb().skeleton6)
                    })]
                })]
            }) : U ? (0,
            a.jsxs)("div", {
                ref: T,
                id: r ? "quick-filters-grid-search" : void 0,
                className: "".concat(tb().quickFilters, " ").concat(r ? tb().searchOccurred : ""),
                children: [(0,
                a.jsxs)("h3", {
                    id: r ? void 0 : "quick-filters-title",
                    className: tb().quickFiltersHead,
                    children: [(0,
                    a.jsx)("span", {
                        className: tb().quickFiltersBoltIcon,
                        children: (0,
                        a.jsxs)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            children: [(0,
                            a.jsx)("mask", {
                                id: "mask0_16601_10405",
                                style: {
                                    maskType: "alpha"
                                },
                                maskUnits: "userSpaceOnUse",
                                x: "0",
                                y: "0",
                                width: "24",
                                height: "24",
                                children: (0,
                                a.jsx)("rect", {
                                    width: "24",
                                    height: "24",
                                    style: {
                                        fill: "var(--button-color-1)"
                                    }
                                })
                            }), (0,
                            a.jsx)("g", {
                                mask: "url(#mask0_16601_10405)",
                                children: (0,
                                a.jsx)("path", {
                                    d: "M10.5497 18.1997L15.7247 11.9997H11.7247L12.4497 6.32471L7.82468 12.9997H11.2997L10.5497 18.1997ZM9.57667 14.4997H6.53443C6.19843 14.4997 5.95226 14.351 5.79593 14.0535C5.63943 13.7561 5.65868 13.4696 5.85368 13.194L12.4054 3.74221C12.5401 3.55371 12.7119 3.42479 12.9209 3.35546C13.1298 3.28629 13.347 3.29212 13.5727 3.37296C13.7983 3.45362 13.9634 3.59171 14.0679 3.78721C14.1724 3.98271 14.2112 4.19329 14.1842 4.41896L13.4324 10.4997H17.1632C17.5195 10.4997 17.7708 10.6594 17.9169 10.9787C18.0631 11.2979 18.0202 11.5953 17.7882 11.871L10.5439 20.5477C10.3991 20.7195 10.2222 20.8308 10.0132 20.8815C9.80418 20.932 9.60034 20.9117 9.40167 20.8207C9.20301 20.7297 9.04884 20.5906 8.93917 20.4035C8.82951 20.2163 8.78817 20.0099 8.81517 19.7842L9.57667 14.4997Z",
                                    style: {
                                        fill: "var(--button-color-1)"
                                    }
                                })
                            })]
                        })
                    }), "Quick Filters"]
                }), (0,
                a.jsxs)("div", {
                    ref: P,
                    className: "".concat(tb().quickFiltersList, " ").concat(r && !k ? tb().collapsed : ""),
                    children: [r && (0,
                    a.jsx)("span", {
                        id: "quick-filters-title",
                        className: tb().quickFiltersLabel,
                        children: "Quick Filters:"
                    }), eo.map(e => {
                        var r, l;
                        let n = e.isActive
                          , o = (null == (l = m.quickFiltersCount) || null == (r = l["".concat(_)]) ? void 0 : r[e.id]) || 0
                          , i = e.description || (e.name.toLowerCase().includes("stem") ? "STEM (Science, Technology, Engineering, and Mathematics) programs focus on technical and scientific fields of study." : "")
                          , s = (0,
                        a.jsxs)("span", {
                            className: "".concat(tb().filterItem, " ").concat(n ? tb().active : tb().inactive),
                            "data-id": e.id,
                            onClick: () => q(e),
                            children: [(0,
                            a.jsxs)("span", {
                                className: tb().iconWrapper,
                                children: [!L && (0,
                                a.jsx)("span", {
                                    className: tb().iconSkeleton
                                }), (0,
                                a.jsx)("span", {
                                    className: "material-symbols-rounded",
                                    style: {
                                        visibility: L ? "visible" : "hidden",
                                        position: L ? "static" : "absolute"
                                    },
                                    children: (e => e.icon ? e.icon : ({
                                        "location-canada": "location_on",
                                        "program-graduate": "school",
                                        work: "work",
                                        check: "check_circle",
                                        percent: "percent",
                                        clock: "schedule",
                                        award: "emoji_events",
                                        star: "star",
                                        briefcase: "business_center",
                                        dollar: "attach_money",
                                        "credit-card": "credit_card",
                                        "map-pin": "place",
                                        users: "people",
                                        "check-circle": "check_circle",
                                        "file-text": "description",
                                        shield: "security",
                                        "graduation-cap": "school",
                                        paid: "paid",
                                        speed: "schedule",
                                        dictionary: "menu_book"
                                    })[e.id] || "filter_list")(e)
                                })]
                            }), e.name, t && void 0 !== o && (0,
                            a.jsxs)("span", {
                                className: tb().quickFilterCount,
                                children: ["(", o, ")"]
                            }), n && (0,
                            a.jsx)("span", {
                                className: tb().removeFilter,
                                onClick: t => {
                                    t.stopPropagation(),
                                    q(e)
                                }
                                ,
                                children: (0,
                                a.jsxs)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "16",
                                    height: "16",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    children: [(0,
                                    a.jsx)("path", {
                                        d: "M12 4L4 12",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }), (0,
                                    a.jsx)("path", {
                                        d: "M4 4L12 12",
                                        stroke: "white",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                })
                            })]
                        }, e.id);
                        return i ? (0,
                        a.jsx)(eu, {
                            content: i,
                            placement: "bottom",
                            children: s
                        }, e.id) : s
                    }
                    ), r && (k || !k && u.length > y) && (0,
                    a.jsx)("span", {
                        className: tb().viewMoreLink,
                        onClick: () => {
                            C(!k),
                            k && R.current && u.length > 0 && (O.current = !1,
                            requestAnimationFrame( () => {
                                requestAnimationFrame( () => {
                                    setTimeout( () => {
                                        if (R.current) {
                                            let e = R.current();
                                            O.current = !0,
                                            b(e)
                                        }
                                    }
                                    , 30)
                                }
                                )
                            }
                            ))
                        }
                        ,
                        children: k ? "View Less" : "View More"
                    })]
                })]
            }) : null
        }
        ;
        var tw = r(68971)
          , tN = r.n(tw)
          , tM = r(24511)
          , tI = r(22386)
          , tF = r(59798);
        let tL = () => (0,
        a.jsx)(tF.TrackingHeadScript, {
            id: "GTM-P3K5LZX5",
            isGTM: !0
        })
          , tB = {
            isOpen: !1,
            alertState: "",
            alertMessage: "",
            title: ""
        }
          , tE = e => {
            let {className: t="", accessToken: r, user: l, roleInfo: n, haveChatbotAccess: o, themeSettingsData: s} = e
              , d = (0,
            w.useSearchParams)()
              , c = (0,
            i.useMemo)( () => null == d ? void 0 : d.get("eid"), [d])
              , [u,h] = (0,
            i.useState)(!1)
              , [m,p] = (0,
            i.useState)(!1)
              , [_,v] = (0,
            i.useState)([])
              , [g,f] = (0,
            i.useState)(!1)
              , [S,k] = (0,
            i.useState)(!1)
              , [C,y] = (0,
            i.useState)(null)
              , [b,j] = (0,
            i.useState)(tB)
              , F = (0,
            i.useRef)(!1)
              , {searchConfig: L, setSearchConfig: E, filterConfig: R, setFilterConfig: D, baseFilterData: O, setBaseFilterData: W, advancedFilterData: H, refineFilters: q, setRefineFilters: U, setAdvancedFilterData: Q, quickFilters: Y, setQuickFilters: Z, setFilterCounts: z, setSortOptions: K, sortBy: X, setSortBy: J, featuredUniversities: $, setFeaturedUniversities: ee, eligibilityData: et, partnerRelevantData: er, setEnquiryData: ea, setShowSelectedPrograms: en, setSelectedPrograms: eo, setSelectedProgramDetails: ei, enquiryData: es, filterCounts: ed, eligibilityTab: ec, setEligibilityTab: eu, setCurrentPage: eh} = (0,
            x.$)()
              , em = (0,
            i.useMemo)( () => (0,
            B.Xl)(n), [n])
              , {userData: ep} = (0,
            ex.n)()
              , {featurePartnerPermissions: e_, isChatbotForStaffVisible: ev} = (0,
            tM.D)()
              , eg = (0,
            i.useMemo)( () => eS(ep), [ep])
              , {isUpcomingDeadlinesEnabled: ek, isQuickFiltersEnabled: eC, isFeaturedUniversityEnabled: ey} = (0,
            i.useMemo)( () => {
                let e = (null == e_ ? void 0 : e_["Upcoming Deadlines"]) || em;
                return {
                    isUpcomingDeadlinesEnabled: e,
                    isQuickFiltersEnabled: (null == e_ ? void 0 : e_["Quick Filters"]) || em,
                    isFeaturedUniversityEnabled: (null == e_ ? void 0 : e_.Featured_University) || em
                }
            }
            , [e_, em]);
            (0,
            i.useEffect)( () => {
                window.SEARCH_RESULTS = _
            }
            , [_]),
            (0,
            i.useEffect)( () => {
                c && em && eb(atob(c))
            }
            , [c]);
            let eb = async e => {
                try {
                    let t = await el(eN, e);
                    Object.keys(t).length > 0 && (ea(t),
                    p(!0))
                } catch (e) {
                    console.error("Failed to fetch enquiry data:", e)
                }
            }
              , ej = async function() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                  , r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2]
                  , l = arguments.length > 3 ? arguments[3] : void 0
                  , a = "intake"in e ? e.intake : O.intake
                  , n = 0 === (Array.isArray(a) ? a : []).filter(e => "all" !== e).length
                  , o = Object.prototype.hasOwnProperty.call(e, "search-text") ? e["search-text"] : null == O ? void 0 : O["search-text"]
                  , {isSearchOrAdvancedMissing: i} = (0,
                I.E9)(o, t);
                if (i) {
                    y("Please enter a search keyword or location"),
                    j({
                        isOpen: !0,
                        alertState: "error",
                        title: "Error",
                        alertMessage: "Please type in a Program Name / University Name or select any one field in Advanced Search."
                    });
                    return
                }
                if (n)
                    return void j({
                        isOpen: !0,
                        alertState: "error",
                        title: "Error",
                        alertMessage: "Please select at least 1 intake."
                    });
                f(!0),
                y(null);
                try {
                    let a = {
                        ...e,
                        ...t
                    };
                    if (a["search-text"] && a["search-text"].trim() ? a["search-text"] = a["search-text"].trim() : delete a["search-text"],
                    a.intake && Array.isArray(a.intake)) {
                        let e = a.intake.filter(e => "all" !== e);
                        e.length > 0 ? a.intake = e : delete a.intake
                    }
                    let n = {
                        ...e
                    };
                    n["search-text"] || delete n["search-text"],
                    W(n),
                    Q(t),
                    eI(a);
                    let o = await A(eN, {
                        filters: a
                    }, em);
                    r || (eT(t),
                    U({})),
                    eh(1),
                    v(o),
                    !l && et && Object.keys(et).length > 0 && eu(M.Zf.ELIGIBLE);
                    let i = !u;
                    h(!0),
                    en(!1),
                    eo([]),
                    ei([]),
                    i || (0,
                    N.NT)({
                        isStaffUser: em
                    })
                } catch (e) {
                    console.error("Search error:", e),
                    y("Failed to perform search. Please try again."),
                    v([])
                } finally {
                    f(!1)
                }
            }
              , ew = (0,
            i.useMemo)( () => (0,
            B.F6)(l), [l])
              , eN = (0,
            i.useMemo)( () => ({
                Authorization: "Bearer ".concat(r),
                "x-userid": ew
            }), [r, ew])
              , eM = async () => {
                try {
                    let e = await P(eN);
                    E(e);
                    let t = e["search-landing-filters"]
                      , r = e["all-advanced-filters"]
                      , l = (0,
                    I.w0)(r)
                      , a = [t.intake["filter-key"], t.year["filter-key"], ...l, "student-country"];
                    await eF(a.join(","))
                } catch (e) {
                    console.error("Failed to fetch search program config:", e)
                }
            }
              , eI = async e => {
                try {
                    k(!0);
                    let {filterString: t} = (0,
                    I.Uo)(L)
                      , r = await T(eN, "".concat("refine-tuition-fee-discrete-values,refine-tuition-fee-min-max-values", ",").concat(t), {
                        "filters-applied": {
                            "base-filters": e
                        }
                    });
                    return D(e => ({
                        ...e,
                        ...r
                    })),
                    r
                } catch (e) {
                    console.error("Failed to fetch search program filters:", e)
                } finally {
                    k(!1)
                }
            }
              , eF = async e => {
                try {
                    let t = await T(eN, e);
                    return D(e => ({
                        ...e,
                        ...t
                    })),
                    t
                } catch (e) {
                    alert("Failed to fetch search program filters")
                }
            }
              , eL = async () => {
                try {
                    let e = await V(eN);
                    ee(e)
                } catch (e) {
                    console.error("Failed to fetch featured universities:", e)
                }
            }
              , eB = async () => {
                try {
                    let e = await G(eN);
                    ee(e)
                } catch (e) {
                    console.error("Failed to fetch featured universities:", e)
                }
            }
            ;
            (0,
            i.useEffect)( () => {
                em ? eB() : eL(),
                eM()
            }
            , []);
            let eP = (0,
            i.useCallback)(e => {
                let t = q["refine-university"]
                  , r = q["refine-program-level"]
                  , l = q["refine-tuition-fee-min-max-values"]
                  , a = eC ? Y.filter(e => e.isActive).map(e => e.id) : []
                  , n = {}
                  , o = {}
                  , i = {}
                  , s = Array.isArray(t) && t.length > 0
                  , d = Array.isArray(r) && r.length > 0
                  , c = "number" == typeof (null == l ? void 0 : l["min-value"]) && l["min-value"] >= 0 || (null == l ? void 0 : l.aboveMaxValue)
                  , u = a.length > 0
                  , h = s ? new Set(t) : void 0
                  , m = d ? new Set(r) : void 0
                  , p = c ? l["min-value"] : -1 / 0
                  , _ = c ? l["max-value"] : 1 / 0
                  , v = {
                    "": [],
                    Eligible: [],
                    NonEligible: []
                }
                  , g = [];
                return e.forEach(e => {
                    var t, r, x;
                    let f = !s || (null == h ? void 0 : h.has(e.UniversityId))
                      , S = !d || (null == m ? void 0 : m.has(e.StudyLevelId))
                      , k = !c || !(null == l ? void 0 : l.aboveMaxValue) && e.Amount >= p && e.Amount <= _ || (null == l ? void 0 : l.aboveMaxValue) && e.Amount > (null == (t = R["refine-tuition-fee-min-max-values"]) ? void 0 : t["max-value"])
                      , C = (e.Highlights || "").split(",").map(e => Number(e)).filter(e => Number.isFinite(e))
                      , y = !u || a.some(e => C.includes(e))
                      , {openIntakes: b, closedIntakes: j, formattedOpenIntakes: w, formattedClosedIntakes: N, isDeadlinePassed: F, isCourseClosed: L} = (0,
                    I.sH)(e, O, ek)
                      , B = {
                        ...e,
                        openIntakes: b,
                        closedIntakes: j,
                        formattedOpenIntakes: w,
                        formattedClosedIntakes: N,
                        isDeadlinePassed: F,
                        isOpenCourse: !L && b.length > 0,
                        isCourseClosed: L
                    }
                      , E = "";
                    if (!eg && et && Object.keys(et).length > 0) {
                        let e = ef(B, et, er, em);
                        E = (B = {
                            ...B,
                            ...e
                        }).isEligible ? M.Zf.ELIGIBLE : M.Zf.NONELIGIBLE
                    }
                    if (B = {
                        ...B,
                        groupStatus: E
                    },
                    g.push(B),
                    f && S && k && y && v[E].push(B),
                    f && k && y) {
                        let t = e.StudyLevelId;
                        o[B.groupStatus] || (o[B.groupStatus] = {}),
                        o[B.groupStatus][t] = ((null == (r = o[B.groupStatus]) ? void 0 : r[t]) || 0) + 1
                    }
                    if (S && k && y) {
                        let t = e.UniversityId;
                        n[B.groupStatus] || (n[B.groupStatus] = {}),
                        n[B.groupStatus][t] = ((null == (x = n[B.groupStatus]) ? void 0 : x[t]) || 0) + 1
                    }
                    f && S && k && C.forEach(e => {
                        var t;
                        i[B.groupStatus] || (i[B.groupStatus] = {}),
                        i[B.groupStatus][e] = ((null == (t = i[B.groupStatus]) ? void 0 : t[e]) || 0) + 1
                    }
                    )
                }
                ),
                z({
                    universitiesCount: n,
                    programLevelsCount: o,
                    quickFiltersCount: i
                }),
                {
                    formattedCourses: g,
                    groupPrograms: v
                }
            }
            , [q, Y, O, eg, et, er, em, eC, ek]);
            (0,
            i.useEffect)( () => {
                ( () => {
                    let e = new Set
                      , t = [];
                    (_ || []).forEach(r => {
                        let l = Number(null == r ? void 0 : r.StudyLevelId)
                          , a = "string" == typeof (null == r ? void 0 : r.Studylvl) ? r.Studylvl : (null == r ? void 0 : r.Studylvl) || "";
                        Number.isFinite(l) && a && (e.has(l) || (e.add(l),
                        t.push(r)))
                    }
                    );
                    let r = t.map(e => ({
                        value: e.StudyLevelId,
                        label: e.Studylvl
                    }));
                    D(e => ({
                        ...e,
                        "refine-program-level": r
                    }))
                }
                )()
            }
            , [_]),
            (0,
            i.useEffect)( () => {
                ( () => {
                    let e = new Set
                      , t = [];
                    (_ || []).forEach(r => {
                        let l = Number(null == r ? void 0 : r.UniversityId)
                          , a = "string" == typeof (null == r ? void 0 : r.universityName) ? r.universityName : (null == r ? void 0 : r.UniversityName) || "";
                        Number.isFinite(l) && a && (e.has(l) || (e.add(l),
                        t.push(r)))
                    }
                    );
                    let r = (0,
                    I.od)(t, X, H, $).map(e => ({
                        value: e.UniversityId,
                        label: e.universityName
                    }));
                    D(e => ({
                        ...e,
                        "refine-university": r
                    }))
                }
                )()
            }
            , [X, _, H, $]),
            (0,
            i.useEffect)( () => {
                !eC && Y.length > 0 && Z([])
            }
            , [eC, Y]);
            let eT = e => {
                let t = eR(e);
                J({
                    label: t[0].name,
                    value: t[0].sortBy
                })
            }
            ;
            (0,
            i.useEffect)( () => {
                if (!F.current && ey && $ && Object.keys($).length > 0) {
                    let e = eR(H);
                    J({
                        label: e[0].name,
                        value: e[0].sortBy
                    }),
                    F.current = !0
                }
            }
            , [ey, $]);
            let eR = e => {
                let t = e.country || []
                  , r = [...M.F3];
                return ey || (r = r.filter(e => "Featured" != e.value)),
                0 != t.length && "Featured" === r[0].value && 0 == t.filter(e => $["C" + e]).length && (r = r.filter(e => "Featured" != e.value)),
                r.map(e => {
                    e.sortBy.currency && (e.isDisabled = 1 !== t.length)
                }
                ),
                r
            }
            ;
            (0,
            i.useEffect)( () => {
                ( () => {
                    let {quickFiltersCount: e} = ed || {}
                      , t = eR(H);
                    if (e) {
                        let r = Y.filter(t => {
                            var r;
                            let l = (null == e || null == (r = e["".concat(ec)]) ? void 0 : r[t.id]) || 0;
                            return t.isActive && t.isSortingEnabled && l > 0
                        }
                        ).map(e => ({
                            value: e.name,
                            name: e.name,
                            sortBy: {
                                field: "quickFilters",
                                order: "desc",
                                value: Number(e.id)
                            }
                        }));
                        r.length > 0 && (t = [...t, ...r])
                    }
                    t.find(e => "quickFilters" === e.sortBy.field ? e.sortBy.value === X.value.value : e.name === X.label) || J({
                        label: t[0].name,
                        value: t[0].sortBy
                    }),
                    K(t)
                }
                )()
            }
            , [H, $, ey, Y, null == ed ? void 0 : ed.quickFiltersCount, ec]);
            let {formattedCourses: eA, groupPrograms: eO} = (0,
            i.useMemo)( () => eP(_), [_, eP]);
            return (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsxs)("div", {
                    className: "".concat(tN().searchProgramContainer, " ").concat(t),
                    children: [g && (0,
                    a.jsx)(eE.A, {}), (0,
                    a.jsx)("div", {
                        className: tN().searchSection,
                        children: (0,
                        a.jsx)("div", {
                            className: tN().searchContainer,
                            children: (0,
                            a.jsx)(tC, {
                                onSearch: ej,
                                isAdvancedSearchOpen: m,
                                onAdvancedSearchToggle: () => {
                                    p(!m)
                                }
                                ,
                                token: r,
                                user: l,
                                headerObject: eN,
                                roleInfo: n,
                                showSearchResults: u,
                                isQuickFiltersEnabled: eC
                            })
                        })
                    }), eC && (0,
                    a.jsx)(tj, {
                        showCounts: u,
                        hasSearched: u,
                        onFirstSearchCalculationComplete: () => {
                            (0,
                            N.NT)({
                                isStaffUser: em
                            })
                        }
                        ,
                        headerObject: eN,
                        roleInfo: n
                    }), em && !!c && Object.keys(es).length > 0 && (0,
                    a.jsxs)("div", {
                        className: tN().enquirySearchContainer,
                        children: [(0,
                        a.jsxs)("span", {
                            children: ["Enquiry Search for", " ", (0,
                            a.jsxs)("strong", {
                                children: [null == es ? void 0 : es.FirstName, " ", null == es ? void 0 : es.LastName]
                            }), " from", " ", (0,
                            a.jsx)("strong", {
                                children: null == es ? void 0 : es.PartnerCompanyName
                            })]
                        }), (0,
                        a.jsx)("span", {
                            className: tN().link,
                            onClick: () => {
                                if (c) {
                                    let e = atob(c);
                                    window.location.href = "".concat("https://www.coursefinder.ai", "/Enquiry/StaffEnquiry?id=").concat(e)
                                }
                            }
                            ,
                            role: "button",
                            children: "View Enquiry"
                        })]
                    }), u && (0,
                    a.jsx)(ts, {
                        groupPrograms: eO,
                        formattedCourses: eA,
                        searchError: C,
                        onBackToSearch: () => h(!1),
                        accessToken: r,
                        user: l,
                        isLoadingRefineFilters: S,
                        headerObject: eN,
                        roleInfo: n,
                        isQuickFiltersEnabled: eC
                    }), (0,
                    a.jsx)(eD.A, {
                        isOpen: b.isOpen,
                        actionState: b.alertState,
                        message: b.alertMessage,
                        title: b.title,
                        confirmAction: () => {
                            j(tB)
                        }
                    })]
                }), (0,
                a.jsx)(tL, {}), (!em && o || em && ev) && (0,
                a.jsx)(tI.A, {
                    accessToken: r,
                    userId: ew,
                    roleInfo: n,
                    nodebaseurl: "https://api.coursefinder.ai/cf/v1",
                    reactbaseurl: "https://app.coursefinder.ai",
                    themeSettingsData: s,
                    username: null == ep ? void 0 : ep.first_name
                })]
            })
        }
        ;
        var tP = r(56188)
          , tT = !0;
        let tR = e => {
            let {accessToken: t, user: r, roleInfo: l, themeSettingsData: n, isCustomTheme: i, haveChatbotAccess: s} = e;
            return (0,
            tP.A)({
                isCustomTheme: i,
                themeSettingsData: n,
                isThemeV2: !0
            }),
            (0,
            a.jsxs)(a.Fragment, {
                children: [(0,
                a.jsxs)(o(), {
                    children: [(0,
                    a.jsx)("title", {
                        children: "Search Program"
                    }), (0,
                    a.jsx)("meta", {
                        name: "viewport",
                        content: "initial-scale=1.0, width=device-width"
                    })]
                }), (0,
                a.jsx)("div", {
                    className: d().componentLayout,
                    children: (0,
                    a.jsx)(tE, {
                        accessToken: t,
                        user: r,
                        roleInfo: l,
                        haveChatbotAccess: s,
                        themeSettingsData: n
                    })
                })]
            })
        }
    }
    ,
    89049: e => {
        e.exports = {
            advancedSearchContainer: "AdvancedSearch_advancedSearchContainer__JU7A6",
            expanded: "AdvancedSearch_expanded__VAGmp",
            advancedSearchHeader: "AdvancedSearch_advancedSearchHeader__2sxMN",
            selectedFilters: "AdvancedSearch_selectedFilters__IbZMA",
            filterPill: "AdvancedSearch_filterPill__SPp0a",
            filterRemove: "AdvancedSearch_filterRemove__VeMRx",
            searchButton: "AdvancedSearch_searchButton__t8f8_",
            advancedSearchContent: "AdvancedSearch_advancedSearchContent__ptPoG",
            advancedSearchButtonContainer: "AdvancedSearch_advancedSearchButtonContainer__vm5lT",
            advancedSearchToggleBtn: "AdvancedSearch_advancedSearchToggleBtn__j6U5H",
            advancedSearchTitle: "AdvancedSearch_advancedSearchTitle__Tj9dA",
            clearAllBtn: "AdvancedSearch_clearAllBtn__GqPmJ",
            advancedSearchFilters: "AdvancedSearch_advancedSearchFilters__NA49u",
            filterColumn: "AdvancedSearch_filterColumn___shim",
            checkboxList: "AdvancedSearch_checkboxList__IVInX",
            newHighlightParent: "AdvancedSearch_newHighlightParent__Zh5Mb",
            newHighlight: "AdvancedSearch_newHighlight__Sji_E",
            checkboxItem: "AdvancedSearch_checkboxItem__hporZ",
            checkmark: "AdvancedSearch_checkmark__bxRu3",
            disabled: "AdvancedSearch_disabled__SW_sG",
            requirementItem: "AdvancedSearch_requirementItem__qqw1F",
            "info-icon": "AdvancedSearch_info-icon__UC2d_",
            infoIconWrapper: "AdvancedSearch_infoIconWrapper__BBYx8",
            infoIcon: "AdvancedSearch_infoIcon___5ekI",
            dropdownGroup: "AdvancedSearch_dropdownGroup__oq30w",
            dropdownItem: "AdvancedSearch_dropdownItem__6E4fy",
            formSelect: "AdvancedSearch_formSelect__DCCgI",
            selectFilterWrapper: "AdvancedSearch_selectFilterWrapper__6fp_H",
            inputGroupAddon: "AdvancedSearch_inputGroupAddon__WVAtm",
            selectFilter: "AdvancedSearch_selectFilter__yfQKX",
            stateSelect: "AdvancedSearch_stateSelect__ybl3j",
            durationSelect: "AdvancedSearch_durationSelect__2M4d1",
            eslElpSelect: "AdvancedSearch_eslElpSelect__eHQC9",
            disciplineAreaDropdownItem: "AdvancedSearch_disciplineAreaDropdownItem__7yCuz",
            advancedSearchFooter: "AdvancedSearch_advancedSearchFooter__7kf7K",
            closeButton: "AdvancedSearch_closeButton__bd35P",
            "advanced-search-container": "AdvancedSearch_advanced-search-container__Lb4SG",
            "filter-pill": "AdvancedSearch_filter-pill__qZQpf",
            "form-select": "AdvancedSearch_form-select__gVmh8"
        }
    }
    ,
    89524: e => {
        e.exports = {
            downloadTop: "SelectedFieldsToDownload_downloadTop__2og0w",
            dialog: "SelectedFieldsToDownload_dialog__yxcpH",
            modalClass: "SelectedFieldsToDownload_modalClass__I1Wbj",
            modalHeader: "SelectedFieldsToDownload_modalHeader__5rh_U",
            modalBody: "SelectedFieldsToDownload_modalBody__A6d6B",
            modalFooter: "SelectedFieldsToDownload_modalFooter__VeUSK",
            modalTitle: "SelectedFieldsToDownload_modalTitle__tfhs1",
            modalBackdrop: "SelectedFieldsToDownload_modalBackdrop__tENQe",
            modalTitleClass: "SelectedFieldsToDownload_modalTitleClass__i3Pq9",
            modalHeaderWrapper: "SelectedFieldsToDownload_modalHeaderWrapper__7tPTk",
            closeButton: "SelectedFieldsToDownload_closeButton__AsL8F",
            hiddenCloseButton: "SelectedFieldsToDownload_hiddenCloseButton__aAihJ",
            columnsWrapper: "SelectedFieldsToDownload_columnsWrapper__ZbSgh",
            column: "SelectedFieldsToDownload_column__Uy8XZ",
            withDivider: "SelectedFieldsToDownload_withDivider__WXk0d",
            checkboxLabel: "SelectedFieldsToDownload_checkboxLabel__L7iae",
            footer: "SelectedFieldsToDownload_footer__276fz",
            footerRight: "SelectedFieldsToDownload_footerRight__sbEBh",
            clearBtn: "SelectedFieldsToDownload_clearBtn___QDps",
            primaryBtn: "SelectedFieldsToDownload_primaryBtn__C_rq_",
            loaderOverlay: "SelectedFieldsToDownload_loaderOverlay__X27pd"
        }
    }
    ,
    93617: e => {
        e.exports = {
            modalClass: "ReportIssueModal_modalClass__0mrPD",
            modalHeader: "ReportIssueModal_modalHeader__pYUH0",
            modalBody: "ReportIssueModal_modalBody__4hLKL",
            modalTitle: "ReportIssueModal_modalTitle__k58Ub",
            modalFooter: "ReportIssueModal_modalFooter__rtKVd",
            modalHeaderWrapper: "ReportIssueModal_modalHeaderWrapper__QBGt3",
            closeButton: "ReportIssueModal_closeButton__sgAnp",
            hiddenCloseButton: "ReportIssueModal_hiddenCloseButton__dSkQ6",
            modalTitleClass: "ReportIssueModal_modalTitleClass__9oQwL",
            modalContent: "ReportIssueModal_modalContent__o1QC2",
            descriptionText: "ReportIssueModal_descriptionText__UVTY7",
            formGroup: "ReportIssueModal_formGroup__Rex6O",
            label: "ReportIssueModal_label__rxDrj",
            textarea: "ReportIssueModal_textarea__CHlZa",
            modalFooterClass: "ReportIssueModal_modalFooterClass__ZhEtv",
            submitButton: "ReportIssueModal_submitButton__K1ibJ",
            modalDialog: "ReportIssueModal_modalDialog__7cqKI",
            modalBackdrop: "ReportIssueModal_modalBackdrop__uMlwx"
        }
    }
    ,
    96499: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => l.A
        });
        var l = r(66364)
    }
    ,
    96769: e => {
        e.exports = {
            modalDialog: "SelectStudentModal_modalDialog__J_A1l",
            modalHeader: "SelectStudentModal_modalHeader__TLM2G",
            modalTitle: "SelectStudentModal_modalTitle__z5JwF",
            modalBody: "SelectStudentModal_modalBody__c5Znm",
            modalContent: "SelectStudentModal_modalContent__LXQPf",
            formGroup: "SelectStudentModal_formGroup__svYkp",
            label: "SelectStudentModal_label__yN5RC",
            required: "SelectStudentModal_required__ruGmY",
            radioGroup: "SelectStudentModal_radioGroup__SZoj_",
            radioLabel: "SelectStudentModal_radioLabel__pLKbi",
            radioInput: "SelectStudentModal_radioInput__OqxuA",
            radioText: "SelectStudentModal_radioText__IeaXm",
            modalFooter: "SelectStudentModal_modalFooter__ETYsa",
            footerContent: "SelectStudentModal_footerContent__lqv_u",
            applyButton: "SelectStudentModal_applyButton___nzOA",
            formRow: "SelectStudentModal_formRow___balG",
            inputField: "SelectStudentModal_inputField__PuNTI",
            inlineSelect: "SelectStudentModal_inlineSelect__Vcg1J",
            dropdownArrow: "SelectStudentModal_dropdownArrow__YNprZ",
            arrowUp: "SelectStudentModal_arrowUp__5ekTs",
            errorMessageText: "SelectStudentModal_errorMessageText__Qp2AX",
            mobileInputWrapper: "SelectStudentModal_mobileInputWrapper__mzY_8",
            countryCodeSelect: "SelectStudentModal_countryCodeSelect__AA2_g",
            countryCodeOption: "SelectStudentModal_countryCodeOption__S430W",
            fi: "SelectStudentModal_fi__LC47Y",
            countryCodeValue: "SelectStudentModal_countryCodeValue__kjw_8",
            mobileInputContainer: "SelectStudentModal_mobileInputContainer__cSANM",
            mobileIcon: "SelectStudentModal_mobileIcon__qlETf",
            emailInputContainer: "SelectStudentModal_emailInputContainer__UEesq",
            emailIcon: "SelectStudentModal_emailIcon__Zjwsh",
            phoneInputContainer: "SelectStudentModal_phoneInputContainer__qZYQW",
            phoneInput: "SelectStudentModal_phoneInput__PunxN",
            error: "SelectStudentModal_error__jZXMj",
            errorPopupModal: "SelectStudentModal_errorPopupModal__sOpQp",
            errorPopupHeader: "SelectStudentModal_errorPopupHeader__z6MTZ",
            errorPopupBody: "SelectStudentModal_errorPopupBody__wvToQ",
            errorPopupContent: "SelectStudentModal_errorPopupContent___WWV6",
            errorPopupIconWrapper: "SelectStudentModal_errorPopupIconWrapper__kb9qg",
            errorPopupIcon: "SelectStudentModal_errorPopupIcon__pe4FX",
            errorPopupTitle: "SelectStudentModal_errorPopupTitle__vWK01",
            errorPopupMessage: "SelectStudentModal_errorPopupMessage__9Euf_",
            errorPopupButton: "SelectStudentModal_errorPopupButton__Q8OhS"
        }
    }
    ,
    98143: (e, t, r) => {
        "use strict";
        r.d(t, {
            A: () => i
        });
        var l = r(37876);
        r(14232);
        var a = r(64838)
          , n = r(35244)
          , o = r.n(n);
        let i = () => (0,
        l.jsx)("div", {
            className: o().loader,
            children: (0,
            l.jsx)(a.A, {
                animation: "border",
                className: o().spinner
            })
        })
    }
    ,
    99557: e => {
        e.exports = {
            resultsGrid: "ProgramCard_resultsGrid__5iPL_",
            resultCard: "ProgramCard_resultCard__Uk1jB",
            cardHeaderContainer: "ProgramCard_cardHeaderContainer__iJC8M",
            programName: "ProgramCard_programName__pekwi",
            highlightBadgeWrap: "ProgramCard_highlightBadgeWrap__YJMRG",
            highlightBadge: "ProgramCard_highlightBadge__ClWHc",
            materialSymbolsRounded: "ProgramCard_materialSymbolsRounded__oiZPH",
            removeButton: "ProgramCard_removeButton__0Q4Ui",
            cardContent: "ProgramCard_cardContent__Fh62P",
            uniCountryPanel: "ProgramCard_uniCountryPanel__4_INI",
            universityProgram: "ProgramCard_universityProgram__W2khS",
            countryDiv: "ProgramCard_countryDiv__hVRQw",
            iconBlue: "ProgramCard_iconBlue__ye_2B",
            conText: "ProgramCard_conText__TQaac",
            fontSize16: "ProgramCard_fontSize16__I5rKv",
            searchResultItems: "ProgramCard_searchResultItems__saXRD",
            greyLabel: "ProgramCard_greyLabel__gxDUe",
            divintake: "ProgramCard_divintake__mUfJw",
            intakeIconDiv: "ProgramCard_intakeIconDiv__Y3dNA",
            openCloseIntakeWrapper: "ProgramCard_openCloseIntakeWrapper__wkjO6",
            openIntakeDiv: "ProgramCard_openIntakeDiv__miGXM",
            intakeCard: "ProgramCard_intakeCard__HL7JO",
            dFlex: "ProgramCard_dFlex__3j5AS",
            tutiondiv: "ProgramCard_tutiondiv__fkKt7",
            borderLeft: "ProgramCard_borderLeft__sGsLi",
            applicationdiv: "ProgramCard_applicationdiv__4k1bO",
            commissiondiv: "ProgramCard_commissiondiv__wa4Bu",
            dFlexCommission: "ProgramCard_dFlexCommission__2Duz3",
            comtxt: "ProgramCard_comtxt__D0SLv",
            commissionTooltipTrigger: "ProgramCard_commissionTooltipTrigger___2lF5",
            tooltip: "ProgramCard_tooltip__q_G4f",
            tooltipContent: "ProgramCard_tooltipContent__CrV1n",
            concentrations: "ProgramCard_concentrations__aOWEG",
            courseDetailText: "ProgramCard_courseDetailText__V0Z_F",
            conce: "ProgramCard_conce__za0LO",
            readMore: "ProgramCard_readMore__5Rsfo",
            rankingDetails: "ProgramCard_rankingDetails__GjIH4",
            concentrationAndSomethingNotRight: "ProgramCard_concentrationAndSomethingNotRight__9xAIp",
            modalCourseCorrectionsRequestLink: "ProgramCard_modalCourseCorrectionsRequestLink__rdwns",
            modalCourseCorrectionsRequestLinkUnderline: "ProgramCard_modalCourseCorrectionsRequestLinkUnderline__q5174",
            rankBorder: "ProgramCard_rankBorder__y2OOK",
            rank: "ProgramCard_rank__3JkcC",
            rankingsContainer: "ProgramCard_rankingsContainer__eCH6_",
            ranking: "ProgramCard_ranking__7GJSn",
            selectedProgramsSection: "ProgramCard_selectedProgramsSection__EWhcC",
            clearfix: "ProgramCard_clearfix__4FJj3",
            gridRow: "ProgramCard_gridRow__BrbjD",
            gridColHalf: "ProgramCard_gridColHalf__GkzE5",
            gridColFull: "ProgramCard_gridColFull__RSPa_",
            flexDisplay: "ProgramCard_flexDisplay__qSgia",
            applicationDiv: "ProgramCard_applicationDiv__k2x8M",
            tutionDiv: "ProgramCard_tutionDiv__L_Gjx",
            blockDisplay: "ProgramCard_blockDisplay__FDP_j",
            leftBorder: "ProgramCard_leftBorder__gaxz_",
            marginBottom: "ProgramCard_marginBottom__XG2Vw",
            courseDescription: "ProgramCard_courseDescription__HSNtK",
            courseDescriptionContent: "ProgramCard_courseDescriptionContent__f03jQ",
            courseDescriptionText: "ProgramCard_courseDescriptionText__9_tFb",
            readMoreLink: "ProgramCard_readMoreLink__KlkkK",
            rankingSection: "ProgramCard_rankingSection__xcNlF",
            linkPrimary: "ProgramCard_linkPrimary__llXAo",
            textDark: "ProgramCard_textDark__ZkVPh",
            underlinedLink: "ProgramCard_underlinedLink__kPl0x",
            rankingItem: "ProgramCard_rankingItem__ZSNy9",
            checkmark: "ProgramCard_checkmark__rMyBu",
            containCheck: "ProgramCard_containCheck__fygfa",
            cardApplyButton: "ProgramCard_cardApplyButton__dpFOM",
            disabled: "ProgramCard_disabled__kHaSG",
            gap0: "ProgramCard_gap0__kk2ma",
            durationAndSomethingNotRight: "ProgramCard_durationAndSomethingNotRight__Xcsui"
        }
    }
}, e => {
    e.O(0, [9918, 8827, 5663, 7189, 3869, 6, 876, 697, 4587, 1348, 3581, 9209, 5832, 9230, 636, 6593, 8792], () => e(e.s = 43473)),
    _N_E = e.O()
}
]);