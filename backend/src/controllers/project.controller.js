const projectService = require('../services/project.service');

const createProject = async (req, res, next) => {

    try {

        const result = await projectService.createProject(
            req.body,
            req.user._id
        );

        return res.status(201).json({
            success: true,
            message: 'Project created successfully',
            data: result
        });

    } catch (error) {

        next(error);

    }
};

const getMyProjects = async (req, res, next) => {

    try {

        const projects = await projectService.getMyProjects(
            req.user._id
        );

        return res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {

        next(error);

    }
};

const getProject = async (req, res, next) => {

    try {

        const project = await projectService.getProjectById(
            req.params.projectId
        );

        return res.status(200).json({
            success: true,
            data: {
                project,
                role: req.membership.role
            }
        });

    } catch (error) {

        next(error);

    }
};

module.exports = { createProject, getMyProjects, getProject };