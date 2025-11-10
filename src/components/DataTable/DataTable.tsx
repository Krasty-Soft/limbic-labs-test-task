import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
  InputAdornment,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { DataTableStyles as styles } from "./DataTableStyles";
import type { Entry, GenerateResponse } from "../../hooks/useGenerateResponse";

interface ProspectRecord {
  id: string;
  name: string;
  type: string;
  location: string;
  summary: string;
  relevance_score: string;
  source: string;
  brief_id: string;
}

type SortDirection = "asc" | "desc";

type ColumnKey = keyof Pick<
  ProspectRecord,
  | "name"
  | "type"
  | "location"
  | "summary"
  | "relevance_score"
  | "source"
  | "id"
  | "brief_id"
>;

type DataTableProps = {
  response: GenerateResponse | null;
  loading: boolean;
};

const columns: { id: ColumnKey; label: string; numeric?: boolean }[] = [
  { id: "name", label: "Name" },
  { id: "type", label: "Type" },
  { id: "location", label: "Location" },
  { id: "summary", label: "Summary" },
  { id: "relevance_score", label: "Relevance Score" },
  { id: "source", label: "Source" },
];

const DataTable: React.FC<DataTableProps> = ({ response, loading }) => {
  const [records, setRecords] = useState<ProspectRecord[]>([]);
  const [sortBy, setSortBy] = useState<ColumnKey>("name");
  const [direction, setDirection] = useState<SortDirection>("asc");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (Array.isArray(response)) {
      setRecords(
        response.map((item: Entry) => ({
          id: String(item.id ?? ""),
          name: item.name ?? "",
          type: item.type ?? "",
          location: item.location ?? "",
          summary: item.summary ?? "",
          relevance_score: String(item.relevance_score ?? ""),
          source: item.source ?? "",
          brief_id: String(item.brief_id ?? ""),
        }))
      );
    }
  }, [response]);

  const handleSort = (column: ColumnKey) => {
    if (sortBy === column) {
      setDirection(direction === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setDirection("asc");
    }
  };

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return records;
    return records.filter((record) =>
      [
        record.name,
        record.type,
        record.location,
        record.summary,
        record.relevance_score,
        record.source,
        record.id,
        record.brief_id,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [records, search]);

  const sorted = useMemo(() => {
    const sortedData = [...filtered];
    sortedData.sort((a, b) => {
      const aValue = String(a[sortBy]).toLowerCase();
      const bValue = String(b[sortBy]).toLowerCase();
      if (aValue < bValue) {
        return direction === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return direction === "asc" ? 1 : -1;
      }
      return 0;
    });
    return sortedData;
  }, [filtered, sortBy, direction]);

  const renderHeader = () => (
    <TableHead>
      <TableRow>
        {columns.map((column) => (
          <TableCell
            key={column.id}
            sortDirection={sortBy === column.id ? direction : false}
          >
            <TableSortLabel
              active={sortBy === column.id}
              direction={sortBy === column.id ? direction : "asc"}
              onClick={() => handleSort(column.id)}
              sx={styles.sortLabel}
            >
              {column.label}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );

  const renderSkeleton = () => (
    <TableBody>
      {Array.from({ length: 5 }).map((_, index) => (
        <TableRow key={`skeleton-${index}`}>
          {columns.map((col) => (
            <TableCell key={col.id} sx={styles.skeletonCell}>
              <Skeleton
                variant="rectangular"
                height={20}
                sx={{ borderRadius: 1 }}
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );

  const renderEmptyState = () => (
    <Box sx={styles.emptyState}>
      <Typography sx={styles.emptyTitle}>
        No matching prospects just yet
      </Typography>
      <Typography sx={styles.emptyDescription}>
        Adjust your filters or craft a new prompt to surface more context-rich
        accounts.
      </Typography>
    </Box>
  );

  return (
    <Paper sx={styles.container} elevation={0}>
      <Box sx={styles.toolbar}>
        <Box sx={styles.toolbarMeta}>
          <Typography sx={styles.resultCount}>
            {sorted.length} {sorted.length === 1 ? "prospect" : "prospects"}
          </Typography>
          <Typography sx={styles.resultHint}>
            Review prospects by name, type, location, and relevance score.
          </Typography>
        </Box>

        <Box sx={styles.controls}>
          <TextField
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search prospects"
            size="small"
            sx={styles.searchField}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon
                    fontSize="small"
                    sx={{ color: "#64748b" }}
                  />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Box>

      <TableContainer sx={styles.tableWrapper}>
        <Table stickyHeader sx={styles.table}>
          {renderHeader()}
          {loading ? (
            renderSkeleton()
          ) : sorted.length === 0 ? (
            <TableBody>
              <TableRow>
                <TableCell colSpan={columns.length}>
                  {renderEmptyState()}
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {sorted.map((record) => (
                <TableRow key={record.id} hover>
                  {columns.map((column) => (
                    <TableCell key={column.id}>
                      <Typography
                        sx={{
                          fontWeight: column.id === "name" ? 600 : 400,
                          wordBreak:
                            column.id === "summary" ? "break-word" : "normal",
                        }}
                      >
                        {record[column.id]}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default DataTable;
