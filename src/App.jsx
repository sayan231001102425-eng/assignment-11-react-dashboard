
import { useState } from "react";
import {
  Box, Drawer, AppBar, Toolbar, Typography, IconButton,
  List, ListItemButton, ListItemIcon, ListItemText,
  Card, CardContent, Grid, Avatar, Chip, Button,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Divider
} from "@mui/material";

import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  ShoppingBag as OrdersIcon,
  BarChart as AnalyticsIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  ShoppingCart as CartIcon,
  PersonAdd as PersonAddIcon,
} from "@mui/icons-material";

import {
  ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line
} from "recharts";

import "./App.css";

const drawerWidth = 245;

const revenueData = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5800 },
  { month: "Mar", revenue: 4900 },
  { month: "Apr", revenue: 7200 },
  { month: "May", revenue: 6500 },
  { month: "Jun", revenue: 8900 },
  { month: "Jul", revenue: 7600 },
  { month: "Aug", revenue: 9800 },
];

const userData = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 180 },
  { month: "Mar", users: 150 },
  { month: "Apr", users: 250 },
  { month: "May", users: 220 },
  { month: "Jun", users: 340 },
  { month: "Jul", users: 300 },
  { month: "Aug", users: 420 },
];

const orders = [
  { id: "#ORD-1001", name: "Olivia Martin", product: "Premium Plan", amount: "$249.00", status: "Completed" },
  { id: "#ORD-1002", name: "Jackson Lee", product: "Basic Plan", amount: "$99.00", status: "Pending" },
  { id: "#ORD-1003", name: "Isabella Chen", product: "Pro Plan", amount: "$399.00", status: "Completed" },
  { id: "#ORD-1004", name: "William Kim", product: "Basic Plan", amount: "$99.00", status: "Cancelled" },
  { id: "#ORD-1005", name: "Sophia Patel", product: "Premium Plan", amount: "$249.00", status: "Completed" },
];

const menuItems = [
  { label: "Dashboard", icon: <DashboardIcon /> },
  { label: "Customers", icon: <PeopleIcon /> },
  { label: "Orders", icon: <OrdersIcon /> },
  { label: "Analytics", icon: <AnalyticsIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const stats = [
    {
      title: "Total Revenue",
      value: "$48,294",
      change: "+12.8%",
      icon: <MoneyIcon />,
      color: "#7865f5",
    },
    {
      title: "Total Users",
      value: "2,845",
      change: "+8.2%",
      icon: <PeopleIcon />,
      color: "#16b8a6",
    },
    {
      title: "Total Orders",
      value: "1,284",
      change: "+15.4%",
      icon: <CartIcon />,
      color: "#f59e0b",
    },
    {
      title: "New Customers",
      value: "486",
      change: "+6.7%",
      icon: <PersonAddIcon />,
      color: "#ec4899",
    },
  ];

  const drawerContent = (
    <Box className="sidebar-content">
      <Box className="brand">
        <Box className="brand-logo">N</Box>
        <Typography variant="h6">NEXORA</Typography>
      </Box>

      <Typography className="menu-label">MAIN MENU</Typography>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            selected={activeMenu === item.label}
            onClick={() => {
              setActiveMenu(item.label);
              setMobileOpen(false);
            }}
            className="sidebar-item"
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      <Box className="sidebar-bottom">
        <Divider />
        <Box className="profile">
          <Avatar sx={{ bgcolor: "#7865f5" }}>SG</Avatar>
          <Box>
            <Typography className="profile-name">Sayan Guria</Typography>
            <Typography className="profile-role">Administrator</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box className="app-shell">
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth } }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      <Box className="main-content">
        <AppBar position="static" elevation={0} className="topbar">
          <Toolbar>
            <IconButton
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: "none" }, mr: 1 }}
            >
              <MenuIcon />
            </IconButton>

            <Box sx={{ flexGrow: 1 }}>
              <Typography className="topbar-title">
                {activeMenu}
              </Typography>
              <Typography className="breadcrumb">
                Home / {activeMenu}
              </Typography>
            </Box>

            <IconButton className="notification-btn">
              <NotificationsIcon />
            </IconButton>
            <Avatar sx={{ bgcolor: "#7865f5", ml: 2 }}>SG</Avatar>
          </Toolbar>
        </AppBar>

        <Box className="dashboard-body">
          <Box className="welcome-row">
            <Box>
              <Typography className="page-title">
                Welcome back, Sayan 👋
              </Typography>
              <Typography className="page-subtitle">
                Here's what's happening with your store today.
              </Typography>
            </Box>
            <Button className="report-btn" variant="contained">
              Download Report
            </Button>
          </Box>

          <Grid container spacing={2.5} className="stats-grid">
            {stats.map((stat) => (
              <Grid item xs={12} sm={6} xl={3} key={stat.title}>
                <Card className="stat-card">
                  <CardContent>
                    <Box className="stat-top">
                      <Typography className="stat-title">
                        {stat.title}
                      </Typography>
                      <Box
                        className="stat-icon"
                        sx={{ color: stat.color, bgcolor: `${stat.color}18` }}
                      >
                        {stat.icon}
                      </Box>
                    </Box>
                    <Typography className="stat-value">
                      {stat.value}
                    </Typography>
                    <Box className="stat-change">
                      <TrendingUpIcon />
                      <span>{stat.change}</span>
                      <Typography component="span" className="stat-caption">
                        vs last month
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={2.5} className="charts-grid">
            <Grid item xs={12} lg={7}>
              <Card className="chart-card">
                <CardContent>
                  <Box className="chart-heading">
                    <Box>
                      <Typography className="chart-title">
                        Revenue Overview
                      </Typography>
                      <Typography className="chart-subtitle">
                        Monthly revenue performance
                      </Typography>
                    </Box>
                    <Chip label="2026" variant="outlined" />
                  </Box>

                  <Box className="chart-area">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="revenue" fill="#7865f5" radius={[7, 7, 0, 0]} barSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} lg={5}>
              <Card className="chart-card">
                <CardContent>
                  <Box className="chart-heading">
                    <Box>
                      <Typography className="chart-title">
                        User Growth
                      </Typography>
                      <Typography className="chart-subtitle">
                        New users every month
                      </Typography>
                    </Box>
                    <Chip label="2026" variant="outlined" />
                  </Box>

                  <Box className="chart-area">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={userData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="users"
                          stroke="#16b8a6"
                          strokeWidth={3}
                          dot={{ r: 4, fill: "#16b8a6" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card className="orders-card">
            <CardContent>
              <Box className="orders-heading">
                <Box>
                  <Typography className="chart-title">
                    Recent Orders
                  </Typography>
                  <Typography className="chart-subtitle">
                    Latest transactions from your store
                  </Typography>
                </Box>
                <Button className="view-all-btn">View All</Button>
              </Box>

              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>ORDER ID</TableCell>
                      <TableCell>CUSTOMER</TableCell>
                      <TableCell>PRODUCT</TableCell>
                      <TableCell>AMOUNT</TableCell>
                      <TableCell>STATUS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{order.name}</TableCell>
                        <TableCell>{order.product}</TableCell>
                        <TableCell>{order.amount}</TableCell>
                        <TableCell>
                          <Chip
                            label={order.status}
                            size="small"
                            className={`status-chip ${order.status.toLowerCase()}`}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          <Typography className="footer-text">
            © 2026 Nexora Dashboard. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default App;
