import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";
import { makeStyles } from '@mui/styles';
import variables from '../assets/style/variable.module.scss';
import { Box } from "@mui/material";
import { theme } from "../utils/Utils";
import ScrollToTop from "../utils/ScrollToTop";
import classnames from "classnames";
import { useWindowSize } from "../utils/useWindowSize";

const useStyles = makeStyles({
    main: (theme:any) =>({
        maxWidth: "unset !important",
        position: "relative",
        zIndex: 2,
        backgroundColor: variables.white,
        marginBottom: 400,
        [theme?.breakpoints.down('md')]: {
            marginBottom: 570,
        },
        [theme?.breakpoints.only('xs')]: {
            marginBottom: 600,
        },
    }),
    mainLandscape: {
        [theme?.breakpoints.down('md')]: {
            marginBottom: "310px !important",
        },
    }
})

const Layout = () => {
    const classes = useStyles(theme);
    const { width, portrait } = useWindowSize();

    const isMobileLandscapeOrientation = () => {
        return width <= theme.breakpoints.values.sm && !portrait;
    };

    return (
        <>
            <ScrollToTop>
                <Header />
                <Box className={classnames(isMobileLandscapeOrientation() ? classes.mainLandscape : "", classes.main)}>
                    <Outlet />
                </Box>
                <Footer />
            </ScrollToTop>
        </>
    )
}

export default Layout;
