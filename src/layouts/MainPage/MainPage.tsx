import { Box, Typography } from "@mui/material";
import PromptInput from "../../components/PromptInput/PromptInput";
import DataTable from "../../components/DataTable/DataTable";
import React from "react";
import { MainPageStyles } from "./MainPageStyles";
import { useGenerateResponse } from "../../hooks/useGenerateResponse";

const MainPage: React.FC = () => {
  const { generate, loading, response } = useGenerateResponse();
  return (
    <Box sx={MainPageStyles.root}>
      <Box sx={MainPageStyles.content}>
        <Box sx={MainPageStyles.header}>
          <Typography variant="h1" sx={MainPageStyles.title}>
            Contextual Prospect Generator
          </Typography>
          <Typography sx={MainPageStyles.subtitle}>
            Craft hyper-relevant outreach prompts and review the prospects your
            team should prioritize next.
          </Typography>
        </Box>
        <PromptInput generate={generate} loading={loading} />
        <DataTable response={response} loading={loading} />
      </Box>
    </Box>
  );
};

export default MainPage;
