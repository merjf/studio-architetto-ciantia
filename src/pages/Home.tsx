import React, { useState } from 'react';
import { Box, Container } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { theme } from '../utils/Utils';
import variables from '../assets/style/variable.module.scss';
import Carousel from 'react-material-ui-carousel';
import { KeyboardArrowLeft as KeyboardArrowLeftIcon } from '@mui/icons-material';
import { KeyboardArrowRight as KeyboardArrowRightIcon } from '@mui/icons-material';
import classNames from 'classnames';
import { homeImage } from '../utils/images';
import { useWindowSize } from '../utils/useWindowSize';

const SLIDES = 9;

const useStyles = makeStyles({
    block: {
    },
    carouselContainer: {

    },
    carouselImage: (theme:any) => ({
        display: "flex",
        justifyContent: "center",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundColor: variables.black,
        [theme?.breakpoints.up('xl')]: {
            height: "100vh",
            width: "100%",
        },
        [theme?.breakpoints.up('sm')]: {
            height: "100vh",
            width: "100%",
        },
        [theme?.breakpoints.down('sm')]: {
            height: "100vh",
        },
    }),
    imageOverlay: {
        backgroundColor: variables.black,
        opacity: 0.2,
        width: "100%"
    },
    arrowButton: {
       "&.MuiButtonBase-root:hover":{
            opacity: 1 + "!important",
       }
    },
    arrowIcons: {
        fontSize: "4.275rem !important",
        color: variables.white + " !important",
        "&:hover": {
            color: variables.darkyellow + " !important",
        },
        [theme?.breakpoints.only('xs')]: {
            fontSize: "3.5rem !important"
        },
    },
    logoContainer: (theme:any) =>({
        position: "absolute",
        zIndex: 2,
        right: 0,
        transitionProperty: "bottom, top, right",
        transitionTimingFunction: "linear",
        transitionDuration: "2s, 2s, 2s",
    }),
    logo: (theme:any) =>({
        height: "auto",
        [theme?.breakpoints.up('xl')]: {
            height: 230,
            width: "80%",
        },
        [theme?.breakpoints.up('md')]: {
            height: 190,
            width: "80%",
        },
        [theme?.breakpoints.down('md')]: {
            height: 160,
            width: 100,
        },
        "& > path":{
            transitionProperty: "fill",
            transitionTimingFunction: "ease-in-out",
            transitionDuration: "0.5s",
        }
    }),
});

interface LogoPosition{
    top: number | string;
    bottom: number | string;
}

const Home = () => {
    const classes = useStyles(theme);

    const { width: currentWidth } = useWindowSize();
    // Mobile uses the second (portrait) set of images. Decided once on
    // first render so desktop images are never downloaded on phones.
    const [startingIndex] = useState(() => window.innerWidth <= theme.breakpoints.values.sm ? 9 : 0);
    // Only slides that have been reached (plus the next one) get their
    // background image, instead of downloading all 9 photos up front.
    const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0, 1]));

    const handleSlideChange = (now?: number) => {
        if (now === undefined) return;
        setLoadedSlides(prev => {
            const next = (now + 1) % SLIDES;
            if (prev.has(now) && prev.has(next)) return prev;
            return new Set(prev).add(now).add(next);
        });
    };

    const getIconStyleForMobile = () => {
        if(isMobile()){
            return {
                top: 'unset',
                bottom: 10
            }
        }
    }

    const isMobile = () => {
        return currentWidth <= theme.breakpoints.values.sm;
    }


    return (
        <Container className={classNames("container-home", classes.block)}>
            <Carousel
                className={classes.carouselContainer}
                navButtonsAlwaysVisible={!isMobile()}
                autoPlay={true}
                onChange={handleSlideChange}
                indicators={false}
                fullHeightHover={false}
                navButtonsProps={{
                    className: classes.arrowButton,
                    style: {
                        backgroundColor: "transparent",
                        borderRadius: 2,
                        margin: 0
                    }
                }} 
                navButtonsWrapperProps={{
                    style: getIconStyleForMobile(),
                }}
                sx={{height: "100vh"}}
                NextIcon={<KeyboardArrowRightIcon className={classes.arrowIcons}/>}
                PrevIcon={<KeyboardArrowLeftIcon className={classes.arrowIcons}/>} >
                {Array.from({length: SLIDES}, (_, i) => i).map((slide) => (
                    <Box key={slide} className={classes.carouselImage} role="img" aria-label="Progetto dello Studio Architetto Ciantia"
                        sx={{ backgroundImage: loadedSlides.has(slide) ? `url(${homeImage(slide + 1 + startingIndex)})` : "none"}}>
                            <Box className={classes.imageOverlay}/>
                    </Box>
                ))}
            </Carousel>
        </Container>
    )
}

export default Home;