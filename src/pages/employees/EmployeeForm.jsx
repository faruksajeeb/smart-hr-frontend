import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";
import PageTitle from "../../components/PageTitle";


/**
 * Full Employee Registration Form (Tailwind)
 * - 3-column layout for main info (responsive)
 * - Photo upload with preview + remove
 * - Permanent / Present address with "same as" checkbox
 * - Contact, Job, Weekly holiday, Yearly leaves
 * - Produces FormData on submit (photo included). Replace submit handler with your API.
 */

const DEFAULT_LEAVES = {
  adjust_late_with_leave: "",
  adjust_with_leave: "",
  annual_leave: "",
  casual_leave: "",
  compassionate_leave: "",
  compensated_leave: "",
  earned_leave: "",
  election_leave: "",
  holiday_leave: "",
  leave_encashment: "",
  maternity_leave: "",
  medical_sick_leave: "",
  paternity_leave: "",
  special_leave: "",
};

const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function EmployeeRegistrationForm() {
    const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [form, setForm] = useState({
    // migration fields + extras from screenshot
    employee_code: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    tin: "",
    national_id: "",
    date_of_birth: "",
    gender: "",
    company_id: "",
    branch_id: "",
    division_id: "",
    department_id: "",
    designation_id: "",
    hire_date: "",
    status: 1,
    address_permanent: "",
    city_permanent: "",
    district_permanent: "",
    address_present: "",
    city_present: "",
    district_present: "",
    same_as_permanent: false,
    emergency_contact: "",
    office_phone: "",
    home_phone: "",
    alt_email: "",
    father_name: "",
    mother_name: "",
    marital_status: "",
    religion: "",
    spouse_name: "",
    blood_group: "",
    age: "",
    position: "",
    grade: "",
    qualification: "",
    type_of_employee: "",
    overtime_count: "",
    joining_date: "",
    effective_date: "",
    attendance_required: "",
    work_start_time: "",
    work_end_time: "",
    late_count_time: "",
    early_count_time: "",
    logout_required: "",
    half_day_absent: "",
    weekly_holiday: [], // array of strings (days)
    leaves: { ...DEFAULT_LEAVES },
    sl_order: 0,
    balance: 0.0,
    photo: null, // File
    remove_photo: false,
    // existing_photo_url could be used when editing
  });

  const [photoPreview, setPhotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Replace these with real data from your API or props
  const GENDERS = ["male", "female", "other"];
  const MARITAL_OPTIONS = ["Single", "Married", "Divorced", "Widowed"];
  const RELIGIONS = ["Islam", "Hinduism", "Christianity", "Other"];
  const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const EMPLOYEE_TYPES = ["Permanent", "Contractual", "Temporary"];
  const ATTENDANCE_OPTIONS = ["Required", "Not Required"];
  const YES_NO = ["Required", "Not Required"];
  const COMPANIES = [{ id: 1, name: "Company A" }]; // placeholder
  const BRANCHES = [{ id: 1, name: "Dhaka" }];

  useEffect(() => {
    // Clean up object URLs on unmount/change
    return () => {
      if (photoPreview && photoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  // handle basic input fields
  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  // nested leaves setter
  const setLeaveField = (key, value) => {
    setForm((f) => ({ ...f, leaves: { ...f.leaves, [key]: value } }));
  };

  // weekly holiday toggle
  const toggleWeeklyDay = (day) => {
    setForm((f) => {
      const arr = new Set(f.weekly_holiday || []);
      if (arr.has(day)) arr.delete(day);
      else arr.add(day);
      return { ...f, weekly_holiday: Array.from(arr) };
    });
  };

  // handle photo selection
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      if (photoPreview && photoPreview.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(photoPreview);
        } catch (err) {}
      }
      const blob = URL.createObjectURL(file);
      setPhotoPreview(blob);
      setForm((f) => ({ ...f, photo: file, remove_photo: false }));
    }
  };

  const removePhoto = () => {
    if (photoPreview && photoPreview.startsWith("blob:")) {
      try {
        URL.revokeObjectURL(photoPreview);
      } catch (err) {}
    }
    setPhotoPreview(null);
    setForm((f) => ({ ...f, photo: null, remove_photo: true }));
  };

  // copy permanent -> present
  const copyPermanentToPresent = (checked) => {
    if (checked) {
      setForm((f) => ({
        ...f,
        same_as_permanent: true,
        address_present: f.address_permanent,
        city_present: f.city_permanent,
        district_present: f.district_permanent,
      }));
    } else {
      setForm((f) => ({ ...f, same_as_permanent: false }));
    }
  };

  // main submit - build FormData including photo and nested leaves / weekly_holiday
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      const fd = new FormData();

      // append simple keys
      const simpleKeys = [
        "employee_code",
        "first_name",
        "last_name",
        "email",
        "phone",
        "tin",
        "national_id",
        "date_of_birth",
        "gender",
        "company_id",
        "branch_id",
        "division_id",
        "department_id",
        "designation_id",
        "hire_date",
        "status",
        "address_permanent",
        "city_permanent",
        "district_permanent",
        "address_present",
        "city_present",
        "district_present",
        "emergency_contact",
        "office_phone",
        "home_phone",
        "alt_email",
        "father_name",
        "mother_name",
        "marital_status",
        "religion",
        "spouse_name",
        "blood_group",
        "age",
        "position",
        "grade",
        "qualification",
        "type_of_employee",
        "overtime_count",
        "joining_date",
        "effective_date",
        "attendance_required",
        "work_start_time",
        "work_end_time",
        "late_count_time",
        "early_count_time",
        "logout_required",
        "half_day_absent",
        "sl_order",
        "balance",
      ];

      simpleKeys.forEach((k) => {
        fd.append(k, form[k] ?? "");
      });

      // weekly holiday as JSON array
      fd.append("weekly_holiday", JSON.stringify(form.weekly_holiday || []));

      // leaves as JSON
      fd.append("leaves", JSON.stringify(form.leaves || DEFAULT_LEAVES));

      // photo handling
      if (form.photo instanceof File) {
        fd.append("photo", form.photo);
      } else if (form.remove_photo) {
        fd.append("remove_photo", "1");
      }

      // Example: send to API (replace URL and method)
      // await fetch("/api/employees", { method: "POST", body: fd });

      // For demo, just log keys and values
      console.log("Submitting form data:");
      for (const pair of fd.entries()) {
        console.log(pair[0], pair[1]);
      }

      alert("Form data prepared. Replace fetch with your API call.");
    } catch (err) {
      console.error(err);
      setErrors({ submit: "Submission failed" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout title="Employees">
      <PageTitle
        title={editing ? "Edit Employee" : "Add Employee"}
        subtitle={
          editing
            ? "Edit Employee for Module"
            : "Fill in the details below to create a new Employee"
        }
      />
      <div className="max-w-7xl mt-8 mb-12 rounded-md ">

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
        <fieldset className="border border-gray-300 rounded-lg p-2">
          <legend className="bg-amber-100 p-2 border rounded text-sm font-semibold mb-3">
            Personal Information
          </legend>

          {/* Employee Info - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Col 1 */}
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Company</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.company_id}
                  onChange={(e) => setField("company_id", e.target.value)}
                >
                  <option value="">Select Company</option>
                  {COMPANIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Employee ID *</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.employee_code}
                  onChange={(e) => setField("employee_code", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Employee Name *</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className="border rounded px-3 py-2 bg-white"
                    placeholder="First"
                    value={form.first_name}
                    onChange={(e) => setField("first_name", e.target.value)}
                  />
                  <input
                    className="border rounded px-3 py-2 bg-white"
                    placeholder="Last"
                    value={form.last_name}
                    onChange={(e) => setField("last_name", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Division / Branch</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.division_id}
                  onChange={(e) => setField("division_id", e.target.value)}
                >
                  <option value="">Select Division</option>
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Department</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.department_id}
                  onChange={(e) => setField("department_id", e.target.value)}
                >
                  <option value="">Select Department</option>
                  {/* replace with dynamic list */}
                  <option value="1">HR</option>
                  <option value="2">Finance</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Nationality</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.nationality}
                  onChange={(e) => setField("nationality", e.target.value)}
                  placeholder="e.g. BANGLADESH"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Gender</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.gender}
                  onChange={(e) => setField("gender", e.target.value)}
                >
                  <option value="">Select Gender</option>
                  {GENDERS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Date of Birth</label>
                <input
                  type="date"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.date_of_birth}
                  onChange={(e) => setField("date_of_birth", e.target.value)}
                />
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Father's Name</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.father_name}
                  onChange={(e) => setField("father_name", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Mother's Name</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.mother_name}
                  onChange={(e) => setField("mother_name", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">National ID</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.national_id}
                  onChange={(e) => setField("national_id", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Marital Status</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.marital_status}
                  onChange={(e) => setField("marital_status", e.target.value)}
                >
                  <option value="">Select</option>
                  {MARITAL_OPTIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Religion</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.religion}
                  onChange={(e) => setField("religion", e.target.value)}
                >
                  <option value="">Select</option>
                  {RELIGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Husband / Wife Name
                </label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.spouse_name}
                  onChange={(e) => setField("spouse_name", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Blood Group</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.blood_group}
                  onChange={(e) => setField("blood_group", e.target.value)}
                >
                  <option value="">Select</option>
                  {BLOOD_GROUPS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Age</label>
                <input
                  type="number"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.age}
                  onChange={(e) => setField("age", e.target.value)}
                />
              </div>

            </div>

            {/* Col 3 - photo area + some job fields */}
            <div className="space-y-3">
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 border rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-gray-400">No Photo</div>
                  )}
                </div>
                <div className="flex gap-2 mt-2">
                  <label className="inline-block cursor-pointer bg-white border px-3 py-1 rounded">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                    Choose File
                  </label>
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded"
                  >
                    Remove
                  </button>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  PNG/JPG, max 2MB
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Position</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.position}
                  onChange={(e) => setField("position", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Grade</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.grade}
                  onChange={(e) => setField("grade", e.target.value)}
                >
                  <option value="">Select Grade</option>
                  <option>Grade 1</option>
                  <option>Grade 2</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Qualification</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.qualification}
                  onChange={(e) => setField("qualification", e.target.value)}
                >
                  <option value="">Select Qualification</option>
                  <option>SSC</option>
                  <option>HSC</option>
                  <option>Diploma</option>
                  <option>Graduate</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Type Of Employee</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.type_of_employee}
                  onChange={(e) => setField("type_of_employee", e.target.value)}
                >
                  <option value="">Select</option>
                  {EMPLOYEE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">TIN</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.tin}
                  onChange={(e) => setField("tin", e.target.value)}
                />
              </div>
            </div>
          </div>
        </fieldset>

          {/* Permanent Address */}
        <fieldset className="border border-gray-300 rounded-lg p-2 mt-3">
          <legend className="bg-amber-100 p-2 border rounded text-2xl  mb-3">
            Permanent Address
          </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <textarea
                  rows={3}
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.address_permanent}
                  onChange={(e) =>
                    setField("address_permanent", e.target.value)
                  }
                  placeholder="Permanent Address"
                />
              </div>
              <div className="space-y-2">
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  placeholder="City"
                  value={form.city_permanent}
                  onChange={(e) => setField("city_permanent", e.target.value)}
                />
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  placeholder="District"
                  value={form.district_permanent}
                  onChange={(e) =>
                    setField("district_permanent", e.target.value)
                  }
                />
              </div>
            </div>
          </fieldset>

          {/* Present Address */}
          <fieldset className="border border-gray-300 rounded-lg p-2 mt-3">
            <legend className="bg-amber-100 p-2 border rounded text-sm mb-3 ">
              Present Address
           
              <label className="flex items-center gap-2 text-sm float-end">
                <input
                  type="checkbox"
                  checked={form.same_as_permanent}
                  onChange={(e) => copyPermanentToPresent(e.target.checked)}
                  className="w-4 h-4"
                />
                Permanent Address and Present Address are same.
              </label>
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <textarea
                  rows={3}
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.address_present}
                  onChange={(e) => setField("address_present", e.target.value)}
                  placeholder="Present Address"
                />
              </div>
              <div className="space-y-2">
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  placeholder="City"
                  value={form.city_present}
                  onChange={(e) => setField("city_present", e.target.value)}
                />
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  placeholder="District"
                  value={form.district_present}
                  onChange={(e) => setField("district_present", e.target.value)}
                />
              </div>
            </div>
          
            </fieldset>

          {/* Contact */}
          <fieldset className="border border-gray-300 rounded-lg p-2 mt-3">
            <legend className="bg-amber-100 px-3 py-2 border rounded text-sm mb-3">
              Contact
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm">Mobile No.</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm">Emergency Contact</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.emergency_contact}
                  onChange={(e) =>
                    setField("emergency_contact", e.target.value)
                  }
                />
              </div>
              <div>
                <label className="text-sm">Office Phone</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.office_phone}
                  onChange={(e) => setField("office_phone", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Home Phone</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.home_phone}
                  onChange={(e) => setField("home_phone", e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm">Email</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm">Alternative Email</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.alt_email}
                  onChange={(e) => setField("alt_email", e.target.value)}
                />
              </div>
            </div>
          </fieldset>

          {/* Job */}
          <fieldset className="border border-gray-300 rounded-lg p-2 mt-3 mb-6">
            <legend className="bg-amber-100 px-3 py-2 border rounded text-sm mb-3">
              Job
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm">Joining Date</label>
                <input
                  type="date"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.joining_date}
                  onChange={(e) => setField("joining_date", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Position</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.position}
                  onChange={(e) => setField("position", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Grade</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.grade}
                  onChange={(e) => setField("grade", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Qualification</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.qualification}
                  onChange={(e) => setField("qualification", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Type Of Employee</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.type_of_employee}
                  onChange={(e) => setField("type_of_employee", e.target.value)}
                >
                  <option value="">Select</option>
                  {EMPLOYEE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm">Overtime Count</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.overtime_count}
                  onChange={(e) => setField("overtime_count", e.target.value)}
                >
                  <option value="">Select</option>
                  <option>Eligible</option>
                  <option>Not Eligible</option>
                </select>
              </div>

              <div>
                <label className="text-sm">Effective Date</label>
                <input
                  type="date"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.effective_date}
                  onChange={(e) => setField("effective_date", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Attendance Required</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.attendance_required}
                  onChange={(e) =>
                    setField("attendance_required", e.target.value)
                  }
                >
                  <option value="">Select</option>
                  {ATTENDANCE_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm">Work Starting Time</label>
                <input
                  type="time"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.work_start_time}
                  onChange={(e) => setField("work_start_time", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Work Ending Time</label>
                <input
                  type="time"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.work_end_time}
                  onChange={(e) => setField("work_end_time", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Late Count Time</label>
                <input
                  type="time"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.late_count_time}
                  onChange={(e) => setField("late_count_time", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Early Count Time</label>
                <input
                  type="time"
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.early_count_time}
                  onChange={(e) => setField("early_count_time", e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm">Logout Required</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.logout_required}
                  onChange={(e) => setField("logout_required", e.target.value)}
                >
                  <option value="">Select</option>
                  <option>Required</option>
                  <option>Not Required</option>
                </select>
              </div>

              <div>
                <label className="text-sm">Half Day Absent</label>
                <select
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.half_day_absent}
                  onChange={(e) => setField("half_day_absent", e.target.value)}
                >
                  <option value="">Select</option>
                  <option>Eligible</option>
                  <option>Not Eligible</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Weekly Holiday */}
          <fieldset className="border border-gray-300 rounded-lg p-2 mt-3 mb-6">
            <legend className="bg-amber-100 px-3 py-2 border rounded text-sm mb-3">
              Employee Weekly Holiday
            </legend>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
              {WEEK_DAYS.map((d) => (
                <label key={d} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.weekly_holiday.includes(d)}
                    onChange={() => toggleWeeklyDay(d)}
                    className="w-4 h-4"
                  />
                  {d}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Yearly Leave */}
          <fieldset className="border border-gray-300 rounded-lg p-2 mt-3 mb-6">
            <legend className="bg-amber-100 px-3 py-2 border rounded text-sm mb-3">
              Employee Yearly Leave
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <label className="text-sm">Adjust late with leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.adjust_late_with_leave}
                  onChange={(e) =>
                    setLeaveField("adjust_late_with_leave", e.target.value)
                  }
                />

                <label className="text-sm">Adjust with leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.adjust_with_leave}
                  onChange={(e) =>
                    setLeaveField("adjust_with_leave", e.target.value)
                  }
                />

                <label className="text-sm">Annual Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.annual_leave}
                  onChange={(e) =>
                    setLeaveField("annual_leave", e.target.value)
                  }
                />

                <label className="text-sm">Casual Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.casual_leave}
                  onChange={(e) =>
                    setLeaveField("casual_leave", e.target.value)
                  }
                />

                <label className="text-sm">Compassionate Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.compassionate_leave}
                  onChange={(e) =>
                    setLeaveField("compassionate_leave", e.target.value)
                  }
                />

                <label className="text-sm">Compensated Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.compensated_leave}
                  onChange={(e) =>
                    setLeaveField("compensated_leave", e.target.value)
                  }
                />

                <label className="text-sm">Earned Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.earned_leave}
                  onChange={(e) =>
                    setLeaveField("earned_leave", e.target.value)
                  }
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm">Election Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.election_leave}
                  onChange={(e) =>
                    setLeaveField("election_leave", e.target.value)
                  }
                />

                <label className="text-sm">Holiday Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.holiday_leave}
                  onChange={(e) =>
                    setLeaveField("holiday_leave", e.target.value)
                  }
                />

                <label className="text-sm">Leave Encashment</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.leave_encashment}
                  onChange={(e) =>
                    setLeaveField("leave_encashment", e.target.value)
                  }
                />

                <label className="text-sm">Maternity Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.maternity_leave}
                  onChange={(e) =>
                    setLeaveField("maternity_leave", e.target.value)
                  }
                />

                <label className="text-sm">Medical/Sick Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.medical_sick_leave}
                  onChange={(e) =>
                    setLeaveField("medical_sick_leave", e.target.value)
                  }
                />

                <label className="text-sm">Paternity Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.paternity_leave}
                  onChange={(e) =>
                    setLeaveField("paternity_leave", e.target.value)
                  }
                />

                <label className="text-sm">Special Leave</label>
                <input
                  className="w-full border rounded px-3 py-2 bg-white"
                  value={form.leaves.special_leave}
                  onChange={(e) =>
                    setLeaveField("special_leave", e.target.value)
                  }
                />
              </div>
            </div>
          </fieldset>

          {/* Status / Order / Balance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm">Status</label>
              <select
                className="w-full border rounded px-3 py-2 bg-white"
                value={String(form.status)}
                onChange={(e) => setField("status", Number(e.target.value))}
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </div>

            <div>
              <label className="text-sm">Serial Order (sl_order)</label>
              <input
                className="w-full border rounded px-3 py-2 bg-white"
                type="number"
                value={form.sl_order}
                onChange={(e) => setField("sl_order", e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm">Balance</label>
              <input
                className="w-full border rounded px-3 py-2 bg-white"
                type="number"
                step="0.01"
                value={form.balance}
                onChange={(e) => setField("balance", e.target.value)}
              />
            </div>
          </div>

          {/* Errors / submit */}
          {errors.submit && <div className="text-red-600">{errors.submit}</div>}

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {submitting ? "Saving..." : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
