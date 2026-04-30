import React from 'react';
import { Link } from 'react-router';

const Logout = () => {
    return (
        <div>
            <div class="min-h-[60vh] flex items-center justify-center bg-base-200 px-4">
                <div class="card w-full max-w-md bg-base-100 shadow-2xl">
                    <div class="card-body text-center">
                        <h1 class="text-4xl font-bold text-error mb-4">
                            LogOut
                        </h1>

                        <p class="text-base-content/70 mb-6">
                            Want to logout?
                        </p>

                        <div class="card-actions justify-center">
                            <Link to='/' href="login.html" class="btn btn-primary">
                                Cancel
                            </Link>

                            <a href="index.html" class="btn btn-outline">
                                Log out
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Logout;