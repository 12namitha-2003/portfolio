
import React, { useEffect, useState } from "react";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Chip,
  makeStyles,
} from "@material-ui/core";

import PeopleIcon from "@material-ui/icons/People";
import VisibilityIcon from "@material-ui/icons/Visibility";
import TodayIcon from "@material-ui/icons/Today";
import TrendingUpIcon from "@material-ui/icons/TrendingUp";
import RefreshIcon from "@material-ui/icons/Refresh";
import CloseIcon from "@material-ui/icons/Close";

import { adminRequest } from "../../services/adminApi";

const useStyles = makeStyles((theme) => ({
  page: {
    padding: theme.spacing(3),
    background: "#F7F6EF",
    minHeight: "100vh",
  },
  heading: {
    color: "#354438",
    fontWeight: 700,
  },
  subtitle: {
    color: "#687466",
    marginBottom: theme.spacing(3),
  },
  statCard: {
    borderRadius: 14,
    border: "1px solid #DCE2D4",
    boxShadow: "0 3px 12px rgba(53,68,56,0.06)",
    height: "100%",
  },
  statIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    background: "#E5ECD9",
    color: "#647457",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    color: "#354438",
    fontWeight: 700,
    marginTop: theme.spacing(2),
  },
  sectionCard: {
    borderRadius: 14,
    border: "1px solid #DCE2D4",
    boxShadow: "0 3px 12px rgba(53,68,56,0.06)",
    marginTop: theme.spacing(3),
  },
  sectionHeading: {
    color: "#354438",
    fontWeight: 700,
    marginBottom: theme.spacing(2),
  },
  chartRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: theme.spacing(2),
    gap: theme.spacing(2),
  },
  chartLabel: {
    width: 100,
    color: "#354438",
    fontSize: 13,
    overflowWrap: "anywhere",
  },
  barBackground: {
    flex: 1,
    height: 13,
    background: "#E9EDE4",
    borderRadius: 10,
    overflow: "hidden",
  },
  bar: {
    height: "100%",
    background: "#78866B",
    borderRadius: 10,
  },
  chartValue: {
    width: 35,
    textAlign: "right",
    color: "#354438",
  },
  empty: {
    padding: theme.spacing(3),
    textAlign: "center",
    color: "#687466",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  loading: {
    display: "flex",
    justifyContent: "center",
    padding: theme.spacing(6),
  },
  refreshButton: {
    color: "#526C50",
    borderColor: "#78866B",
    textTransform: "none",
  },
}));

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString();
}

