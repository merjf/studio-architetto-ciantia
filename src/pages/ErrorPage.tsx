import React from "react";
import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { Container, Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import variables from '../assets/style/variable.module.scss';
import classnames from "classnames";

const useStyles = makeStyles({
    block: {
        margin: "auto"
    },
    pageContent: {
        marginTop: 50
    },
    phaseTitle: {
        textAlign: "left",
        fontWeight: "600",
        fontSize: "2.4rem",
    }
});

const ErrorPage = () => {
    const error = useRouteError();
    const notFound = isRouteErrorResponse(error) && error.status === 404;
    if (!notFound) console.error(error);
    const classes = useStyles();
    
    return (
        <Container className={"main"} maxWidth={"xl"}>
            <Container className={"block"} maxWidth={"xl"}>
                <Box maxWidth={"md"} className={classes.block}>
                    <h1 className={"title"}>Oops!</h1>
                    <p className={"subheader"}>{notFound ? "404, pagina non trovata" : "Si è verificato un errore"}</p>
                </Box>
            </Container>
            <Container className={classes.pageContent}>
                <Box maxWidth={"sm"} className={classes.block}>
                    <h1 className={classnames(classes.phaseTitle, "title")}>
                        {notFound ? "La pagina richiesta non esiste." : "Ci scusiamo, si è verificato un errore imprevisto."}
                    </h1>
                    <p>
                        <Link to="/">Torna alla home</Link>
                    </p>
                </Box>
            </Container>
        </Container>
    );
}

export default ErrorPage;