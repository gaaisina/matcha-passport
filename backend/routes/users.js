const express = require('express');
const router = express.Router();
const authService = require('../services/authentication');
const userModel = require('../models/userModel')