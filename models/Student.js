module.exports = (sequelize,DataTypes) => {
    const Student = sequelize.define("Student", {
      student_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      fullname: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      }
},      {
      tableName: 'students',
      timestamps: false
});

student.associate = (models) => {
  Student.hasMany(models.Enrollment, {
     foreignKey: 'student_id',
     as: 'enrollments'
  });
};

 return Student;
};

    