const express = require('express');

const projectController = require('../controllers/project.controller');

const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const isProjectMember = require('../middlewares/membership.middleware');
const authorizeRoles = require('../middlewares/authorize.middleware');

const {
    createProjectSchema
} = require('../validators/project.validator');

const router = express.Router();

// Create a project

router.post(
    '/',
    authenticate,
    validate(createProjectSchema),
    projectController.createProject
);

// Retrieve all associated projects

router.get(
    '/',
    authenticate,
    projectController.getMyProjects
);

// Retrieve an individual project

router.get(
    '/:projectId',
    authenticate,
    isProjectMember,
    authorizeRoles('owner', 'admin', 'member'),
    projectController.getProject
);

module.exports = router;