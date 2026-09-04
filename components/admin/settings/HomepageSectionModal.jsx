"use client";

import { Modal, Input, Switch } from "antd";
import { useEffect, useState } from "react";

const emptySection = {
    name: "",
    description: "",
    enabled: true,
};

export default function HomepageSectionModal({
    open,
    section,
    onCancel,
    onSave,
}) {
    const [form, setForm] = useState(emptySection);

    useEffect(() => {
        if (section) {
            setForm({
                name: section.name || "",
                description: section.description || "",
                enabled: section.enabled ?? true,
            });
        } else {
            setForm(emptySection);
        }
    }, [section, open]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = () => {
        if (!form.name.trim()) return;
        if (!form.description.trim()) return;

        onSave(form);
    };

    return (
        <Modal
            open={open}
            title="Edit Homepage Section"
            onCancel={onCancel}
            onOk={handleSubmit}
            okText="Save Changes"
            centered
            destroyOnHidden
        >
            <div className="space-y-5 py-4">

                {/* Title */}
                <div>
                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                        Section Title
                    </label>

                    <Input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Featured Products"
                        size="large"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                        Description
                    </label>

                    <Input.TextArea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Explore our top products."
                        rows={3}
                    />
                </div>

                {/* Active */}
                <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
                    <div>
                        <p className="text-sm font-bold text-neutral-900">
                            Active
                        </p>

                        <p className="mt-1 text-xs text-neutral-500">
                            Show this section on the homepage.
                        </p>
                    </div>

                    <Switch
                        checked={form.enabled}
                        onChange={(checked) =>
                            setForm((current) => ({
                                ...current,
                                enabled: checked,
                            }))
                        }
                    />
                </div>

            </div>
        </Modal>
    );
}