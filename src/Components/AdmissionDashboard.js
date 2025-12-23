import { useEffect, useState } from "react"
import getAdmissionAnalytics from "../api/analytics"
import { Button, Card, CardContent, Grid, TextField, Typography } from "@mui/material";
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const AdmissionDashboard = () => {

  const [analyticsData, setAnalyticsData] = useState(null);
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [isLoading, setLoading] = useState(false)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = () => {
    setLoading(true)
    getAdmissionAnalytics()
      .then((data) => {
        console.log("data", data)
        setAnalyticsData(data)
        setLoading(false)
      })
  }

  const colorHelperFunction = (count) => {
    if (count > 1000) {
      return "red";
    } else if (count > 500) {
      return "orange";
    }
    return "black";
  };

  const resetButton = () => {
    fetchAnalytics()
    setFromDate("")
    setToDate("")
  }

  const filteredTrends = analyticsData?.trends?.filter((item) => {
    const currentDate = new Date(item.date);
    const from = fromDate ? new Date(fromDate) : null;
    const to = toDate ? new Date(toDate) : null;

    if (from && currentDate < from) return false;
    if (to && currentDate > to) return false;

    return true;
  });

  if (!analyticsData) {
    return <p>Loading...</p>;
  }

  if (!analyticsData?.totalApplicants || analyticsData?.totalApplicants === 0) {
    return (
      <Typography variant="h6" align="center" style={{ marginTop: 40 }}>
        No admission data available
      </Typography>
    );
  }

  console.log("filteredTrends", filteredTrends)
  return (
    <div style={{ padding: 16 }}>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2">Total Applicants</Typography>
              <Typography
                variant="h4"
                style={{ color: colorHelperFunction(analyticsData.totalApplicants) }}
              >
                {analyticsData.totalApplicants}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2">Verified Applicants</Typography>
              <Typography
                variant="h4"
                style={{ color: colorHelperFunction(analyticsData.verifiedApplicants) }}
              >
                {analyticsData.verifiedApplicants}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2">Rejected Applicants</Typography>
              <Typography
                variant="h4"
                style={{ color: colorHelperFunction(analyticsData.rejectedApplicants) }}
              >
                {analyticsData.rejectedApplicants}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3} style={{ textAlign: "right" }}>
          <Button disabled={isLoading} onClick={() => resetButton()}> {isLoading ? "Refreshing Data" : "Refresh"}</Button>
        </Grid>

      </Grid>


      <Grid container spacing={2} style={{ marginTop: 24 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="body2" gutterBottom> Applications per Program</Typography>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData.programWise}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1976d2" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <TextField type="date" value={fromDate} onChange={(e) => setFromDate(e?.target?.value)} />
              <TextField type="date" value={toDate} onChange={(e) => setToDate(e?.target?.value)} />
              {
                filteredTrends.length === 0 ? (
                  <Typography variant="body2">
                    No data available for selected range
                  </Typography>
                ) : (
                  <div style={{ width: "100%", height: 300 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={filteredTrends}>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          dataKey="value"
                          stroke="#1976d2"
                          strokeWidth={4}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )
              }

            </CardContent>
          </Card>
        </Grid>
      </Grid>


    </div>
  );



}

export default AdmissionDashboard
