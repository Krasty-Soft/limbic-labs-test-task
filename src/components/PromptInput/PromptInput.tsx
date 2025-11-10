import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Box,
  Chip,
  FormControl,
  FormHelperText,
  TextField,
  Typography,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { LoadingButton } from "@mui/lab";
import { PromptInputStyles as styles } from "./PromptInputStyles";
import type { GenerateResponse } from "../../hooks/useGenerateResponse";

const promptTips = [
  "Personalized intro",
  "Pain point",
  "Desired outcome",
  "Call-to-action",
];

type PromptFormValues = {
  prompt: string;
};

type PromptInputProps = {
  generate: (prompt: string) => Promise<GenerateResponse | null>;
  loading: boolean;
};

const PromptInput: React.FC<PromptInputProps> = ({ generate, loading }) => {
  const { control, handleSubmit, reset } = useForm<PromptFormValues>({
    defaultValues: { prompt: "" },
    mode: "onChange",
  });

  const onSubmit = async (data: PromptFormValues) => {
    const response = await generate(data.prompt);
    console.log(response);
    reset({ prompt: "" });
  };

  return (
    <FormControl
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={styles.form}
    >
      <Box sx={styles.stack}>
        <Controller
          control={control}
          name="prompt"
          rules={{
            required: "Prompt cannot be empty",
            minLength: {
              value: 10,
              message: "Add a bit more detail to make it actionable",
            },
          }}
          render={({ field, fieldState: { error } }) => (
            <>
              <TextField
                {...field}
                sx={styles.textField}
                multiline
                minRows={5}
                maxRows={12}
                error={!!error}
                helperText={error?.message}
                placeholder="Draft a prospect intro that references their latest milestone and suggests a next step."
              />
              <Box sx={styles.helperRow}>
                {promptTips.map((tip) => (
                  <Chip key={tip} label={tip} size="small" sx={styles.chip} />
                ))}
              </Box>
            </>
          )}
        />

        <Box sx={styles.metaRow}>
          <Box>
            <Typography sx={styles.hint}>
              Example: “Congratulate Sarah on the Series B, highlight how our
              revops platform accelerates hiring ramp, and ask for a 15-minute
              intro.”
            </Typography>
          </Box>
        </Box>

        <Box sx={styles.actions}>
          <FormHelperText sx={styles.hint}>
            Capture a single outcome per prompt for the cleanest insights.
          </FormHelperText>
          <LoadingButton
            type="submit"
            variant="contained"
            startIcon={<AutoAwesomeIcon fontSize="small" />}
            loading={loading}
            sx={styles.button}
            loadingPosition="start"
          >
            Generate
          </LoadingButton>
        </Box>
      </Box>
    </FormControl>
  );
};

export default PromptInput;
