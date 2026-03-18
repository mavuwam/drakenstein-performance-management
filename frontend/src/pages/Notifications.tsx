import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  IconButton,
  Tabs,
  Tab,
  Button,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  CheckCircle,
  Warning,
  Info,
  Delete,
  DoneAll,
} from '@mui/icons-material';

export const Notifications: React.FC = () => {
  const [tab, setTab] = React.useState(0);

  const notifications = [
    {
      title: 'Q3 Performance Report Due',
      message: 'Your quarterly performance report is due in 3 days',
      time: '2 hours ago',
      type: 'warning',
      read: false,
    },
    {
      title: 'SDBIP Approved',
      message: 'Finance SDBIP 2026/2027 has been approved',
      time: '5 hours ago',
      type: 'success',
      read: false,
    },
    {
      title: 'New Compliance Requirement',
      message: 'POPIA assessment deadline updated to Nov 15',
      time: '1 day ago',
      type: 'info',
      read: true,
    },
    {
      title: 'Performance Evaluation Complete',
      message: 'Sarah Johnson\'s evaluation has been finalized',
      time: '2 days ago',
      type: 'success',
      read: true,
    },
    {
      title: 'KPI Target Missed',
      message: 'Community Services missed target for waste collection',
      time: '3 days ago',
      type: 'warning',
      read: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle />;
      case 'warning':
        return <Warning />;
      default:
        return <Info />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'success.light';
      case 'warning':
        return 'warning.light';
      default:
        return 'info.light';
    }
  };

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={600} gutterBottom>
            Notifications
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Stay updated with system activities
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" startIcon={<DoneAll />}>
            Mark All Read
          </Button>
          <Button variant="outlined" color="error" startIcon={<Delete />}>
            Clear All
          </Button>
        </Box>
      </Box>

      <Card>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label={`All (${notifications.length})`} />
          <Tab label={`Unread (${notifications.filter(n => !n.read).length})`} />
          <Tab label="Performance" />
          <Tab label="Compliance" />
        </Tabs>
        <CardContent>
          <List>
            {notifications
              .filter(n => tab === 0 || (tab === 1 && !n.read))
              .map((notification, index) => (
                <ListItem
                  key={index}
                  sx={{
                    borderRadius: 2,
                    mb: 1,
                    bgcolor: notification.read ? 'transparent' : 'action.hover',
                    border: 1,
                    borderColor: 'divider',
                  }}
                  secondaryAction={
                    <IconButton edge="end" size="small">
                      <Delete fontSize="small" />
                    </IconButton>
                  }
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: getColor(notification.type) }}>
                      {getIcon(notification.type)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body1" fontWeight={notification.read ? 400 : 600}>
                          {notification.title}
                        </Typography>
                        {!notification.read && (
                          <Chip label="New" size="small" color="primary" sx={{ height: 20 }} />
                        )}
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="body2" color="text.secondary">
                          {notification.message}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {notification.time}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};
