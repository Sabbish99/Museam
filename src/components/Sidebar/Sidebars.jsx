import React from 'react';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router';

const Sidebars = () => {
    return (
        <div >
            <Sidebar>
                <Menu
                    menuItemStyles={{
                        button: {
                            // the active class will be added automatically by react router
                            // so we can use it to style the active menu item
                            [`&.active`]: {
                                backgroundColor: '#13395e',
                                color: '#b6c8d9',
                            },
                        },
                    }}
                >
                    <MenuItem component={<Link to="/" />}> Home</MenuItem>
                    <MenuItem component={<Link to="/places" />}> Places</MenuItem>
                    <MenuItem component={<Link to="/logout" />}> Logout</MenuItem>
                </Menu>
            </Sidebar>;
        </div>
    );
};

export default Sidebars;