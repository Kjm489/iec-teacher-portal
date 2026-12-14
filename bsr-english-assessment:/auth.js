
"use strict";

// =====================================================
// IEC — BSR ENGLISH ASSESSMENT ACCESS CONTROL
// Version 1.0
// International Educators Centre
// Dr. Kevin J. Moore
// =====================================================

const IECAuth = (() => {

    const CONFIG = {

        // Change the examination password here.

        password: "BSR-ESP-2026!",

        // Separate session key for the BSR assessment.

        sessionKey: "iec_bsr_assessment_session_v1",

        // Eight-hour access session.

        sessionDuration: 8 * 60 * 60 * 1000,

        loginPage: "login.html",

        assessmentPage: "index.html"
    };

    // =================================================
    // CHECK AUTHENTICATION
    // =================================================

    function isAuthenticated() {

        try {

            const raw = sessionStorage.getItem(
                CONFIG.sessionKey
            );

            if (!raw) {
                return false;
            }

            const session = JSON.parse(raw);

            if (
                session.authorised !== true ||
                !Number.isFinite(session.expires) ||
                Date.now() >= session.expires
            ) {

                sessionStorage.removeItem(
                    CONFIG.sessionKey
                );

                return false;
            }

            return true;

        } catch (error) {

            return false;
        }
    }

    // =================================================
    // LOGIN
    // =================================================

    function login(password) {

        if (password !== CONFIG.password) {

            return false;
        }

        const session = {

            authorised: true,

            created: Date.now(),

            expires:
                Date.now() +
                CONFIG.sessionDuration
        };

        try {

            sessionStorage.setItem(

                CONFIG.sessionKey,

                JSON.stringify(session)
            );

            return true;

        } catch (error) {

            return false;
        }
    }

    // =================================================
    // PROTECT EXAMINATION PAGE
    // =================================================

    function requireAuth() {

        if (!isAuthenticated()) {

            window.location.replace(
                CONFIG.loginPage
            );

            return false;
        }

        return true;
    }

    // =================================================
    // LOGOUT
    // =================================================

    function logout() {

        const confirmed = window.confirm(

            "End the assessment session? " +
            "Any unsaved examination progress will be lost."
        );

        if (!confirmed) {

            return;
        }

        sessionStorage.removeItem(
            CONFIG.sessionKey
        );

        window.location.replace(
            CONFIG.loginPage
        );
    }

    // =================================================
    // PUBLIC METHODS
    // =================================================

    return Object.freeze({

        login,

        logout,

        isAuthenticated,

        requireAuth
    });

})();
