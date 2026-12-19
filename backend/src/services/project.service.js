const mongoose = require('mongoose');

const Project = require('../models/project');
const Membership = require('../models/membership');

const createProject = async (data, userId) => {

    const { name, description, startDate, deadline } = data;

    return await mongoose.connection.transaction(
        async (session) => {

            // 1. Create the project

            const project = new Project({
                name,
                description,
                startDate,
                deadline,
                ownerId: userId
            });

            await project.save({ session });

            // 2. Create the owner membership

            const membership = new Membership({
                projectId: project._id,
                userId: userId,
                role: 'owner'
            });

            await membership.save({ session });

            // 3. Return the result

            return {
                project,
                role: membership.role
            };
        }
    );
};

const getMyProjects = async (userId) => {

    // 1. Find memberships belonging to the user

    const memberships = await Membership.find({
        userId: userId
    })
    .populate('projectId')
    .sort({ createdAt: -1 });

    // 2. Extract project details and role

    const projects = memberships
        .filter(membership => membership.projectId !== null)
        .map(membership => ({
            project: membership.projectId,
            role: membership.role
        }));

    return projects;
};

const getProjectById = async (projectId) => {

    const project = await Project.findById(projectId);

    if (!project) {

        const error = new Error('Project not found');
        error.statusCode = 404;
        throw error;

    }

    return project;
};

module.exports = { createProject, getMyProjects, getProjectById };