export default function AnalyticsPage() {
  const classes = useStyles();

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);
  const [visitorHistory, setVisitorHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminRequest(
        "/api/analytics/dashboard/"
      );

      setAnalytics(data);
    } catch (err) {
      console.error("Analytics loading error:", err);
      setError(err.message || "Unable to load analytics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const openVisitorHistory = async (visitorId) => {
    try {
      setHistoryOpen(true);
      setSelectedVisitor(visitorId);
      setHistoryLoading(true);
      setVisitorHistory([]);

      const data = await adminRequest(
        `/api/analytics/history/?visitor_id=${encodeURIComponent(visitorId)}`
      );

      setVisitorHistory(data.visits || []);
    } catch (err) {
      console.error("Visitor history error:", err);
      setError(err.message || "Unable to load visitor history.");
    } finally {
      setHistoryLoading(false);
    }
  };

  if (loading && !analytics) {
    return (
      <Box className={classes.loading}>
        <CircularProgress style={{ color: "#78866B" }} />
      </Box>
    );
  }

  if (!analytics) {
    return (
      <Box className={classes.page}>
        <Typography variant="h5" className={classes.heading}>
          Visitor Analytics
        </Typography>

        <Typography color="error">
          {error || "Analytics data is unavailable."}
        </Typography>

        <Button onClick={loadAnalytics}>
          Try Again
        </Button>
      </Box>
    );
  }

  const stats = [
    {
      title: "Total Page Views",
      value: analytics.total_visits ?? 0,
      icon: <VisibilityIcon />,
    },
    {
      title: "Unique Visitors",
      value: analytics.unique_visitors ?? 0,
      icon: <PeopleIcon />,
    },
    {
      title: "Today's Visits",
      value: analytics.today_visits ?? 0,
      icon: <TodayIcon />,
    },
    {
      title: "Popular Pages",
      value: (analytics.page_counts || []).length,
      icon: <TrendingUpIcon />,
    },
  ];

  const pageCounts = analytics.page_counts || [];
  const recentVisits = analytics.recent_visits || [];
  const dailyData = analytics.daily_data || [];

  const maxPageCount = Math.max(
    1,
    ...pageCounts.map((item) => item.count)
  );

  const maxDailyCount = Math.max(
    1,
    ...dailyData.map((item) => item.visits)
  );

  return (
    <Box className={classes.page}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        mb={3}
      >
        <Box>
          <Typography variant="h4" className={classes.heading}>
            Visitor Analytics
          </Typography>

          <Typography className={classes.subtitle}>
            Understand who visits your portfolio and which pages they view.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          className={classes.refreshButton}
          startIcon={<RefreshIcon />}
          onClick={loadAnalytics}
          disabled={loading}
        >
          Refresh
        </Button>
      </Box>

      {error && (
        <Typography color="error" gutterBottom>
          {error}
        </Typography>
      )}

      {/* Statistics */}
      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} lg={3} key={stat.title}>
            <Card className={classes.statCard}>
              <CardContent>
                <Box display="flex" justifyContent="space-between">
                  <Typography color="textSecondary">
                    {stat.title}
                  </Typography>

                  <Box className={classes.statIcon}>
                    {stat.icon}
                  </Box>
                </Box>

                <Typography
                  variant="h4"
                  className={classes.statValue}
                >
                  {stat.value.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Daily visitor chart */}
      <Card className={classes.sectionCard}>
        <CardContent>
          <Typography variant="h6" className={classes.sectionHeading}>
            Last 7 Days
          </Typography>

          {dailyData.length === 0 ? (
            <Typography className={classes.empty}>
              No daily visitor data available.
            </Typography>
          ) : (
            dailyData.map((day) => (
              <Box key={day.date} className={classes.chartRow}>
                <Typography className={classes.chartLabel}>
                  {new Date(
                    `${day.date}T00:00:00`
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </Typography>

                <Box className={classes.barBackground}>
                  <Box
                    className={classes.bar}
                    style={{
                      width: `${(day.visits / maxDailyCount) * 100}%`,
                      minWidth: day.visits ? 4 : 0,
                    }}
                  />
                </Box>

                <Typography className={classes.chartValue}>
                  {day.visits}
                </Typography>
              </Box>
            ))
          )}

          <Typography variant="caption" color="textSecondary">
            Number of page visits per day.
          </Typography>
        </CardContent>
      </Card>

      {/* Popular pages */}
      <Card className={classes.sectionCard}>
        <CardContent>
          <Typography variant="h6" className={classes.sectionHeading}>
            Most Visited Pages
          </Typography>

          {pageCounts.length === 0 ? (
            <Typography className={classes.empty}>
              No page visits recorded yet.
            </Typography>
          ) : (
            pageCounts.map((page) => (
              <Box key={page.page} className={classes.chartRow}>
                <Typography className={classes.chartLabel}>
                  {page.page}
                </Typography>

                <Box className={classes.barBackground}>
                  <Box
                    className={classes.bar}
                    style={{
                      width: `${(page.count / maxPageCount) * 100}%`,
                      minWidth: 4,
                    }}
                  />
                </Box>

                <Typography className={classes.chartValue}>
                  {page.count}
                </Typography>
              </Box>
            ))
          )}
        </CardContent>
      </Card>

      {/* Recent visits */}
      <Card className={classes.sectionCard}>
        <CardContent>
          <Typography variant="h6" className={classes.sectionHeading}>
            Recent Visitor Activity
          </Typography>

          <Box className={classes.tableWrapper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Visitor ID</TableCell>
                  <TableCell>Page</TableCell>
                  <TableCell>Device</TableCell>
                  <TableCell>Browser</TableCell>
                  <TableCell>Visit Time</TableCell>
                  <TableCell>History</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {recentVisits.map((visit) => (
                  <TableRow key={visit.id}>
                    <TableCell>
                      {String(visit.visitor_id).slice(0, 8)}...
                    </TableCell>

                    <TableCell>{visit.page}</TableCell>

                    <TableCell>{visit.device_type || "Unknown"}</TableCell>

                    <TableCell>{visit.browser || "Unknown"}</TableCell>

                    <TableCell>{formatDate(visit.visited_at)}</TableCell>

                    <TableCell>
                      <Button
                        size="small"
                        color="primary"
                        onClick={() =>
                          openVisitorHistory(visit.visitor_id)
                        }
                      >
                        View History
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {recentVisits.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className={classes.empty}>
                      No visitor activity recorded yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </CardContent>
      </Card>

      {/* Visitor history dialog */}
      <Dialog
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          Visitor History

          <IconButton
            onClick={() => setHistoryOpen(false)}
            style={{ float: "right" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Typography variant="body2" color="textSecondary">
            Visitor ID: {selectedVisitor}
          </Typography>

          {historyLoading ? (
            <Box className={classes.loading}>
              <CircularProgress />
            </Box>
          ) : visitorHistory.length === 0 ? (
            <Typography className={classes.empty}>
              No history found.
            </Typography>
          ) : (
            <Box className={classes.tableWrapper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Page</TableCell>
                    <TableCell>Device</TableCell>
                    <TableCell>Browser</TableCell>
                    <TableCell>Referrer</TableCell>
                    <TableCell>Time</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {visitorHistory.map((visit) => (
                    <TableRow key={visit.id}>
                      <TableCell>{visit.page}</TableCell>
                      <TableCell>{visit.device_type}</TableCell>
                      <TableCell>{visit.browser}</TableCell>
                      <TableCell>{visit.referrer || "Direct"}</TableCell>
                      <TableCell>{formatDate(visit.visited_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
