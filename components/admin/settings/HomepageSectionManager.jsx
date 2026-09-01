"use client";

import {
    HolderOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
} from "@ant-design/icons";

export default function HomepageSectionManager({
    sections,
    onToggle,
}) {
    return (
        <div className="space-y-3">
            {sections.map((section) => (
                <div
                    key={section.id}
                    className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4"
                >
                    <div className="flex items-center gap-3">
                        <HolderOutlined className="cursor-grab text-neutral-400" />

                        <div>
                            <p className="text-sm font-bold text-neutral-900">
                                {section.name}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                                {section.description}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => onToggle(section.id)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors ${section.enabled
                                ? "bg-green-100 text-green-600"
                                : "bg-neutral-200 text-neutral-400"
                            }`}
                    >
                        {section.enabled ? (
                            <EyeOutlined />
                        ) : (
                            <EyeInvisibleOutlined />
                        )}
                    </button>
                </div>
            ))}
        </div>
    );
}