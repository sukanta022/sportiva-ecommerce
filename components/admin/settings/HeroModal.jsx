"use client";

import {
    Modal,
    Input,
    Switch,
} from "antd";

import { useEffect, useState } from "react";

const emptyHero = {
    title: "",
    subtitle: "",
    buttonText: "",
    buttonLink: "",
    image: "",
    active: true,
};

export default function HeroModal({
    open,
    hero,
    onCancel,
    onSave,
}) {
    const [form, setForm] = useState(emptyHero);

    useEffect(() => {
        if (hero) {
            setForm(hero);
        } else {
            setForm(emptyHero);
        }
    }, [hero, open]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = () => {
        if (!form.title.trim()) {
            return;
        }

        if (!form.subtitle.trim()) {
            return;
        }

        if (!form.buttonText.trim()) {
            return;
        }

        if (!form.buttonLink.trim()) {
            return;
        }

        if (!form.image.trim()) {
            return;
        }

        onSave(form);
    };

    return (
        <Modal
            open={open}
            title={
                hero
                    ? "Edit Hero Banner"
                    : "Add Hero Banner"
            }
            onCancel={onCancel}
            onOk={handleSubmit}
            okText={
                hero
                    ? "Save Changes"
                    : "Add Banner"
            }
            centered
            destroyOnHidden
        >
            <div className="space-y-5 py-4">
                <div>
                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                        Title
                    </label>

                    <Input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Gear Up. Play Better."
                        size="large"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                        Subtitle
                    </label>

                    <Input.TextArea
                        name="subtitle"
                        value={form.subtitle}
                        onChange={handleChange}
                        placeholder="Premium equipment for every athlete."
                        rows={3}
                    />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-bold text-neutral-700">
                            Button Text
                        </label>

                        <Input
                            name="buttonText"
                            value={form.buttonText}
                            onChange={handleChange}
                            placeholder="Shop Now"
                            size="large"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-bold text-neutral-700">
                            Button Link
                        </label>

                        <Input
                            name="buttonLink"
                            value={form.buttonLink}
                            onChange={handleChange}
                            placeholder="/products"
                            size="large"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                        Image URL
                    </label>

                    <Input
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="https://example.com/banner.jpg"
                        size="large"
                    />

                    {form.image && (
                        <div className="mt-3 h-32 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                            <img
                                src={form.image}
                                alt="Banner preview"
                                className="h-full w-full object-cover"
                                onError={(event) => {
                                    event.currentTarget.style.display =
                                        "none";
                                }}
                            />
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3">
                    <div>
                        <p className="text-sm font-bold text-neutral-900">
                            Active
                        </p>

                        <p className="mt-1 text-xs text-neutral-500">
                            Show this banner on the homepage.
                        </p>
                    </div>

                    <Switch
                        checked={form.active}
                        onChange={(checked) =>
                            setForm((current) => ({
                                ...current,
                                active: checked,
                            }))
                        }
                    />
                </div>
            </div>
        </Modal>
    );
}