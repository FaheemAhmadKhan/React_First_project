import React from 'react'
import Button from './Button'
const ProfileCard = ({ name, profession, borderColor, backgroundColor }) => {
    return (
        <div className={`border-2 ${borderColor} rounded-lg p-6 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-sm mx-auto`}>
            <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                        {name ? name.charAt(0).toUpperCase() : '?'}
                    </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
                <p className="text-gray-600 font-medium">{profession}</p>
            </div>
            <Button backgroundColor={backgroundColor} />
        </div>
    )
}

export default ProfileCard
