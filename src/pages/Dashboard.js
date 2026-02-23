/**
 * Admin Dashboard
 * CRUD operations for all profile sections
 */

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import './Dashboard.css';
import { mockAPI } from '../service/MockData';

export const Dashboard = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('personal')

  useEffect(() => {
    loadProfile();
  }, [])

  const loadProfile = () => {
    setProfile(mockAPI.getProfile());
  }

  const { personalInfo } = profile ?? {};

  const handleLogout = () => {
    mockAPI.logout();
    navigate('/login')
  }

  return (
    
    <h1>dashboard</h1>
  );
};
